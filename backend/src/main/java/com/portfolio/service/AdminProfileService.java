package com.portfolio.service;

import com.portfolio.dto.ProfileDto;
import com.portfolio.dto.ProfileRequest;
import com.portfolio.entity.Profile;
import com.portfolio.exception.ResourceNotFoundException;
import com.portfolio.mapper.PortfolioMapper;
import com.portfolio.repository.ProfileRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional
public class AdminProfileService {

    private final ProfileRepository repository;
    private final PortfolioMapper mapper;

    public AdminProfileService(ProfileRepository repository, PortfolioMapper mapper) {
        this.repository = repository;
        this.mapper = mapper;
    }

    public ProfileDto update(ProfileRequest request) {
        Profile profile = repository.findAll().stream().findFirst()
                .orElseThrow(() -> new ResourceNotFoundException("Profile not found"));
        ProfileRequest.About about = request.about();
        ProfileRequest.Contact contact = request.contact();
        profile.update(
                Text.trim(request.name()),
                Text.trim(request.title()),
                Text.trim(request.tagline()),
                Text.trim(request.shortIntroduction()),
                Text.trim(about.currentRole()),
                Text.trim(about.experienceYears()),
                Text.trim(about.bio()),
                Text.trim(about.careerDirection()),
                Text.trimAll(about.currentlyLearning()),
                Text.trimAll(about.goals()),
                Text.trim(contact.email()),
                Text.trim(contact.location()),
                Text.trimToNull(contact.github()),
                Text.trimToNull(contact.linkedin()),
                Text.trimToNull(request.resumeUrl()));
        return mapper.toDto(repository.save(profile));
    }
}
