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

class LoginAttemptLimiterTest {

    private final AtomicReference<Instant> now = new AtomicReference<>(Instant.parse("2026-01-01T00:00:00Z"));
    private final Clock clock = new Clock() {
        @Override public ZoneId getZone() { return ZoneOffset.UTC; }
        @Override public Clock withZone(ZoneId zone) { return this; }
        @Override public Instant instant() { return now.get(); }
    };
    private final LoginAttemptLimiter limiter = new LoginAttemptLimiter(3, Duration.ofMinutes(15), clock);

    @Test
    void blocksAfterMaxFailuresWithinWindow() {
        for (int i = 0; i < 3; i++) {
            limiter.checkAllowed("1.1.1.1");
            limiter.recordFailure("1.1.1.1");
        }
        assertThrows(TooManyRequestsException.class, () -> limiter.checkAllowed("1.1.1.1"));
        assertDoesNotThrow(() -> limiter.checkAllowed("2.2.2.2"));
    }

    @Test
    void allowsAgainAfterWindowElapses() {
        for (int i = 0; i < 3; i++) {
            limiter.recordFailure("1.1.1.1");
        }
        now.set(now.get().plus(Duration.ofMinutes(16)));
        assertDoesNotThrow(() -> limiter.checkAllowed("1.1.1.1"));
    }

    @Test
    void successfulLoginResetsFailures() {
        for (int i = 0; i < 3; i++) {
            limiter.recordFailure("1.1.1.1");
        }
        limiter.reset("1.1.1.1");
        assertDoesNotThrow(() -> limiter.checkAllowed("1.1.1.1"));
    }
}
