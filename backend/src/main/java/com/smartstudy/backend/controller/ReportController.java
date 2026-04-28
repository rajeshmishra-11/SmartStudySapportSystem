package com.smartstudy.backend.controller;

import com.smartstudy.backend.model.StudySession;
import com.smartstudy.backend.service.ReportService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/report")
public class ReportController {

    @Autowired
    private ReportService reportService;

    @GetMapping("/session/{sessionId}")
    public ResponseEntity<StudySession> getSessionReport(@PathVariable Long sessionId) {
        return ResponseEntity.ok(reportService.generateSessionReport(sessionId));
    }
}
