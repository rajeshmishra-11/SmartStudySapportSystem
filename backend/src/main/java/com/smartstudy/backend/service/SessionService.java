package com.smartstudy.backend.service;

import com.smartstudy.backend.model.StudySession;
import com.smartstudy.backend.model.User;
import com.smartstudy.backend.repository.StudySessionRepository;
import com.smartstudy.backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class SessionService {

    @Autowired
    private StudySessionRepository sessionRepository;

    @Autowired
    private UserRepository userRepository;

    public StudySession startSession(Long userId, Integer plannedDuration) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));

        StudySession session = new StudySession();
        session.setUser(user);
        session.setStartTime(LocalDateTime.now());
        session.setPlannedDuration(plannedDuration);
        return sessionRepository.save(session);
    }

    @Autowired
    private ReportService reportService;

    public StudySession endSession(Long sessionId) {
        StudySession session = sessionRepository.findById(sessionId)
                .orElseThrow(() -> new RuntimeException("Session not found"));
        session.setEndTime(LocalDateTime.now());
        sessionRepository.save(session);
        
        // Calculate focus score automatically
        return reportService.generateSessionReport(session.getId());
    }

    public List<StudySession> getUserSessions(Long userId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new RuntimeException("User not found"));
        return user.getSessions();
    }
}
