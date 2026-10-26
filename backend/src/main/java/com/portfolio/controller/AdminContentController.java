package com.portfolio.controller;

import com.portfolio.config.OpenApiConfig;
import com.portfolio.dto.ErrorResponse;
import com.portfolio.dto.AdminSkillCategoryDto;
import com.portfolio.dto.ExperienceDto;
import com.portfolio.dto.ExperienceRequest;
import com.portfolio.dto.ProfileDto;
import com.portfolio.dto.ProfileRequest;
import com.portfolio.dto.ProjectDto;
import com.portfolio.dto.ProjectRequest;
import com.portfolio.dto.SkillCategoryRequest;
import com.portfolio.service.AdminExperienceService;
import com.portfolio.service.AdminProfileService;
import com.portfolio.service.AdminProjectService;
import com.portfolio.service.AdminSkillService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/admin")
@Tag(name = "Admin content", description = "Authenticated management of portfolio content")
@SecurityRequirement(name = OpenApiConfig.BEARER_SCHEME)
@ApiResponses({
    @ApiResponse(responseCode = "401", description = "Authentication required",
            content = @Content(schema = @Schema(implementation = ErrorResponse.class))),
    @ApiResponse(responseCode = "403", description = "Administrator role required",
            content = @Content(schema = @Schema(implementation = ErrorResponse.class))),
    @ApiResponse(responseCode = "500", description = "Unexpected server error",
            content = @Content(schema = @Schema(implementation = ErrorResponse.class)))
})
public class AdminContentController {

    private final AdminProfileService profileService;
    private final AdminProjectService projectService;
    private final AdminExperienceService experienceService;
    private final AdminSkillService skillService;

    public AdminContentController(
            AdminProfileService profileService,
            AdminProjectService projectService,
            AdminExperienceService experienceService,
            AdminSkillService skillService) {
        this.profileService = profileService;
        this.projectService = projectService;
        this.experienceService = experienceService;
        this.skillService = skillService;
    }

    @PutMapping("/profile")
    @Operation(summary = "Update the profile")
    @ApiResponse(responseCode = "400", description = "Request validation failed",
            content = @Content(schema = @Schema(implementation = ErrorResponse.class)))
    public ProfileDto updateProfile(@Valid @RequestBody ProfileRequest request) {
        return profileService.update(request);
    }

    @PostMapping("/projects")
    @ResponseStatus(HttpStatus.CREATED)
    @Operation(summary = "Create a project")
    @ApiResponses({
        @ApiResponse(responseCode = "400", description = "Request validation failed",
                content = @Content(schema = @Schema(implementation = ErrorResponse.class))),
        @ApiResponse(responseCode = "409", description = "A project with this slug already exists",
                content = @Content(schema = @Schema(implementation = ErrorResponse.class)))
    })
    public ProjectDto createProject(@Valid @RequestBody ProjectRequest request) {
        return projectService.create(request);
    }

    @PutMapping("/projects/{id}")
    @Operation(summary = "Update a project")
    @ApiResponses({
        @ApiResponse(responseCode = "400", description = "Request validation failed",
                content = @Content(schema = @Schema(implementation = ErrorResponse.class))),
        @ApiResponse(responseCode = "404", description = "Project not found",
                content = @Content(schema = @Schema(implementation = ErrorResponse.class))),
        @ApiResponse(responseCode = "409", description = "A project with this slug already exists",
                content = @Content(schema = @Schema(implementation = ErrorResponse.class)))
    })
    public ProjectDto updateProject(@PathVariable long id, @Valid @RequestBody ProjectRequest request) {
        return projectService.update(id, request);
    }

    @DeleteMapping("/projects/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    @Operation(summary = "Delete a project")
    @ApiResponse(responseCode = "404", description = "Project not found",
            content = @Content(schema = @Schema(implementation = ErrorResponse.class)))
    public void deleteProject(@PathVariable long id) {
        projectService.delete(id);
    }

    @PostMapping("/experiences")
    @ResponseStatus(HttpStatus.CREATED)
    @Operation(summary = "Create a work experience entry")
    @ApiResponse(responseCode = "400", description = "Request validation failed",
            content = @Content(schema = @Schema(implementation = ErrorResponse.class)))
    public ExperienceDto createExperience(@Valid @RequestBody ExperienceRequest request) {
        return experienceService.create(request);
    }

    @PutMapping("/experiences/{id}")
    @Operation(summary = "Update a work experience entry")
    @ApiResponses({
        @ApiResponse(responseCode = "400", description = "Request validation failed",
                content = @Content(schema = @Schema(implementation = ErrorResponse.class))),
        @ApiResponse(responseCode = "404", description = "Experience not found",
                content = @Content(schema = @Schema(implementation = ErrorResponse.class)))
    })
    public ExperienceDto updateExperience(@PathVariable long id, @Valid @RequestBody ExperienceRequest request) {
        return experienceService.update(id, request);
    }

    @DeleteMapping("/experiences/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    @Operation(summary = "Delete a work experience entry")
    @ApiResponse(responseCode = "404", description = "Experience not found",
            content = @Content(schema = @Schema(implementation = ErrorResponse.class)))
    public void deleteExperience(@PathVariable long id) {
        experienceService.delete(id);
    }

    @GetMapping("/skill-categories")
    @Operation(summary = "List skill categories with identifiers and ordering")
    public List<AdminSkillCategoryDto> listSkillCategories() {
        return skillService.list();
    }

    @PostMapping("/skill-categories")
    @ResponseStatus(HttpStatus.CREATED)
    @Operation(summary = "Create a skill category with its skills")
    @ApiResponses({
        @ApiResponse(responseCode = "400", description = "Request validation failed",
                content = @Content(schema = @Schema(implementation = ErrorResponse.class))),
        @ApiResponse(responseCode = "409", description = "A skill category with this name already exists",
                content = @Content(schema = @Schema(implementation = ErrorResponse.class)))
    })
    public AdminSkillCategoryDto createSkillCategory(@Valid @RequestBody SkillCategoryRequest request) {
        return skillService.create(request);
    }

    @PutMapping("/skill-categories/{id}")
    @Operation(summary = "Update a skill category; the supplied skills replace the existing ones")
    @ApiResponses({
        @ApiResponse(responseCode = "400", description = "Request validation failed",
                content = @Content(schema = @Schema(implementation = ErrorResponse.class))),
        @ApiResponse(responseCode = "404", description = "Skill category not found",
                content = @Content(schema = @Schema(implementation = ErrorResponse.class))),
        @ApiResponse(responseCode = "409", description = "A skill category with this name already exists",
                content = @Content(schema = @Schema(implementation = ErrorResponse.class)))
    })
    public AdminSkillCategoryDto updateSkillCategory(
            @PathVariable long id, @Valid @RequestBody SkillCategoryRequest request) {
        return skillService.update(id, request);
    }

    @DeleteMapping("/skill-categories/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    @Operation(summary = "Delete a skill category and its skills")
    @ApiResponse(responseCode = "404", description = "Skill category not found",
            content = @Content(schema = @Schema(implementation = ErrorResponse.class)))
    public void deleteSkillCategory(@PathVariable long id) {
        skillService.delete(id);
    }
}
