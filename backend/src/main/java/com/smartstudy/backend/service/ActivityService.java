package com.smartstudy.backend.service;

import com.smartstudy.backend.dto.ActivityLogRequest;
import com.smartstudy.backend.dto.DistractionSetRequest;
import com.smartstudy.backend.model.ActivityLog;
import com.smartstudy.backend.model.BlockedApp;
import com.smartstudy.backend.model.StudySession;
import com.smartstudy.backend.model.User;
import com.smartstudy.backend.repository.ActivityLogRepository;
import com.smartstudy.backend.repository.BlockedAppRepository;
import com.smartstudy.backend.repository.StudySessionRepository;
import com.smartstudy.backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class ActivityService {

    @Autowired
    private ActivityLogRepository activityLogRepository;

    @Autowired
    private StudySessionRepository sessionRepository;

    @Autowired
    private BlockedAppRepository blockedAppRepository;

    @Autowired
    private UserRepository userRepository;

    public ActivityLog logActivity(ActivityLogRequest request) {
        StudySession session = sessionRepository.findById(request.getSessionId())
                .orElseThrow(() -> new RuntimeException("Session not found"));

        User user = session.getUser();
        List<BlockedApp> blockedApps = user.getBlockedApps();
        boolean isDistraction = blockedApps.stream()
                .anyMatch(app -> app.getAppName().equalsIgnoreCase(request.getAppName()));

        ActivityLog log = new ActivityLog();
        log.setStudySession(session);
        log.setAppName(request.getAppName());
        log.setIsDistraction(isDistraction);
        
        DateTimeFormatter formatter = DateTimeFormatter.ISO_DATE_TIME;
        LocalDateTime start = LocalDateTime.parse(request.getStartTime(), formatter);
        LocalDateTime end = LocalDateTime.parse(request.getEndTime(), formatter);
        
        log.setStartTime(start);
        log.setEndTime(end);
        
        long durationSeconds = java.time.Duration.between(start, end).getSeconds();
        log.setDuration((int) durationSeconds);
        
        return activityLogRepository.save(log);
    }

    @Transactional
    public void setDistractions(DistractionSetRequest request) {
        User user = userRepository.findById(request.getUserId())
                .orElseThrow(() -> new RuntimeException("User not found"));
                
        // Clear previous and set new
        blockedAppRepository.deleteAll(blockedAppRepository.findByUserId(user.getId()));
        user.getBlockedApps().clear();
        
        List<BlockedApp> apps = request.getBlockedApps().stream().map(appName -> {
            BlockedApp app = new BlockedApp();
            app.setAppName(appName);
            app.setUser(user);
            return app;
        }).collect(Collectors.toList());
        
        user.getBlockedApps().addAll(apps);
        userRepository.save(user);
    }
    
    public List<String> getUserDistractions(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        return user.getBlockedApps().stream().map(BlockedApp::getAppName).collect(Collectors.toList());
    }

    public List<ActivityLog> getSessionActivity(Long sessionId) {
        return activityLogRepository.findByStudySessionId(sessionId);
    }
}
