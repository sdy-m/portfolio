package com.portfolio.service;

import com.portfolio.dto.ExperienceDto;
import com.portfolio.dto.ProfileDto;
import com.portfolio.dto.ProjectDto;
import com.portfolio.dto.SkillCategoryDto;
import com.portfolio.exception.ResourceNotFoundException;
import com.portfolio.mapper.PortfolioMapper;
import com.portfolio.repository.ExperienceRepository;
import com.portfolio.repository.ProfileRepository;
import com.portfolio.repository.ProjectRepository;
import com.portfolio.repository.SkillCategoryRepository;
import java.util.List;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional(readOnly = true)
public class PortfolioService {

    private final ProfileRepository profileRepository;
    private final ExperienceRepository experienceRepository;
    private final SkillCategoryRepository skillCategoryRepository;
    private final ProjectRepository projectRepository;
    private final PortfolioMapper mapper;

    public PortfolioService(
            ProfileRepository profileRepository,
            ExperienceRepository experienceRepository,
            SkillCategoryRepository skillCategoryRepository,
            ProjectRepository projectRepository,
            PortfolioMapper mapper) {
        this.profileRepository = profileRepository;
        this.experienceRepository = experienceRepository;
        this.skillCategoryRepository = skillCategoryRepository;
        this.projectRepository = projectRepository;
        this.mapper = mapper;
    }

    public ProfileDto getProfile() {
        return profileRepository.findAll().stream()
                .findFirst()
                .map(mapper::toDto)
                .orElseThrow(() -> new ResourceNotFoundException("Profile not found"));
    }

    public List<ExperienceDto> getExperiences() {
        return experienceRepository.findAllByOrderByDisplayOrderAsc().stream().map(mapper::toDto).toList();
    }

    public List<SkillCategoryDto> getSkills() {
        return skillCategoryRepository.findAllByOrderByDisplayOrderAsc().stream().map(mapper::toDto).toList();
    }

    public List<ProjectDto> getProjects() {
        return projectRepository.findAllByOrderByDisplayOrderAsc().stream().map(mapper::toDto).toList();
    }

    public ProjectDto getProjectBySlug(String slug) {
        return projectRepository.findBySlug(slug)
                .map(mapper::toDto)
                .orElseThrow(() -> new ResourceNotFoundException("Project '" + slug + "' not found"));
    }
}
