package com.example.Comic_Store.repository.mapper;

import com.example.Comic_Store.model.Publishers;
import org.springframework.jdbc.core.RowMapper;

import java.sql.ResultSet;
import java.sql.SQLException;

public class PublishersRowMapper implements RowMapper<Publishers> {
    @Override
    public Publishers mapRow(ResultSet rs, int rowNum) throws SQLException {
        Publishers publisher = new Publishers();
        publisher.setPublisher_Id(rs.getString("publisher_id"));
        publisher.setName(rs.getString("name"));
        return publisher;
    }
}
