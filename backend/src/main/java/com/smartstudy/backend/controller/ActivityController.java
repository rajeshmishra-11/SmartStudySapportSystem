package com.smartstudy.backend.controller;

import com.smartstudy.backend.dto.ActivityLogRequest;
import com.smartstudy.backend.dto.DistractionSetRequest;
import com.smartstudy.backend.model.ActivityLog;
import com.smartstudy.backend.service.ActivityService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
public class ActivityController {

    @Autowired
    private ActivityService activityService;

    @CrossOrigin(origins = "*")   // Chrome extension has no JWT and uses chrome-extension:// origin
    @PostMapping("/activity/log")
    public ResponseEntity<ActivityLog> logActivity(@RequestBody ActivityLogRequest request) {
        return ResponseEntity.ok(activityService.logActivity(request));
    }

    @GetMapping("/activity/session/{sessionId}")
    public ResponseEntity<List<ActivityLog>> getSessionActivity(@PathVariable Long sessionId) {
        return ResponseEntity.ok(activityService.getSessionActivity(sessionId));
    }

    @PostMapping("/distraction/set")
    public ResponseEntity<?> setDistractions(@RequestBody DistractionSetRequest request) {
        activityService.setDistractions(request);
        return ResponseEntity.ok("Distractions updated");
    }

    @GetMapping("/distraction/{userId}")
    public ResponseEntity<List<String>> getDistractions(@PathVariable Long userId) {
        return ResponseEntity.ok(activityService.getUserDistractions(userId));
    }
}
