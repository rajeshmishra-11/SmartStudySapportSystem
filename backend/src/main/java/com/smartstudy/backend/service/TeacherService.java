package com.smartstudy.backend.service;

import com.smartstudy.backend.model.User;
import com.smartstudy.backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;
import com.smartstudy.backend.dto.TeacherAnalyticsDTO;
import com.smartstudy.backend.dto.TeacherAnalyticsDTO.StudentAnalyticsDTO;
import java.math.BigDecimal;
import java.util.ArrayList;

@Service
public class TeacherService {

    @Autowired
    private UserRepository userRepository;

    public List<User> getAllStudents() {
        return userRepository.findAll().stream()
                .filter(user -> "student".equalsIgnoreCase(user.getRole()))
                .collect(Collectors.toList());
    }

    public TeacherAnalyticsDTO getClassAnalytics() {
        List<User> students = getAllStudents();
        List<StudentAnalyticsDTO> atRisk = new ArrayList<>();
        double totalScores = 0.0;
        int totalValidSessions = 0;
        
        for (User student : students) {
            if (student.getSessions() == null || student.getSessions().isEmpty()) continue;
            double studentTotal = 0.0;
            int validStudentSessions = 0;
            for (var session : student.getSessions()) {
                if (session.getFocusScore() != null) {
                    studentTotal += session.getFocusScore().doubleValue();
                    validStudentSessions++;
                }
            }
            if (validStudentSessions > 0) {
                double studentAvg = studentTotal / validStudentSessions;
                totalScores += studentAvg;
                totalValidSessions++;
                
                if (studentAvg < 40.0) {
                    atRisk.add(new StudentAnalyticsDTO(student.getId(), student.getName(), BigDecimal.valueOf(studentAvg)));
                }
            }
        }
        
        double classAvg = totalValidSessions > 0 ? (totalScores / totalValidSessions) : 0.0;
        return new TeacherAnalyticsDTO(BigDecimal.valueOf(classAvg), atRisk);
    }
}
