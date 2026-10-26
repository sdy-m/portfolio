package com.portfolio.service;

import com.portfolio.dto.ExperienceDto;
import com.portfolio.dto.ExperienceRequest;
import com.portfolio.entity.Experience;
import com.portfolio.exception.ResourceNotFoundException;
import com.portfolio.mapper.PortfolioMapper;
import com.portfolio.repository.ExperienceRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional
public class AdminExperienceService {

    private final ExperienceRepository repository;
    private final PortfolioMapper mapper;

    public AdminExperienceService(ExperienceRepository repository, PortfolioMapper mapper) {
        this.repository = repository;
        this.mapper = mapper;
    }

    public ExperienceDto create(ExperienceRequest request) {
        int order = request.displayOrder() != null ? request.displayOrder() : repository.findMaxDisplayOrder() + 1;
        Experience experience = new Experience(
                Text.trim(request.company()),
                Text.trim(request.position()),
                Text.trim(request.period()),
                Text.trim(request.location()),
                Text.trimAll(request.responsibilities()),
                Text.trimAll(request.technologies()),
                order);
        return mapper.toDto(repository.save(experience));
    }

    public ExperienceDto update(long id, ExperienceRequest request) {
        Experience experience = find(id);
        experience.update(
                Text.trim(request.company()),
                Text.trim(request.position()),
                Text.trim(request.period()),
                Text.trim(request.location()),
                Text.trimAll(request.responsibilities()),
                Text.trimAll(request.technologies()));
        if (request.displayOrder() != null) {
            experience.setDisplayOrder(request.displayOrder());
        }
        return mapper.toDto(repository.save(experience));
    }

    public void delete(long id) {
        repository.delete(find(id));
    }

    private Experience find(long id) {
        return repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Experience " + id + " not found"));
    }
}
