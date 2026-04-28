package com.smartstudy.backend.dto;

public class SessionStartRequest {
    private Long userId;
    private Integer plannedDuration; // in minutes

    public Long getUserId() { return userId; }
    public void setUserId(Long userId) { this.userId = userId; }

    public Integer getPlannedDuration() { return plannedDuration; }
    public void setPlannedDuration(Integer plannedDuration) { this.plannedDuration = plannedDuration; }
}
