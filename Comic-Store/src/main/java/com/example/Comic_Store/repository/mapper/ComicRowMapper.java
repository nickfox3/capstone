// src/main/java/.../repository/mapper/ComicRowMapper.java
package com.example.Comic_Store.repository.mapper;

import com.example.Comic_Store.model.Comics;
import org.springframework.jdbc.core.RowMapper;

import java.math.BigDecimal;
import java.sql.ResultSet;
import java.sql.SQLException;

public class ComicRowMapper implements RowMapper<Comics> {

    @Override
    public Comics mapRow(ResultSet rs, int rowNum) throws SQLException {
        Comics c = new Comics();
        c.setId(rs.getInt("id"));
        c.setTitle(rs.getString("title"));
        c.setDescription(rs.getString("description"));
        c.setGenre(rs.getString("genre"));

        // DECIMAL -> BigDecimal -> double (null-safe)
        c.setRating(getDouble(rs, "rating"));
        c.setPrice(getDouble(rs, "price"));

        c.setImageUrl(rs.getString("image_url"));

        // TINYINT(1)/BIT(1) -> boolean (driver handles 0/1)
        c.setNew(rs.getBoolean("is_new"));
        c.setFeatured(rs.getBoolean("is_featured"));
        c.setNewArrivals(rs.getBoolean("new_arrivals"));

        // null-safe int
        int pubId = rs.getInt("publisher_id");
        c.setPublisherId(rs.wasNull() ? 0 : pubId);

        return c;
    }

    private double getDouble(ResultSet rs, String col) throws SQLException {
        BigDecimal bd = rs.getBigDecimal(col);
        return bd != null ? bd.doubleValue() : 0.0;
    }
}



