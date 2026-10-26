package com.portfolio.service;

import com.portfolio.dto.AdminSkillCategoryDto;
import com.portfolio.dto.SkillCategoryRequest;
import com.portfolio.entity.SkillCategory;
import com.portfolio.exception.ConflictException;
import com.portfolio.exception.ResourceNotFoundException;
import com.portfolio.mapper.PortfolioMapper;
import com.portfolio.repository.SkillCategoryRepository;
import java.util.List;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional
public class AdminSkillService {

    private final SkillCategoryRepository repository;
    private final PortfolioMapper mapper;

    public AdminSkillService(SkillCategoryRepository repository, PortfolioMapper mapper) {
        this.repository = repository;
        this.mapper = mapper;
    }

    @Transactional(readOnly = true)
    public List<AdminSkillCategoryDto> list() {
        return repository.findAllByOrderByDisplayOrderAsc().stream().map(mapper::toAdminDto).toList();
    }

    public AdminSkillCategoryDto create(SkillCategoryRequest request) {
        String name = Text.trim(request.name());
        if (repository.existsByName(name)) {
            throw new ConflictException("Skill category '" + name + "' already exists");
        }
        int order = request.displayOrder() != null ? request.displayOrder() : repository.findMaxDisplayOrder() + 1;
        SkillCategory category = new SkillCategory(name, Text.trimToNull(request.description()), order);
        category.replaceSkills(toEntries(request));
        return mapper.toAdminDto(repository.save(category));
    }

    public AdminSkillCategoryDto update(long id, SkillCategoryRequest request) {
        SkillCategory category = repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Skill category " + id + " not found"));
        String name = Text.trim(request.name());
        if (repository.existsByNameAndIdNot(name, id)) {
            throw new ConflictException("Skill category '" + name + "' already exists");
        }
        category.update(name, Text.trimToNull(request.description()));
        if (request.displayOrder() != null) {
            category.setDisplayOrder(request.displayOrder());
        }
        category.replaceSkills(toEntries(request));
        return mapper.toAdminDto(repository.save(category));
    }

    public void delete(long id) {
        repository.delete(repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Skill category " + id + " not found")));
    }

    private List<SkillCategory.SkillEntry> toEntries(SkillCategoryRequest request) {
        return request.skills().stream()
                .map(s -> new SkillCategory.SkillEntry(Text.trim(s.name()), s.highlight()))
                .toList();
    }
}
