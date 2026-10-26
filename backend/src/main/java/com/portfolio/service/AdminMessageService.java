package com.portfolio.service;

import com.portfolio.dto.AdminMessageDto;
import com.portfolio.entity.ContactMessage;
import com.portfolio.exception.ResourceNotFoundException;
import com.portfolio.mapper.PortfolioMapper;
import com.portfolio.repository.ContactMessageRepository;
import java.util.List;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
@Transactional
public class AdminMessageService {

    private final ContactMessageRepository repository;
    private final PortfolioMapper mapper;

    public AdminMessageService(ContactMessageRepository repository, PortfolioMapper mapper) {
        this.repository = repository;
        this.mapper = mapper;
    }

    @Transactional(readOnly = true)
    public List<AdminMessageDto> list() {
        return repository.findAllByOrderByCreatedAtDesc().stream().map(mapper::toDto).toList();
    }

    public AdminMessageDto markRead(long id, boolean read) {
        ContactMessage message = find(id);
        message.setReadStatus(read);
        return mapper.toDto(repository.save(message));
    }

    public void delete(long id) {
        repository.delete(find(id));
    }

    private ContactMessage find(long id) {
        return repository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Message " + id + " not found"));
    }
}
