package com.portfolio.service;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.verify;

import com.portfolio.dto.ContactRequest;
import com.portfolio.dto.ContactResponse;
import com.portfolio.entity.ContactMessage;
import com.portfolio.repository.ContactMessageRepository;
import org.junit.jupiter.api.Test;
import org.mockito.ArgumentCaptor;

class ContactServiceTest {

    @Test
    void savesTrimmedMessageAndNotifiesOwner() {
        ContactMessageRepository repository = mock(ContactMessageRepository.class);
        ContactRateLimiter rateLimiter = mock(ContactRateLimiter.class);
        ContactNotifier notifier = mock(ContactNotifier.class);
        ContactService service = new ContactService(repository, rateLimiter, notifier);
        ContactRequest request = new ContactRequest(
                " Ada Lovelace ", "ada@example.com", " Portfolio inquiry ", " Please contact me. ");

        ContactResponse response = service.submit(request, "192.0.2.10");

        assertTrue(response.success());
        assertTrue(response.message().contains("Ada Lovelace"));
        verify(rateLimiter).checkAllowed("192.0.2.10");
        ArgumentCaptor<ContactMessage> message = ArgumentCaptor.forClass(ContactMessage.class);
        verify(repository).save(message.capture());
        assertEquals("Ada Lovelace", message.getValue().getName());
        assertEquals("ada@example.com", message.getValue().getEmail());
        assertEquals("Portfolio inquiry", message.getValue().getSubject());
        assertEquals("Please contact me.", message.getValue().getMessage());
        assertEquals("192.0.2.10", message.getValue().getIpAddress());
        verify(notifier).notifyOwner(
                "Ada Lovelace", "ada@example.com", "Portfolio inquiry", "Please contact me.");
    }
}
