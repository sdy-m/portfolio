package com.portfolio.dto;

import java.util.List;

public record SkillCategoryDto(String category, String description, List<SkillDto> skills) {

    public record SkillDto(String name, boolean highlight) {
    }
}
