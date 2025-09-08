package com.example.Comic_Store.repository;

import com.example.Comic_Store.model.User;

import java.util.List;
import java.util.Optional;

public interface UserRepository {
    Optional<User> findById(int id);
    Optional<User> findByUsername(String username);
    List<User> findAll();
    int create(String username, String rawPassword, String role); // returns new id
    boolean updateRole(int userId, String role);
    boolean delete(int userId);
    Optional<String> findPasswordHashByUsername(String username);
}
