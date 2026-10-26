package com.portfolio.service;

import static org.junit.jupiter.api.Assertions.assertDoesNotThrow;
import static org.junit.jupiter.api.Assertions.assertThrows;

import com.portfolio.exception.TooManyRequestsException;
import java.time.Clock;
import java.time.Duration;
import java.time.Instant;
import java.time.ZoneId;
import java.time.ZoneOffset;
import java.util.concurrent.atomic.AtomicReference;
import org.junit.jupiter.api.Test;

class ContactRateLimiterTest {

    private final AtomicReference<Instant> now = new AtomicReference<>(Instant.parse("2026-01-01T00:00:00Z"));
    private final Clock clock = new Clock() {
        @Override public ZoneId getZone() { return ZoneOffset.UTC; }
        @Override public Clock withZone(ZoneId zone) { return this; }
        @Override public Instant instant() { return now.get(); }
    };
    private final ContactRateLimiter limiter = new ContactRateLimiter(2, Duration.ofHours(1), clock);

    @Test
    void enforcesLimitPerClientIp() {
        limiter.checkAllowed("192.0.2.1");
        limiter.checkAllowed("192.0.2.1");

        assertThrows(TooManyRequestsException.class, () -> limiter.checkAllowed("192.0.2.1"));
        assertDoesNotThrow(() -> limiter.checkAllowed("192.0.2.2"));
    }

    @Test
    void allowsRequestsAfterWindowExpires() {
        limiter.checkAllowed("192.0.2.1");
        limiter.checkAllowed("192.0.2.1");
        now.set(now.get().plus(Duration.ofHours(1)).plusSeconds(1));

        assertDoesNotThrow(() -> limiter.checkAllowed("192.0.2.1"));
    }
}
