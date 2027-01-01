package com.copconnectx.api.auth;

import com.copconnectx.api.user.AppUser;
import com.copconnectx.api.user.AppUserRepository;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.nio.charset.StandardCharsets;
import java.security.MessageDigest;
import java.security.SecureRandom;
import java.time.Instant;
import java.time.temporal.ChronoUnit;
import java.util.Base64;
import java.util.HexFormat;

import static com.copconnectx.api.auth.AuthDtos.*;

@Service
public class AuthService {
    private final AuthenticationManager authenticationManager;
    private final AppUserRepository users;
    private final RefreshTokenRepository refreshTokens;
    private final JwtService jwtService;
    private final long refreshDays;
    private final SecureRandom random = new SecureRandom();

    public AuthService(AuthenticationManager authenticationManager, AppUserRepository users,
                       RefreshTokenRepository refreshTokens, JwtService jwtService,
                       @Value("${copconnectx.security.refresh-token-days:7}") long refreshDays) {
        this.authenticationManager = authenticationManager; this.users = users;
        this.refreshTokens = refreshTokens; this.jwtService = jwtService; this.refreshDays = refreshDays;
    }

    @Transactional
    public AuthResponse login(LoginRequest request) {
        String email = request.email().trim().toLowerCase();
        authenticationManager.authenticate(new UsernamePasswordAuthenticationToken(email, request.password()));
        AppUser user = users.findByEmailIgnoreCase(email).orElseThrow(() -> new BadCredentialsException("Invalid credentials"));
        return issueTokens(user);
    }

    @Transactional
    public AuthResponse refresh(String rawToken) {
        RefreshToken stored = refreshTokens.findByTokenHash(hash(rawToken))
                .orElseThrow(() -> new BadCredentialsException("Invalid refresh token"));
        if (stored.isRevoked() || stored.getExpiresAt().isBefore(Instant.now()) || !stored.getUser().isEnabled()) {
            throw new BadCredentialsException("Invalid refresh token");
        }
        stored.revoke();
        return issueTokens(stored.getUser());
    }

    @Transactional
    public void logout(String rawToken) {
        refreshTokens.findByTokenHash(hash(rawToken)).ifPresent(RefreshToken::revoke);
    }

    public UserView userView(AppUser user) {
        return new UserView(user.getId(), user.getEmail(), user.getDisplayName(), user.getRole().name());
    }

    private AuthResponse issueTokens(AppUser user) {
        byte[] bytes = new byte[48];
        random.nextBytes(bytes);
        String rawRefresh = Base64.getUrlEncoder().withoutPadding().encodeToString(bytes);
        refreshTokens.save(new RefreshToken(hash(rawRefresh), user, Instant.now().plus(refreshDays, ChronoUnit.DAYS)));
        return new AuthResponse(jwtService.createAccessToken(user), rawRefresh, "Bearer",
                jwtService.getAccessTokenSeconds(), userView(user));
    }

    private String hash(String token) {
        try {
            return HexFormat.of().formatHex(MessageDigest.getInstance("SHA-256").digest(token.getBytes(StandardCharsets.UTF_8)));
        } catch (Exception ex) { throw new IllegalStateException("SHA-256 is unavailable", ex); }
    }
}
