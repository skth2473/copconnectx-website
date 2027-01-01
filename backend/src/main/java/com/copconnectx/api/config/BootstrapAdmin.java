package com.copconnectx.api.config;

import com.copconnectx.api.user.AppUser;
import com.copconnectx.api.user.AppUserRepository;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

@Configuration
public class BootstrapAdmin {
    @Bean
    CommandLineRunner createInitialAdmin(AppUserRepository users, PasswordEncoder encoder,
            @Value("${copconnectx.bootstrap.admin-email:}") String email,
            @Value("${copconnectx.bootstrap.admin-password:}") String password,
            @Value("${copconnectx.bootstrap.admin-name:Initial Administrator}") String name) {
        return args -> {
            if (email == null || email.isBlank()) return;
            if (password == null || password.length() < 14) {
                throw new IllegalStateException("BOOTSTRAP_ADMIN_PASSWORD must contain at least 14 characters");
            }
            String normalized = email.trim().toLowerCase();
            if (!users.existsByEmailIgnoreCase(normalized)) {
                users.save(new AppUser(normalized, encoder.encode(password), name, AppUser.Role.ADMIN));
            }
        };
    }
}
