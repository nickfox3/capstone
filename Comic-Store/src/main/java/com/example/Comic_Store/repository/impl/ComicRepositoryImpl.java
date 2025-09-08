package com.example.Comic_Store.repository.impl;

import com.example.Comic_Store.model.Comics;
import com.example.Comic_Store.repository.ComicRepository;
import com.example.Comic_Store.repository.mapper.ComicRowMapper;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.support.GeneratedKeyHolder;
import org.springframework.jdbc.support.KeyHolder;
import org.springframework.stereotype.Repository;

import java.sql.PreparedStatement;
import java.sql.Statement;
import java.util.List;
import java.util.Optional;

@Repository
public class ComicRepositoryImpl implements ComicRepository {

    private final JdbcTemplate jdbc;
    private final ComicRowMapper mapper = new ComicRowMapper();

    public ComicRepositoryImpl(JdbcTemplate jdbcTemplate) {
        this.jdbc = jdbcTemplate;
    }

    @Override
    public List<Comics> findAll() {
        final String sql = """
            SELECT id, title, description, genre, rating, price, image_url,
                   is_new, is_featured, new_arrivals, publisher_id
            FROM comics
            ORDER BY id
        """;
        return jdbc.query(sql, mapper);
    }

    @Override
    public Optional<Comics> findById(int id) {
        final String sql = """
            SELECT id, title, description, genre, rating, price, image_url,
                   is_new, is_featured, new_arrivals, publisher_id
            FROM comics
            WHERE id = ?
        """;
        var list = jdbc.query(sql, mapper, id);
        return list.stream().findFirst();
    }

    /** INSERT and return the created entity with generated id */
    @Override
    public Comics add(Comics comic) {
        final String sql = """
            INSERT INTO comics
              (title, description, genre, rating, price, image_url,
               is_new, is_featured, new_arrivals, publisher_id)
            VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
        """;

        KeyHolder kh = new GeneratedKeyHolder();
        jdbc.update(conn -> {
            PreparedStatement ps = conn.prepareStatement(sql, Statement.RETURN_GENERATED_KEYS);
            ps.setString(1, comic.getTitle());
            ps.setString(2, comic.getDescription());
            ps.setString(3, comic.getGenre());
            ps.setDouble(4, comic.getRating());
            ps.setDouble(5, comic.getPrice());
            ps.setString(6, comic.getImageUrl());
            ps.setBoolean(7, comic.isNew());
            ps.setBoolean(8, comic.isFeatured());
            ps.setBoolean(9, comic.isNewArrivals());
            ps.setInt(10, comic.getPublisherId());
            return ps;
        }, kh);

        Number key = kh.getKey();
        if (key != null) comic.setId(key.intValue());
        return comic;
    }

    /** UPDATE everything and return the fresh row */
    @Override
    public Comics update(Comics comic) {
        final String sql = """
            UPDATE comics
               SET title = ?,
                   description = ?,
                   genre = ?,
                   rating = ?,
                   price = ?,
                   image_url = ?,
                   is_new = ?,
                   is_featured = ?,
                   new_arrivals = ?,
                   publisher_id = ?
             WHERE id = ?
        """;

        jdbc.update(sql,
                comic.getTitle(),
                comic.getDescription(),
                comic.getGenre(),
                comic.getRating(),
                comic.getPrice(),
                comic.getImageUrl(),
                comic.isNew(),
                comic.isFeatured(),
                comic.isNewArrivals(),
                comic.getPublisherId(),
                comic.getId()
        );

        return findById(comic.getId()).orElse(comic);
    }

    /**
     * If id==0 (unsaved), INSERT; otherwise UPDATE and return the refreshed entity.
     */
    @Override
    public Comics save(Comics comic) {
        return comic.getId() == 0 ? add(comic) : update(comic);
    }

    @Override
    public boolean updatePrice(int id, double price) {
        final String sql = "UPDATE comics SET price = ? WHERE id = ?";
        return jdbc.update(sql, price, id) > 0;
    }

    @Override
    public boolean deleteById(int id) {
        final String sql = "DELETE FROM comics WHERE id = ?";
        return jdbc.update(sql, id) > 0;
    }

    @Override
    public List<Comics> getNewComics() {
        final String sql = """
            SELECT id, title, description, genre, rating, price, image_url,
                   is_new, is_featured, new_arrivals, publisher_id
            FROM comics
            WHERE is_new = 1
            ORDER BY id DESC
        """;
        return jdbc.query(sql, mapper);
    }

    @Override
    public List<Comics> getFeaturedComics() {
        final String sql = """
            SELECT id, title, description, genre, rating, price, image_url,
                   is_new, is_featured, new_arrivals, publisher_id
            FROM comics
            WHERE is_featured = 1
            ORDER BY id DESC
        """;
        return jdbc.query(sql, mapper);
    }

    @Override
    public List<Comics> getNewArrivals() {
        final String sql = """
            SELECT id, title, description, genre, rating, price, image_url,
                   is_new, is_featured, new_arrivals, publisher_id
            FROM comics
            WHERE new_arrivals = 1
            ORDER BY id DESC
        """;
        return jdbc.query(sql, mapper);
    }
}

