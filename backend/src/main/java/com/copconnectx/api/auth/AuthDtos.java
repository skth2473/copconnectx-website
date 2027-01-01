package com.copconnectx.api.auth;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import java.time.Instant;
import java.util.UUID;

public final class AuthDtos {
    private AuthDtos() {}
    public record LoginRequest(@NotBlank @Email @Size(max = 254) String email,
                               @NotBlank @Size(max = 128) String password) {}
    public record RefreshRequest(@NotBlank String refreshToken) {}
    public record LogoutRequest(@NotBlank String refreshToken) {}
    public record UserView(UUID id, String email, String displayName, String role) {}
    public record AuthResponse(String accessToken, String refreshToken, String tokenType,
                               long expiresInSeconds, UserView user) {}
    public record MessageResponse(String message) {}
    public record MeResponse(UserView user, Instant createdAt) {}
}
