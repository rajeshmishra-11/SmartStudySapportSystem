package com.smartstudy.backend.model;

import jakarta.persistence.*;

@Entity
@Table(name = "BLOCKED_APPS")
public class BlockedApp {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    @Column(name = "app_name", nullable = false)
    private String appName;

    public BlockedApp() {}

    // Getters and Setters

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public User getUser() { return user; }
    public void setUser(User user) { this.user = user; }

    public String getAppName() { return appName; }
    public void setAppName(String appName) { this.appName = appName; }
}
