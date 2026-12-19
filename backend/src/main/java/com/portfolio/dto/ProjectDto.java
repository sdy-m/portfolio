package com.portfolio.dto;

import java.util.List;

public record ProjectDto(
        String id,
        String slug,
        String title,
        String subtitle,
        String shortDescription,
        boolean featured,
        String overview,
        List<String> technologyStack,
        Architecture architecture,
        List<String> mainFeatures,
        List<Challenge> technicalChallenges,
        List<String> technicalDecisions,
        List<String> lessonsLearned,
        String githubUrl,
        String liveDemoUrl,
        String docsUrl,
        int displayOrder) {

    public record Architecture(String summary, List<Layer> layers) {
    }

    public record Layer(String layer, String tech, String details) {
    }

    public record Challenge(String challenge, String solution) {
    }
}
