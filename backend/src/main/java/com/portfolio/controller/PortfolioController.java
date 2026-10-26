package com.portfolio.controller;

import com.portfolio.dto.ExperienceDto;
import com.portfolio.dto.ErrorResponse;
import com.portfolio.dto.ProfileDto;
import com.portfolio.dto.ProjectDto;
import com.portfolio.dto.SkillCategoryDto;
import com.portfolio.service.PortfolioService;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;
import java.util.List;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api")
@Tag(name = "Portfolio", description = "Public read-only portfolio content")
public class PortfolioController {

    private final PortfolioService service;

    public PortfolioController(PortfolioService service) {
        this.service = service;
    }

    @GetMapping("/profile")
    @Operation(summary = "Personal overview, bio and social links")
    public ProfileDto getProfile() {
        return service.getProfile();
    }

    @GetMapping("/experiences")
    @Operation(summary = "Work experience in display order")
    public List<ExperienceDto> getExperiences() {
        return service.getExperiences();
    }

    @GetMapping("/skills")
    @Operation(summary = "Skills grouped by technical category")
    public List<SkillCategoryDto> getSkills() {
        return service.getSkills();
    }

    @GetMapping("/projects")
    @Operation(summary = "All projects")
    public List<ProjectDto> getProjects() {
        return service.getProjects();
    }

    @GetMapping("/projects/{slug}")
    @Operation(summary = "Full case study for a single project")
    @ApiResponses({
        @ApiResponse(responseCode = "404", description = "Project not found",
                content = @Content(schema = @Schema(implementation = ErrorResponse.class))),
        @ApiResponse(responseCode = "500", description = "Unexpected server error",
                content = @Content(schema = @Schema(implementation = ErrorResponse.class)))
    })
    public ProjectDto getProject(@PathVariable String slug) {
        return service.getProjectBySlug(slug);
    }
}
