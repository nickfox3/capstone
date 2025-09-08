package com.example.Comic_Store.repository.mapper;

import com.example.Comic_Store.model.RareComics;
import org.springframework.jdbc.core.RowMapper;

import java.sql.ResultSet;
import java.sql.SQLException;

public class RareComicRowMapper implements RowMapper<RareComics> {

    @Override
    public RareComics mapRow(ResultSet rs, int rowNum) throws SQLException {
        RareComics RareComic = new RareComics();
        RareComic.setId(rs.getInt("id"));
        RareComic.setTitle(rs.getString("title"));
        RareComic.setDescription(rs.getString("description"));
        RareComic.setGenre(rs.getString("genre"));
        RareComic.setPublisher(rs.getString("publisher"));
        RareComic.setPrice(rs.getDouble("price"));
        RareComic.setImageUrl(rs.getString("image_url"));
        RareComic.setRarity_level(rs.getString("rarity_level"));
        RareComic.setIssue_year(rs.getInt("issue_year"));

        return RareComic;

    }
}
