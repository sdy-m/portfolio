package com.portfolio.dto;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.PositiveOrZero;
import jakarta.validation.constraints.Size;
import java.util.List;

public record SkillCategoryRequest(
        @NotBlank @Size(max = 100) String name,
        @Size(max = 500) String description,
        @NotNull @Size(max = 100) List<@NotNull @Valid Skill> skills,
        @PositiveOrZero Integer displayOrder) {

    public record Skill(@NotBlank @Size(max = 150) String name, boolean highlight) {
    }
}
