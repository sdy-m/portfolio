package com.portfolio.mapper;

import com.portfolio.dto.AdminMessageDto;
import com.portfolio.dto.AdminSkillCategoryDto;
import com.portfolio.dto.ExperienceDto;
import com.portfolio.dto.ProfileDto;
import com.portfolio.dto.ProjectDto;
import com.portfolio.dto.SkillCategoryDto;
import com.portfolio.entity.ContactMessage;
import com.portfolio.entity.Experience;
import com.portfolio.entity.Profile;
import com.portfolio.entity.Project;
import com.portfolio.entity.SkillCategory;
import com.portfolio.entity.Technology;
import java.util.List;
import org.springframework.stereotype.Component;

@Component
public class PortfolioMapper {

    public ProfileDto toDto(Profile p) {
        return new ProfileDto(
                p.getName(),
                p.getTitle(),
                p.getTagline(),
                p.getShortIntroduction(),
                new ProfileDto.About(
                        p.getCurrentRoleTitle(),
                        p.getExperienceYears(),
                        p.getBio(),
                        p.getCareerDirection(),
                        List.copyOf(p.getCurrentlyLearning()),
                        List.copyOf(p.getGoals())),
                new ProfileDto.Contact(p.getEmail(), p.getLocation(), p.getGithubUrl(), p.getLinkedinUrl()),
                p.getResumeUrl());
    }

    public ExperienceDto toDto(Experience e) {
        return new ExperienceDto(
                String.valueOf(e.getId()),
                e.getCompany(),
                e.getPosition(),
                e.getPeriod(),
                e.getLocation(),
                List.copyOf(e.getResponsibilities()),
                List.copyOf(e.getTechnologies()),
                e.getDisplayOrder());
    }

    public AdminSkillCategoryDto toAdminDto(SkillCategory c) {
        return new AdminSkillCategoryDto(
                String.valueOf(c.getId()),
                c.getName(),
                c.getDescription(),
                c.getDisplayOrder(),
                c.getSkills().stream()
                        .map(s -> new AdminSkillCategoryDto.SkillDto(s.getName(), s.isHighlight()))
                        .toList());
    }

    public AdminMessageDto toDto(ContactMessage m) {
        return new AdminMessageDto(
                String.valueOf(m.getId()),
                m.getName(),
                m.getEmail(),
                m.getSubject(),
                m.getMessage(),
                m.isReadStatus(),
                m.getCreatedAt());
    }

    public SkillCategoryDto toDto(SkillCategory c) {
        return new SkillCategoryDto(
                c.getName(),
                c.getDescription(),
                c.getSkills().stream()
                        .map(s -> new SkillCategoryDto.SkillDto(s.getName(), s.isHighlight()))
                        .toList());
    }

    public ProjectDto toDto(Project p) {
        return new ProjectDto(
                String.valueOf(p.getId()),
                p.getSlug(),
                p.getTitle(),
                p.getSubtitle(),
                p.getShortDescription(),
                p.isFeatured(),
                p.getOverview(),
                p.getTechnologies().stream().map(Technology::getName).toList(),
                new ProjectDto.Architecture(
                        p.getArchitectureSummary(),
                        p.getArchitectureLayers().stream()
                                .map(l -> new ProjectDto.Layer(l.layer(), l.tech(), l.details()))
                                .toList()),
                List.copyOf(p.getMainFeatures()),
                p.getTechnicalChallenges().stream()
                        .map(c -> new ProjectDto.Challenge(c.challenge(), c.solution()))
                        .toList(),
                List.copyOf(p.getTechnicalDecisions()),
                List.copyOf(p.getLessonsLearned()),
                p.getGithubUrl(),
                p.getLiveUrl(),
                p.getDocsUrl(),
                p.getDisplayOrder());
    }
}
