package com.portfolio.service;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

import com.nimbusds.jose.jwk.source.ImmutableSecret;
import com.portfolio.entity.User;
import java.nio.charset.StandardCharsets;
import java.time.Clock;
import java.time.Duration;
import java.time.Instant;
import java.time.ZoneOffset;
import javax.crypto.spec.SecretKeySpec;
import org.junit.jupiter.api.Test;
import org.springframework.security.oauth2.jose.jws.MacAlgorithm;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.security.oauth2.jwt.NimbusJwtDecoder;
import org.springframework.security.oauth2.jwt.NimbusJwtEncoder;

class JwtTokenServiceTest {

    private static final SecretKeySpec KEY =
            new SecretKeySpec("0123456789abcdef0123456789abcdef".getBytes(StandardCharsets.UTF_8), "HmacSHA256");

    @Test
    void issuedTokenCarriesSubjectRoleAndExpiry() {
        Clock clock = Clock.fixed(Instant.now(), ZoneOffset.UTC);
        JwtTokenService service = new JwtTokenService(
                new NimbusJwtEncoder(new ImmutableSecret<>(KEY)), Duration.ofMinutes(30), clock);

        JwtTokenService.IssuedToken issued = service.issue(new User("admin", "hash", "ADMIN"));

        Jwt jwt = NimbusJwtDecoder.withSecretKey(KEY).macAlgorithm(MacAlgorithm.HS256).build()
                .decode(issued.value());
        assertEquals("admin", jwt.getSubject());
        assertEquals(JwtTokenService.ISSUER, jwt.getClaimAsString("iss"));
        assertTrue(jwt.getClaimAsStringList(JwtTokenService.ROLES_CLAIM).contains("ADMIN"));
        assertEquals(clock.instant().plus(Duration.ofMinutes(30)).getEpochSecond(), issued.expiresAt().getEpochSecond());
    }
}
