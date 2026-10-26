package com.portfolio.controller;

import com.portfolio.config.OpenApiConfig;
import com.portfolio.dto.AdminMessageDto;
import com.portfolio.dto.ErrorResponse;
import com.portfolio.dto.MessageReadRequest;
import com.portfolio.service.AdminMessageService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import java.util.List;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/admin/messages")
@Tag(name = "Admin messages", description = "Authenticated inbox for contact inquiries")
@SecurityRequirement(name = OpenApiConfig.BEARER_SCHEME)
@ApiResponses({
    @ApiResponse(responseCode = "401", description = "Authentication required",
            content = @Content(schema = @Schema(implementation = ErrorResponse.class))),
    @ApiResponse(responseCode = "403", description = "Administrator role required",
            content = @Content(schema = @Schema(implementation = ErrorResponse.class))),
    @ApiResponse(responseCode = "500", description = "Unexpected server error",
            content = @Content(schema = @Schema(implementation = ErrorResponse.class)))
})
public class AdminMessageController {

    private final AdminMessageService service;

    public AdminMessageController(AdminMessageService service) {
        this.service = service;
    }

    @GetMapping
    @Operation(summary = "List contact messages, newest first")
    public List<AdminMessageDto> list() {
        return service.list();
    }

    @PatchMapping("/{id}/read")
    @Operation(summary = "Mark a message as read or unread")
    @ApiResponses({
        @ApiResponse(responseCode = "400", description = "Request validation failed",
                content = @Content(schema = @Schema(implementation = ErrorResponse.class))),
        @ApiResponse(responseCode = "404", description = "Message not found",
                content = @Content(schema = @Schema(implementation = ErrorResponse.class)))
    })
    public AdminMessageDto markRead(@PathVariable long id, @Valid @RequestBody MessageReadRequest request) {
        return service.markRead(id, request.read());
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    @Operation(summary = "Delete a message")
    @ApiResponse(responseCode = "404", description = "Message not found",
            content = @Content(schema = @Schema(implementation = ErrorResponse.class)))
    public void delete(@PathVariable long id) {
        service.delete(id);
    }
}
