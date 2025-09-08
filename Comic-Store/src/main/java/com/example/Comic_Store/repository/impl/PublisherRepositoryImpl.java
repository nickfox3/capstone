package com.example.Comic_Store.repository.impl;

import com.example.Comic_Store.repository.mapper.PublishersRowMapper;
import com.example.Comic_Store.model.Publishers;
import com.example.Comic_Store.repository.PublisherRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public class PublisherRepositoryImpl implements PublisherRepository {

    @Autowired
    private final JdbcTemplate jdbcTemplate;

    public PublisherRepositoryImpl(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    @Override
    public List<Publishers> getAll() {
        String sql = "SELECT * FROM publisher";
        return jdbcTemplate.query(sql, new PublishersRowMapper());
    }

    @Override
    public Publishers getById(String id) {
        String sql = "SELECT * FROM publisher WHERE publisher_id = ?";
        return jdbcTemplate.queryForObject(sql, new PublishersRowMapper(), id);
    }

    @Override
    public Publishers add(Publishers publisher) {
        String sql = "INSERT INTO publisher (publisher_id, name) VALUES (?, ?)";
        jdbcTemplate.update(sql, publisher.getPublisher_Id(), publisher.getName());
        return publisher;
    }

    @Override
    public void update(Publishers publisher) {
        String sql = "UPDATE publisher SET name = ? WHERE publisher_id = ?";
        jdbcTemplate.update(sql, publisher.getName(), publisher.getPublisher_Id());
    }

    @Override
    public void delete(String id) {
        String sql = "DELETE FROM publisher WHERE publisher_id = ?";
        jdbcTemplate.update(sql, id);
    }
}
