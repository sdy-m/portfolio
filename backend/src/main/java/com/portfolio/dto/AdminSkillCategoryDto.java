package com.portfolio.dto;

import java.util.List;

/** Admin view of a skill category; includes identifiers and ordering that the public API omits. */
public record AdminSkillCategoryDto(
        String id, String name, String description, int displayOrder, List<SkillDto> skills) {

    public record SkillDto(String name, boolean highlight) {
    }
}
