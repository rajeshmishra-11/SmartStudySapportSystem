package com.smartstudy.backend.service;

import com.smartstudy.backend.model.ActivityLog;
import com.smartstudy.backend.model.StudySession;
import com.smartstudy.backend.repository.StudySessionRepository;
import com.smartstudy.backend.repository.UserRepository;
import com.smartstudy.backend.model.User;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ReportService {

    @Autowired
    private StudySessionRepository sessionRepository;

    @Autowired
    private UserRepository userRepository;

    public StudySession generateSessionReport(Long sessionId) {
        StudySession session = sessionRepository.findById(sessionId)
                .orElseThrow(() -> new RuntimeException("Session not found"));

        if (session.getEndTime() == null) {
            throw new RuntimeException("Session is not closed yet");
        }

        List<ActivityLog> logs = session.getActivityLogs();
        long plannedSeconds = session.getPlannedDuration() * 60L;
        long totalStudySeconds = java.time.Duration.between(session.getStartTime(), session.getEndTime()).getSeconds();
        if (totalStudySeconds > plannedSeconds) {
            totalStudySeconds = plannedSeconds; // Cap it at 100% base
        }

        double baseScore = 0.0;
        if (plannedSeconds > 0) {
            baseScore = ((double) totalStudySeconds / plannedSeconds) * 100.0;
        }

        long distractionAttempts = 0;
        if (logs != null) {
             distractionAttempts = logs.stream()
                .filter(ActivityLog::getIsDistraction)
                .count();
        }

        double focusScore = baseScore - (distractionAttempts * 3.0);
        if (focusScore < 0) focusScore = 0.0;

        session.setFocusScore(java.math.BigDecimal.valueOf(focusScore));
        session = sessionRepository.save(session);
        
        User user = session.getUser();
        if (focusScore >= 80) {
            user.setXp((user.getXp() == null ? 0 : user.getXp()) + 10);
        }
        
        int xp = user.getXp() == null ? 0 : user.getXp();
        List<String> b = user.getBadges() == null ? new java.util.ArrayList<>() : user.getBadges();
        
        if (xp >= 100 && !b.contains("Consistency Scholar")) b.add("Consistency Scholar");
        if (xp >= 200 && !b.contains("Focus Master")) b.add("Focus Master");
        if (xp >= 300 && !b.contains("Zen Architect")) b.add("Zen Architect");
        
        user.setBadges(b);
        userRepository.save(user);
        
        return session;
    }
}
