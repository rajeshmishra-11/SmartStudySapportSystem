package com.smartstudy.backend.dto;

import java.util.List;

public class DistractionSetRequest {
    private Long userId;
    private List<String> blockedApps;

    public Long getUserId() { return userId; }
    public void setUserId(Long userId) { this.userId = userId; }

    public List<String> getBlockedApps() { return blockedApps; }
    public void setBlockedApps(List<String> blockedApps) { this.blockedApps = blockedApps; }
}
