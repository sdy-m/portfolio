package com.portfolio.service;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.scheduling.annotation.Async;
import org.springframework.stereotype.Service;

/**
 * Emails the site owner when a contact message arrives. Does nothing unless SMTP
 * (spring.mail.host) and app.contact.notify.to are configured. Failures are logged
 * and never affect the API response, since the message is already stored.
 */
@Service
public class ContactNotifier {

    private static final Logger log = LoggerFactory.getLogger(ContactNotifier.class);

    private final ObjectProvider<JavaMailSender> mailSender;
    private final String to;
    private final String from;

    public ContactNotifier(ObjectProvider<JavaMailSender> mailSender,
                           @Value("${app.contact.notify.to:}") String to,
                           @Value("${app.contact.notify.from:}") String from) {
        this.mailSender = mailSender;
        this.to = to;
        this.from = from;
    }

    @Async
    public void notifyOwner(String name, String email, String subject, String message) {
        JavaMailSender sender = mailSender.getIfAvailable();
        if (sender == null || to.isBlank()) {
            log.warn("Contact email notification skipped: SMTP or app.contact.notify.to not configured");
            return;
        }
        try {
            SimpleMailMessage mail = new SimpleMailMessage();
            mail.setTo(to);
            if (!from.isBlank()) {
                mail.setFrom(from);
            }
            mail.setReplyTo(singleLine(email));
            mail.setSubject("[Portfolio] " + singleLine(subject));
            mail.setText("From: " + singleLine(name) + " <" + singleLine(email) + ">\n\n" + message);
            sender.send(mail);
        } catch (Exception e) {
            log.error("Failed to send contact notification email", e);
        }
    }

    private static String singleLine(String value) {
        return value.replaceAll("[\\r\\n]+", " ");
    }
}
