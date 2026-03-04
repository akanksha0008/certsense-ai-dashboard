package com.certsense.debug;

import com.certsense.debug.dto.DebugRequest;
import com.certsense.debug.dto.DebugResponse;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.Locale;
import java.util.concurrent.ThreadLocalRandom;

@Service
public class MockAiDebugService implements DebugService {

    @Override
    public DebugResponse analyze(DebugRequest request) {
        String normalizedError = request.errorMessage().toLowerCase(Locale.ROOT);

        String rootCause;
        String impact;
        String recommendedFix;
        double confidenceBase;

        if (normalizedError.contains("expired")) {
            rootCause = "The leaf certificate for %s appears to be expired or about to expire."
                    .formatted(request.domain());
            impact = "Clients will reject TLS handshakes, causing downtime for HTTPS and dependent APIs.";
            recommendedFix = "Issue a new certificate for %s and ensure automated renewal is configured (for example, ACME automation via DigiCert)."
                    .formatted(request.domain());
            confidenceBase = 0.93;
        } else if (normalizedError.contains("chain") || normalizedError.contains("validation")) {
            rootCause = "The intermediate CA certificate is missing or ordered incorrectly in the served chain.";
            impact = "Some clients will fail certificate validation, especially strict mobile and JVM clients.";
            recommendedFix = "Configure the server to present the full chain (leaf and intermediate certificates). "
                    + "Use an online TLS checker to verify that the chain resolves back to a trusted root.";
            confidenceBase = 0.91;
        } else if (normalizedError.contains("hostname") || normalizedError.contains("mismatch")) {
            rootCause = "The certificate subject or SAN does not match the requested hostname %s."
                    .formatted(request.domain());
            impact = "Users will see certificate warnings and many HTTP clients will refuse the connection.";
            recommendedFix = "Issue a certificate whose SAN includes %s or update clients to connect via a hostname covered by the existing certificate."
                    .formatted(request.domain());
            confidenceBase = 0.9;
        } else {
            rootCause = "The TLS stack reported a generic certificate error for %s; exact root cause is ambiguous from the message alone."
                    .formatted(request.domain());
            impact = "Some portion of traffic to %s is likely failing TLS handshakes or experiencing degraded security."
                    .formatted(request.domain());
            recommendedFix = "Capture a full TLS handshake using `openssl s_client` or a TLS checker, then inspect expiry, hostname, "
                    + "chain ordering, revocation status, and protocol or cipher compatibility.";
            confidenceBase = 0.82;
        }

        double jitter = ThreadLocalRandom.current().nextDouble(-0.03, 0.03);
        double confidenceScore = Math.min(0.99, Math.max(0.6, confidenceBase + jitter));

        String traceId = Long.toHexString(Instant.now().toEpochMilli());
        String impactWithTrace = impact + " [debug-trace-id=" + traceId + "]";

        return new DebugResponse(rootCause, impactWithTrace, recommendedFix, confidenceScore);
    }
}

