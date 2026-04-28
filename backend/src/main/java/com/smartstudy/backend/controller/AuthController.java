package com.smartstudy.backend.controller;

import com.smartstudy.backend.dto.AuthRequest;
import com.smartstudy.backend.dto.AuthResponse;
import com.smartstudy.backend.service.AuthService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @Autowired
    private AuthService authService;

    @PostMapping("/register")
    public ResponseEntity<AuthResponse> register(@RequestBody AuthRequest request) {
        return ResponseEntity.ok(authService.register(request));
    }

    @PostMapping("/login")
    public ResponseEntity<AuthResponse> login(@RequestBody AuthRequest request) {
        return ResponseEntity.ok(authService.login(request));
    }

    @GetMapping("/me/{id}")
    public ResponseEntity<com.smartstudy.backend.model.User> getMe(@PathVariable Long id) {
        return ResponseEntity.ok(authService.getUser(id));
    }
}
