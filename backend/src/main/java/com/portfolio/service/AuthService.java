package com.portfolio.service;

import com.portfolio.dto.LoginRequest;
import com.portfolio.dto.LoginResponse;
import com.portfolio.entity.User;
import com.portfolio.exception.InvalidCredentialsException;
import com.portfolio.repository.UserRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtTokenService tokenService;
    private final LoginAttemptLimiter limiter;
    // Compared against when the username is unknown so response time does not reveal valid usernames.
    private final String dummyHash;

    public AuthService(UserRepository userRepository, PasswordEncoder passwordEncoder,
                       JwtTokenService tokenService, LoginAttemptLimiter limiter) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.tokenService = tokenService;
        this.limiter = limiter;
        this.dummyHash = passwordEncoder.encode("not-a-real-password");
    }

    public LoginResponse login(LoginRequest request, String clientIp) {
        limiter.checkAllowed(clientIp);
        User user = userRepository.findByUsername(request.username().trim()).orElse(null);
        boolean matches = passwordEncoder.matches(
                request.password(), user != null ? user.getPasswordHash() : dummyHash);
        if (user == null || !matches) {
            limiter.recordFailure(clientIp);
            throw new InvalidCredentialsException();
        }
        limiter.reset(clientIp);
        JwtTokenService.IssuedToken token = tokenService.issue(user);
        return new LoginResponse(token.value(), "Bearer", token.expiresAt(), user.getUsername());
    }
}
