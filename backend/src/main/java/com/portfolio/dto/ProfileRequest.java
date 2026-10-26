package com.portfolio.dto;

import jakarta.validation.Valid;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;
import java.util.List;

public record ProfileRequest(
        @NotBlank @Size(max = 150) String name,
        @NotBlank @Size(max = 150) String title,
        @NotBlank @Size(max = 255) String tagline,
        @NotBlank @Size(max = 5000) String shortIntroduction,
        @NotNull @Valid About about,
        @NotNull @Valid Contact contact,
        @Size(max = 255) @Pattern(regexp = UrlPatterns.HTTP_OR_RELATIVE) String resumeUrl) {

    public record About(
            @NotBlank @Size(max = 255) String currentRole,
            @NotBlank @Size(max = 20) String experienceYears,
            @NotBlank @Size(max = 10000) String bio,
            @NotBlank @Size(max = 5000) String careerDirection,
            @NotNull @Size(max = 30) List<@NotBlank @Size(max = 500) String> currentlyLearning,
            @NotNull @Size(max = 30) List<@NotBlank @Size(max = 500) String> goals) {
    }

    public record Contact(
            @NotBlank @Email @Size(max = 255) String email,
            @NotBlank @Size(max = 255) String location,
            @Size(max = 255) @Pattern(regexp = UrlPatterns.HTTP_OR_RELATIVE) String github,
            @Size(max = 255) @Pattern(regexp = UrlPatterns.HTTP_OR_RELATIVE) String linkedin) {
    }
}
