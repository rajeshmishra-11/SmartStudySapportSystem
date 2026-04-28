package com.smartstudy.backend.controller;

import com.smartstudy.backend.dto.SessionStartRequest;
import com.smartstudy.backend.model.StudySession;
import com.smartstudy.backend.service.SessionService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/session")
public class SessionController {

    @Autowired
    private SessionService sessionService;

    @PostMapping("/start")
    public ResponseEntity<StudySession> startSession(@RequestBody SessionStartRequest request) {
        return ResponseEntity.ok(sessionService.startSession(request.getUserId(), request.getPlannedDuration()));
    }

    @PostMapping("/end")
    public ResponseEntity<StudySession> endSession(@RequestBody Map<String, Long> payload) {
        return ResponseEntity.ok(sessionService.endSession(payload.get("sessionId")));
    }

    @GetMapping("/user/{userId}")
    public ResponseEntity<List<StudySession>> getUserSessions(@PathVariable Long userId) {
        return ResponseEntity.ok(sessionService.getUserSessions(userId));
    }
}
