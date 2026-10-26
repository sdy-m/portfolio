package com.portfolio.dto;

import java.time.Instant;

public record AdminMessageDto(
        String id, String name, String email, String subject, String message, boolean read, Instant createdAt) {
}
