package com.smartstudy.backend.controller;

import com.smartstudy.backend.model.User;
import com.smartstudy.backend.service.TeacherService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/teacher")
public class TeacherController {

    @Autowired
    private TeacherService teacherService;

    @GetMapping("/students")
    public ResponseEntity<List<User>> getStudents() {
        return ResponseEntity.ok(teacherService.getAllStudents());
    }

    @GetMapping("/class-analytics")
    public ResponseEntity<com.smartstudy.backend.dto.TeacherAnalyticsDTO> getClassAnalytics() {
        return ResponseEntity.ok(teacherService.getClassAnalytics());
    }
}
