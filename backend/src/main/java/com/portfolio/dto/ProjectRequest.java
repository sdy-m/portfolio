package com.portfolio.dto;

import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.PositiveOrZero;
import jakarta.validation.constraints.Size;
import java.util.List;

public record ProjectRequest(
        @NotBlank @Size(max = 150) @Pattern(regexp = "^[a-z0-9]+(-[a-z0-9]+)*$",
                message = "must be lowercase letters, digits and single hyphens") String slug,
        @NotBlank @Size(max = 255) String title,
        @Size(max = 255) String subtitle,
        @NotBlank @Size(max = 5000) String shortDescription,
        boolean featured,
        @NotBlank @Size(max = 10000) String overview,
        @NotNull @Size(max = 50) List<@NotBlank @Size(max = 100) String> technologyStack,
        @NotNull @Valid Architecture architecture,
        @NotNull @Size(max = 50) List<@NotBlank @Size(max = 1000) String> mainFeatures,
        @NotNull @Size(max = 30) List<@NotNull @Valid Challenge> technicalChallenges,
        @NotNull @Size(max = 50) List<@NotBlank @Size(max = 1000) String> technicalDecisions,
        @NotNull @Size(max = 50) List<@NotBlank @Size(max = 1000) String> lessonsLearned,
        @Size(max = 255) @Pattern(regexp = UrlPatterns.HTTP_OR_RELATIVE) String githubUrl,
        @Size(max = 255) @Pattern(regexp = UrlPatterns.HTTP_OR_RELATIVE) String liveDemoUrl,
        @Size(max = 255) @Pattern(regexp = UrlPatterns.HTTP_OR_RELATIVE) String docsUrl,
        @PositiveOrZero Integer displayOrder) {

    public record Architecture(
            @Size(max = 5000) String summary,
            @NotNull @Size(max = 30) List<@NotNull @Valid Layer> layers) {
    }

    public record Layer(
            @NotBlank @Size(max = 255) String layer,
            @NotBlank @Size(max = 255) String tech,
            @NotBlank @Size(max = 2000) String details) {
    }

    public record Challenge(
            @NotBlank @Size(max = 2000) String challenge,
            @NotBlank @Size(max = 2000) String solution) {
    }
}
