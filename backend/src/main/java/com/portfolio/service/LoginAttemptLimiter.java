package com.portfolio.service;

import com.portfolio.exception.TooManyRequestsException;
import java.time.Clock;
import java.time.Duration;
import java.time.Instant;
import java.util.ArrayDeque;
import java.util.Deque;
import java.util.HashMap;
import java.util.Map;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

/** In-memory brute-force guard: blocks an IP after too many failed logins within a sliding window. */
@Component
public class LoginAttemptLimiter {

    private final Map<String, Deque<Instant>> failures = new HashMap<>();
    private final int maxFailures;
    private final Duration window;
    private final Clock clock;

    @Autowired
    public LoginAttemptLimiter(
            @Value("${app.security.login-rate-limit.max-failures}") int maxFailures,
            @Value("${app.security.login-rate-limit.window-minutes}") long windowMinutes) {
        this(maxFailures, Duration.ofMinutes(windowMinutes), Clock.systemUTC());
    }

    LoginAttemptLimiter(int maxFailures, Duration window, Clock clock) {
        this.maxFailures = maxFailures;
        this.window = window;
        this.clock = clock;
    }

    public synchronized void checkAllowed(String clientKey) {
        Deque<Instant> timestamps = prune(clientKey);
        if (timestamps != null && timestamps.size() >= maxFailures) {
            throw new TooManyRequestsException("Too many failed login attempts. Please try again later.");
        }
    }

    public synchronized void recordFailure(String clientKey) {
        failures.computeIfAbsent(clientKey, key -> new ArrayDeque<>()).addLast(clock.instant());
    }

    public synchronized void reset(String clientKey) {
        failures.remove(clientKey);
    }

    private Deque<Instant> prune(String clientKey) {
        Instant cutoff = clock.instant().minus(window);
        failures.values().removeIf(timestamps -> timestamps.isEmpty() || timestamps.peekLast().isBefore(cutoff));
        Deque<Instant> timestamps = failures.get(clientKey);
        if (timestamps != null) {
            while (!timestamps.isEmpty() && timestamps.peekFirst().isBefore(cutoff)) {
                timestamps.pollFirst();
            }
        }
        return timestamps;
    }
}
