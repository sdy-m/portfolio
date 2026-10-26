package com.portfolio.dto;

import jakarta.validation.constraints.NotNull;

public record MessageReadRequest(@NotNull Boolean read) {
}
