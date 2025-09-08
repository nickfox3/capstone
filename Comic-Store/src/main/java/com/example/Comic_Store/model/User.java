package com.example.Comic_Store.model;

import com.fasterxml.jackson.annotation.JsonIgnore;

public class User {
    private Integer userId;
    private String username;
    private String role; // USER / ADMIN
    @JsonIgnore
    private String password;

    public Integer getUserId() { return userId; }
    public void setUserId(Integer userId) { this.userId = userId; }
    public String getUsername() { return username; }
    public void setUsername(String username) { this.username = username; }
    public String getRole() { return role; }
    public void setRole(String role) { this.role = role; }
    public String getPassword() { return password; }
    public void setPassword(String password) { this.password = password; }
}
