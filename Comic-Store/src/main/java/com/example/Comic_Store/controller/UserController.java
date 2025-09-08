package com.example.Comic_Store.controller;

import com.example.Comic_Store.model.User;
import com.example.Comic_Store.model.UserLoginRequest;
import com.example.Comic_Store.model.UserRegisterRequest;
import com.example.Comic_Store.service.UserService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = {"http://localhost:5173","http://127.0.0.1:5173"})
public class UserController {

    private final UserService service;
    public UserController(UserService service) { this.service = service; }

    @GetMapping
    public ResponseEntity<List<User>> all() { return ResponseEntity.ok(service.all()); }

    @GetMapping("/{id}")
    public ResponseEntity<User> byId(@PathVariable int id) {
        return service.byId(id).map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
    }

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody UserRegisterRequest req) {
        // TODO: add basic validation
        var created = service.register(req.username, req.password);
        return ResponseEntity.ok(created); // no password included in model
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody UserLoginRequest req) {
        return service.login(req.username, req.password)
                .<ResponseEntity<?>>map(ResponseEntity::ok)
                .orElse(ResponseEntity.status(401).body(Map.of("message","Invalid credentials")));
    }

    @PutMapping("/{id}/role")
    public ResponseEntity<Void> updateRole(@PathVariable int id, @RequestBody Map<String,String> body) {
        return service.updateRole(id, body.getOrDefault("role","USER"))
                ? ResponseEntity.noContent().build()
                : ResponseEntity.notFound().build();
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable int id) {
        return service.delete(id) ? ResponseEntity.noContent().build()
                : ResponseEntity.notFound().build();
    }
}

