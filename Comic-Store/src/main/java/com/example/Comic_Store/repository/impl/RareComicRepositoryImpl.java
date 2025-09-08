package com.example.Comic_Store.repository.impl;

import com.example.Comic_Store.model.RareComics;
import com.example.Comic_Store.repository.mapper.RareComicRowMapper;
import com.example.Comic_Store.repository.RareComicRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public class RareComicRepositoryImpl implements RareComicRepository {

    @Autowired
    private final JdbcTemplate jdbcTemplate;

    public RareComicRepositoryImpl(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    // Create
    @Override
    public void save(RareComics rareComic) {
        String sql = """
            INSERT INTO rare_comics\s
            (title, description, genre, publisher, price, image_url, rarity_level, issue_year)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?)
       \s""";
        jdbcTemplate.update(sql,
                rareComic.getTitle(),
                rareComic.getDescription(),
                rareComic.getGenre(),
                rareComic.getPublisher(),
                rareComic.getPrice(),
                rareComic.getImageUrl(),
                rareComic.getRarity_level(),
                rareComic.getIssue_year());
    }

    // Read all
    @Override
    public List<RareComics> findAll() {
        String sql = "SELECT * FROM rare_comics";
        return jdbcTemplate.query(sql, new RareComicRowMapper());
    }

    // Read by ID
    @Override
    public Optional<RareComics> findById(int id) {
        String sql = "SELECT * FROM rare_comics WHERE id = ?";
        List<RareComics> result = jdbcTemplate.query(sql, new RareComicRowMapper(), id);
        return result.stream().findFirst();
    }

    // Update
    @Override
    public boolean update(RareComics rareComic) {
        String sql = """
            UPDATE rare_comics SET
                title = ?,
                description = ?,
                genre = ?,
                publisher = ?,
                price = ?,
                image_url = ?,
                rarity_level = ?,
                issue_year = ?
            WHERE id = ?
        """;
        int rows = jdbcTemplate.update(sql,
                rareComic.getTitle(),
                rareComic.getDescription(),
                rareComic.getGenre(),
                rareComic.getPublisher(),
                rareComic.getPrice(),
                rareComic.getImageUrl(),
                rareComic.getRarity_level(),
                rareComic.getIssue_year(),
                rareComic.getId());
        return rows > 0;
    }

    // Delete
    @Override
    public boolean delete(int id) {
        String sql = "DELETE FROM rare_comics WHERE id = ?";
        return jdbcTemplate.update(sql, id) > 0;
    }
}
