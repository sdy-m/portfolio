package com.portfolio.dto;

import java.util.List;

public record ExperienceDto(
        String id,
        String company,
        String position,
        String period,
        String location,
        List<String> responsibilities,
        List<String> technologies,
        int displayOrder) {
}
