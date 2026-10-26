package com.portfolio.dto;

import java.util.List;

public record ProfileDto(
        String name,
        String title,
        String tagline,
        String shortIntroduction,
        About about,
        Contact contact,
        String resumeUrl) {

    public record About(
            String currentRole,
            String experienceYears,
            String bio,
            String careerDirection,
            List<String> currentlyLearning,
            List<String> goals) {
    }

    public record Contact(String email, String location, String github, String linkedin) {
    }
}
