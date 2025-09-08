package com.example.Comic_Store.repository.impl;

import com.example.Comic_Store.model.User;
import com.example.Comic_Store.repository.UserRepository;
import com.example.Comic_Store.repository.mapper.UserMapper;
import org.springframework.dao.EmptyResultDataAccessException;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.support.GeneratedKeyHolder;
import org.springframework.jdbc.support.KeyHolder;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Repository;

import java.sql.PreparedStatement;
import java.util.List;
import java.util.Optional;

@Repository
public class UserRepositoryImpl implements UserRepository {

    private final JdbcTemplate jdbc;
    private final UserMapper mapper = new UserMapper();
    private final BCryptPasswordEncoder encoder = new BCryptPasswordEncoder();

    public UserRepositoryImpl(JdbcTemplate jdbc) { this.jdbc = jdbc; }

    @Override
    public Optional<User> findById(int id) {
        var list = jdbc.query("SELECT user_id, username, role FROM users WHERE user_id=?", mapper, id);
        return list.stream().findFirst();
    }
    @Override
    public Optional<User> findByUsername(String username) {
        String sql = "SELECT user_id, username, role FROM users WHERE username = ?";
        var list = jdbc.query(sql, new UserMapper(), username);
        return list.stream().findFirst();
    }

    @Override
    public Optional<String> findPasswordHashByUsername(String username) {
        String sql = "SELECT password FROM users WHERE username = ?";
        try {
            String hash = jdbc.queryForObject(sql, String.class, username);
            return Optional.ofNullable(hash);
        } catch (EmptyResultDataAccessException ex) {
            return Optional.empty();
        }
    }

    @Override
    public List<User> findAll() {
        String sql = "SELECT user_id, username, role FROM users";
        return jdbc.query(sql, new UserMapper());
    }
    @Override
    public int create(String username, String rawPassword, String role) {
        String sql = "INSERT INTO users(username, password, role) VALUES (?, ?, ?)";
        KeyHolder kh = new GeneratedKeyHolder();
        String hash = encoder.encode(rawPassword);
        jdbc.update(conn -> {
            PreparedStatement ps = conn.prepareStatement(sql, new String[]{"user_id"});
            ps.setString(1, username);
            ps.setString(2, hash);
            ps.setString(3, role);
            return ps;
        }, kh);
        return kh.getKey().intValue();
    }

    @Override
    public boolean updateRole(int userId, String role) {
        return jdbc.update("UPDATE users SET role=? WHERE user_id=?", role, userId) > 0;
    }

    @Override
    public boolean delete(int userId) {
        return jdbc.update("DELETE FROM users WHERE user_id=?", userId) > 0;
    }
}
