package com.certsense.debug;

import com.certsense.debug.dto.DebugRequest;
import com.certsense.debug.dto.DebugResponse;
import jakarta.validation.Valid;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/debug")
public class DebugController {

    private static final Logger log = LoggerFactory.getLogger(DebugController.class);

    private final DebugService debugService;

    public DebugController(DebugService debugService) {
        this.debugService = debugService;
    }

    @PostMapping
    public ResponseEntity<DebugResponse> debugCertificate(@Valid @RequestBody DebugRequest request) {
        log.info("Received debug request for domain={} message={}", request.domain(), request.errorMessage());
        DebugResponse response = debugService.analyze(request);
        return new ResponseEntity<>(response, HttpStatus.OK);
    }
}

