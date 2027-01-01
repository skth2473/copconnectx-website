package com.copconnectx.api.auth;

import com.copconnectx.api.user.AppUser;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.io.Decoders;
import io.jsonwebtoken.security.Keys;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import javax.crypto.SecretKey;
import java.time.Instant;
import java.util.Date;

@Service
public class JwtService {
    private final SecretKey key;
    private final long accessMinutes;

    public JwtService(@Value("${copconnectx.security.jwt-secret}") String secret,
                      @Value("${copconnectx.security.access-token-minutes:15}") long accessMinutes) {
        if (secret == null || secret.isBlank()) throw new IllegalStateException("JWT_SECRET must be configured");
        byte[] decoded = Decoders.BASE64.decode(secret);
        if (decoded.length < 32) throw new IllegalStateException("JWT_SECRET must decode to at least 32 bytes");
        this.key = Keys.hmacShaKeyFor(decoded);
        this.accessMinutes = accessMinutes;
    }

    public String createAccessToken(AppUser user) {
        Instant now = Instant.now();
        return Jwts.builder()
                .subject(user.getUsername())
                .claim("role", user.getRole().name())
                .issuedAt(Date.from(now))
                .expiration(Date.from(now.plusSeconds(accessMinutes * 60)))
                .signWith(key)
                .compact();
    }

    public String extractSubject(String token) {
        return Jwts.parser().verifyWith(key).build().parseSignedClaims(token).getPayload().getSubject();
    }

    public long getAccessTokenSeconds() { return accessMinutes * 60; }
}
