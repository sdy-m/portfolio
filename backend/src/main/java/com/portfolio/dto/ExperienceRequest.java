package com.portfolio.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.PositiveOrZero;
import jakarta.validation.constraints.Size;
import java.util.List;

public record ExperienceRequest(
        @NotBlank @Size(max = 255) String company,
        @NotBlank @Size(max = 255) String position,
        @NotBlank @Size(max = 100) String period,
        @NotBlank @Size(max = 255) String location,
        @NotNull @Size(max = 30) List<@NotBlank @Size(max = 1000) String> responsibilities,
        @NotNull @Size(max = 50) List<@NotBlank @Size(max = 100) String> technologies,
        @PositiveOrZero Integer displayOrder) {
}
