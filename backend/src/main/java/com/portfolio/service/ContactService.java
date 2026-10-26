package com.portfolio.service;

import com.portfolio.dto.ContactRequest;
import com.portfolio.dto.ContactResponse;
import com.portfolio.entity.ContactMessage;
import com.portfolio.repository.ContactMessageRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class ContactService {

    private final ContactMessageRepository repository;
    private final ContactRateLimiter rateLimiter;

    private final ContactNotifier notifier;

    public ContactService(ContactMessageRepository repository, ContactRateLimiter rateLimiter,
                          ContactNotifier notifier) {
        this.repository = repository;
        this.rateLimiter = rateLimiter;
        this.notifier = notifier;
    }

    @Transactional
    public ContactResponse submit(ContactRequest request, String clientIp) {
        rateLimiter.checkAllowed(clientIp);
        String name = request.name().trim();
        String email = request.email().trim();
        String subject = request.subject().trim();
        String message = request.message().trim();
        repository.save(new ContactMessage(name, email, subject, message, clientIp));
        notifier.notifyOwner(name, email, subject, message);
        return new ContactResponse(true,
                "Thank you, " + name + "! Your message has been sent successfully. I will get back to you soon.");
    }
}
