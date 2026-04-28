package com.smartstudy.backend.dto;

import java.math.BigDecimal;
import java.util.List;

public class TeacherAnalyticsDTO {
    private BigDecimal averageFocusScore;
    private List<StudentAnalyticsDTO> atRiskStudents;

    public TeacherAnalyticsDTO() {}

    public TeacherAnalyticsDTO(BigDecimal averageFocusScore, List<StudentAnalyticsDTO> atRiskStudents) {
        this.averageFocusScore = averageFocusScore;
        this.atRiskStudents = atRiskStudents;
    }

    public BigDecimal getAverageFocusScore() {
        return averageFocusScore;
    }

    public void setAverageFocusScore(BigDecimal averageFocusScore) {
        this.averageFocusScore = averageFocusScore;
    }

    public List<StudentAnalyticsDTO> getAtRiskStudents() {
        return atRiskStudents;
    }

    public void setAtRiskStudents(List<StudentAnalyticsDTO> atRiskStudents) {
        this.atRiskStudents = atRiskStudents;
    }

    public static class StudentAnalyticsDTO {
        private Long id;
        private String name;
        private BigDecimal averageScore;

        public StudentAnalyticsDTO(Long id, String name, BigDecimal averageScore) {
            this.id = id;
            this.name = name;
            this.averageScore = averageScore;
        }

        public Long getId() { return id; }
        public String getName() { return name; }
        public BigDecimal getAverageScore() { return averageScore; }
    }
}
