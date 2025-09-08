// com/example/Comic_Store/service/UserService.java
package com.example.Comic_Store.service;

import com.example.Comic_Store.model.User;
import com.example.Comic_Store.repository.UserRepository;
import org.springframework.dao.DuplicateKeyException;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class UserService {
    private final UserRepository repo;
    private final BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();

    public UserService(UserRepository repo) {
        this.repo = repo;
    }

    public List<User> all() { return repo.findAll(); }
    public Optional<User> byId(int id) { return repo.findById(id); }
    public Optional<User> byUsername(String username) { return repo.findByUsername(username); }


    public User register(String username, String password) {
        String u = username == null ? "" : username.trim();
        String p = password == null ? "" : password;

        if (u.isBlank()) throw new IllegalArgumentException("Username is required.");
        if (p.length() < 6) throw new IllegalArgumentException("Password must be at least 6 characters.");

        try {
            String hash = encoder.encode(p);                  // <-- hash here
            int id = repo.create(u, hash, "USER");            // <-- store hash, not plain text
            return repo.findById(id).orElseThrow();
        } catch (DuplicateKeyException e) {
            throw new IllegalStateException("Username already exists.");
        }
    }


    public Optional<User> login(String username, String password) {
        if (username == null || password == null) return Optional.empty();

        var hashOpt = repo.findPasswordHashByUsername(username);
        if (hashOpt.isEmpty()) return Optional.empty();

        boolean ok = encoder.matches(password, hashOpt.get());
        return ok ? repo.findByUsername(username) : Optional.empty();
    }

    public boolean updateRole(int userId, String role) { return repo.updateRole(userId, role); }
    public boolean delete(int userId) { return repo.delete(userId); }
}

