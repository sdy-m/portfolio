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

/** In-memory sliding-window limiter keyed by client IP, protecting the public contact endpoint. */
@Component
public class ContactRateLimiter {

    private final Map<String, Deque<Instant>> requests = new HashMap<>();
    private final int maxRequests;
    private final Duration window;
    private final Clock clock;

    @Autowired
    public ContactRateLimiter(
            @Value("${app.contact.rate-limit.max-requests}") int maxRequests,
            @Value("${app.contact.rate-limit.window-minutes}") long windowMinutes) {
        this(maxRequests, Duration.ofMinutes(windowMinutes), Clock.systemUTC());
    }

    ContactRateLimiter(int maxRequests, Duration window, Clock clock) {
        this.maxRequests = maxRequests;
        this.window = window;
        this.clock = clock;
    }

    public synchronized void checkAllowed(String clientKey) {
        Instant now = clock.instant();
        Instant cutoff = now.minus(window);
        requests.values().removeIf(timestamps -> timestamps.isEmpty() || timestamps.peekLast().isBefore(cutoff));

        Deque<Instant> timestamps = requests.computeIfAbsent(clientKey, key -> new ArrayDeque<>());
        while (!timestamps.isEmpty() && timestamps.peekFirst().isBefore(cutoff)) {
            timestamps.pollFirst();
        }
        if (timestamps.size() >= maxRequests) {
            throw new TooManyRequestsException("Too many messages sent. Please try again later.");
        }
        timestamps.addLast(now);
    }
}
