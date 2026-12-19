package com.portfolio.service;

import com.portfolio.dto.ProjectDto;
import com.portfolio.dto.ProjectRequest;
import com.portfolio.entity.ArchitectureLayer;
import com.portfolio.entity.Project;
import com.portfolio.entity.TechnicalChallenge;
import com.portfolio.entity.Technology;
import com.portfolio.exception.ConflictException;
import com.portfolio.exception.ResourceNotFoundException;
import com.portfolio.mapper.PortfolioMapper;
import com.portfolio.repository.ProjectRepository;
import com.portfolio.repository.TechnologyRepository;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional
public class AdminProjectService {

    private final ProjectRepository projectRepository;
    private final TechnologyRepository technologyRepository;
    private final PortfolioMapper mapper;

    public AdminProjectService(
            ProjectRepository projectRepository, TechnologyRepository technologyRepository, PortfolioMapper mapper) {
        this.projectRepository = projectRepository;
        this.technologyRepository = technologyRepository;
        this.mapper = mapper;
    }

    public ProjectDto create(ProjectRequest request) {
        String slug = Text.trim(request.slug());
        if (projectRepository.existsBySlug(slug)) {
            throw new ConflictException("A project with slug '" + slug + "' already exists");
        }
        int order = request.displayOrder() != null
                ? request.displayOrder()
                : projectRepository.findMaxDisplayOrder() + 1;
        Project project = new Project(slug, order);
        apply(project, request);
        return mapper.toDto(projectRepository.save(project));
    }

    public ProjectDto update(long id, ProjectRequest request) {
        Project project = projectRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Project " + id + " not found"));
        String slug = Text.trim(request.slug());
        if (projectRepository.existsBySlugAndIdNot(slug, id)) {
            throw new ConflictException("A project with slug '" + slug + "' already exists");
        }
        apply(project, request);
        if (request.displayOrder() != null) {
            project.setDisplayOrder(request.displayOrder());
        }
        return mapper.toDto(projectRepository.save(project));
    }

    public void delete(long id) {
        projectRepository.delete(projectRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Project " + id + " not found")));
    }

    private void apply(Project project, ProjectRequest request) {
        ProjectRequest.Architecture architecture = request.architecture();
        project.update(
                Text.trim(request.slug()),
                Text.trim(request.title()),
                Text.trimToNull(request.subtitle()),
                Text.trim(request.shortDescription()),
                request.featured(),
                Text.trim(request.overview()),
                Text.trimToNull(architecture.summary()),
                architecture.layers().stream()
                        .map(l -> new ArchitectureLayer(Text.trim(l.layer()), Text.trim(l.tech()), Text.trim(l.details())))
                        .toList(),
                Text.trimAll(request.mainFeatures()),
                request.technicalChallenges().stream()
                        .map(c -> new TechnicalChallenge(Text.trim(c.challenge()), Text.trim(c.solution())))
                        .toList(),
                Text.trimAll(request.technicalDecisions()),
                Text.trimAll(request.lessonsLearned()),
                Text.trimToNull(request.githubUrl()),
                Text.trimToNull(request.liveDemoUrl()),
                Text.trimToNull(request.docsUrl()),
                resolveTechnologies(request.technologyStack()));
    }

    /** Reuses existing technologies (case-insensitive match) and creates any that are new, preserving order. */
    private List<Technology> resolveTechnologies(List<String> names) {
        Map<String, String> requested = new LinkedHashMap<>();
        names.forEach(n -> requested.putIfAbsent(n.trim().toLowerCase(Locale.ROOT), n.trim()));

        Map<String, Technology> existing = new HashMap<>();
        technologyRepository.findByNameIn(requested.values())
                .forEach(t -> existing.put(t.getName().toLowerCase(Locale.ROOT), t));

        List<Technology> result = new ArrayList<>();
        requested.forEach((key, name) -> result.add(
                existing.computeIfAbsent(key, k -> technologyRepository.save(new Technology(name)))));
        return result;
    }
}
