package com.portfolio;

import static org.junit.jupiter.api.Assertions.assertTrue;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.options;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.header;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import com.portfolio.entity.User;
import com.portfolio.repository.ContactMessageRepository;
import com.portfolio.service.JwtTokenService;
import java.util.UUID;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.http.HttpHeaders;
import org.springframework.test.context.TestPropertySource;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.test.web.servlet.MvcResult;

@SpringBootTest
@AutoConfigureMockMvc
@TestPropertySource(properties = {"spring.mail.host=", "app.contact.notify.to="})
class PortfolioBackendApplicationTests {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private JwtTokenService jwtTokenService;

    @Autowired
    private ContactMessageRepository contactMessageRepository;

    @Test
    void contextLoads() {
    }

    @Test
    void servesPublicPortfolioContent() throws Exception {
        mockMvc.perform(get("/api/profile"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.name").isNotEmpty());
    }

    @Test
    void rejectsInvalidContactSubmissionWithStandardError() throws Exception {
        mockMvc.perform(post("/api/contact").contentType("application/json").content("{}"))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.status").value(400))
                .andExpect(jsonPath("$.path").value("/api/contact"));
    }

    @Test
    void persistsContactSubmissionAndExposesItToAdminInbox() throws Exception {
        String subject = "Phase 5 test " + UUID.randomUUID();
        String request = """
                {"name":"Phase Five","email":"phase5@example.com","subject":"%s","message":"Please verify persistence."}
                """.formatted(subject);

        try {
            mockMvc.perform(post("/api/contact").contentType("application/json").content(request))
                    .andExpect(status().isCreated())
                    .andExpect(jsonPath("$.success").value(true));

            assertTrue(contactMessageRepository.findAll().stream()
                    .anyMatch(message -> subject.equals(message.getSubject())));

            String token = jwtTokenService.issue(new User("test-admin", "unused", "ADMIN")).value();
            MvcResult inbox = mockMvc.perform(get("/api/admin/messages")
                            .header(HttpHeaders.AUTHORIZATION, "Bearer " + token))
                    .andExpect(status().isOk())
                    .andReturn();
            assertTrue(inbox.getResponse().getContentAsString().contains(subject));
        } finally {
            contactMessageRepository.findAll().stream()
                    .filter(message -> subject.equals(message.getSubject()))
                    .forEach(contactMessageRepository::delete);
        }
    }

    @Test
    void requiresAuthenticationForAdminEndpoints() throws Exception {
        mockMvc.perform(get("/api/admin/messages"))
                .andExpect(status().isUnauthorized())
                .andExpect(jsonPath("$.status").value(401))
                .andExpect(jsonPath("$.path").value("/api/admin/messages"));
    }

    @Test
    void permitsAdminJwtAndRejectsJwtWithoutAdminRole() throws Exception {
        String adminToken = jwtTokenService.issue(new User("test-admin", "unused", "ADMIN")).value();
        mockMvc.perform(get("/api/admin/messages")
                        .header(HttpHeaders.AUTHORIZATION, "Bearer " + adminToken))
                .andExpect(status().isOk());

        String userToken = jwtTokenService.issue(new User("test-user", "unused", "USER")).value();
        mockMvc.perform(get("/api/admin/messages")
                        .header(HttpHeaders.AUTHORIZATION, "Bearer " + userToken))
                .andExpect(status().isForbidden())
                .andExpect(jsonPath("$.status").value(403));
    }

    @Test
    void allowsConfiguredCorsOriginAndRejectsUnknownOrigin() throws Exception {
        mockMvc.perform(options("/api/contact")
                        .header(HttpHeaders.ORIGIN, "http://localhost:4200")
                        .header(HttpHeaders.ACCESS_CONTROL_REQUEST_METHOD, "POST"))
                .andExpect(status().isOk())
                .andExpect(header().string(HttpHeaders.ACCESS_CONTROL_ALLOW_ORIGIN, "http://localhost:4200"));

        mockMvc.perform(options("/api/contact")
                        .header(HttpHeaders.ORIGIN, "https://untrusted.example")
                        .header(HttpHeaders.ACCESS_CONTROL_REQUEST_METHOD, "POST"))
                .andExpect(status().isForbidden());
    }

    @Test
    void generatedOpenApiDocumentsRoutesErrorsAndAdminAuthentication() throws Exception {
        mockMvc.perform(get("/v3/api-docs"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.paths.length()").value(17))
                .andExpect(jsonPath("$.paths['/api/profile'].get").exists())
                .andExpect(jsonPath("$.paths['/api/projects/{slug}'].get").exists())
                .andExpect(jsonPath("$.paths['/api/contact'].post.responses['400']").exists())
                .andExpect(jsonPath("$.paths['/api/contact'].post.responses['201']").exists())
                .andExpect(jsonPath("$.paths['/api/admin/projects'].post.security").isNotEmpty())
                .andExpect(jsonPath("$.paths['/api/admin/projects'].post.responses['401']").exists())
                .andExpect(jsonPath("$.paths['/api/admin/projects'].post.responses['403']").exists())
                .andExpect(jsonPath("$.components.schemas.ContactRequest.properties.email.format").value("email"))
                .andExpect(jsonPath("$.components.schemas.ContactRequest.properties.name.minLength").value(2))
                .andExpect(jsonPath("$.components.schemas.ContactRequest.properties.name.maxLength").value(100))
                .andExpect(jsonPath("$.components.securitySchemes.bearerAuth.scheme").value("bearer"))
                .andExpect(jsonPath("$.components.schemas.ErrorResponse").exists());
    }

    @Test
    void servesSwaggerUiEntryPoint() throws Exception {
        mockMvc.perform(get("/swagger-ui.html"))
                .andExpect(status().is3xxRedirection());
    }
}
