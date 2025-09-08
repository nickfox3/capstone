package com.example.Comic_Store;

import com.example.Comic_Store.model.Publishers;

import com.example.Comic_Store.repository.impl.PublisherRepositoryImpl;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.datasource.DriverManagerDataSource;

import java.util.List;

import static org.junit.jupiter.api.Assertions.*;

class PublisherRepositoryImplTest {

    private PublisherRepositoryImpl repo;

    @BeforeEach
    void setup() {
        DriverManagerDataSource ds = new DriverManagerDataSource();
        ds.setDriverClassName("com.mysql.cj.jdbc.Driver");
        ds.setUrl("jdbc:mysql://localhost:3306/comics_store_tests"); // your test DB
        ds.setUsername("root");
        ds.setPassword("Fox730864");

        JdbcTemplate jdbcTemplate = new JdbcTemplate(ds);
        jdbcTemplate.execute("CALL set_known_good_state()"); // reset to known data

        repo = new PublisherRepositoryImpl(jdbcTemplate);
    }

    @Test
    void shouldGetAllPublishers() {
        List<Publishers> publishers = repo.getAll();
        assertNotNull(publishers);
        assertFalse(publishers.isEmpty());
    }

    @Test
    void shouldGetPublisherById() {
        Publishers publisher = repo.getById("1");
        assertNotNull(publisher);
        assertEquals("1", publisher.getPublisher_Id());
    }

    @Test
    void shouldAddAndDeletePublisher() {
        Publishers newPublisher = new Publishers();
        newPublisher.setPublisher_Id("101");
        newPublisher.setName("Valiant");

        repo.add(newPublisher);

        Publishers fetched = repo.getById("101");
        assertEquals("Valiant", fetched.getName());

        repo.delete("101");
        assertThrows(Exception.class, () -> repo.getById("101"));
    }

    @Test
    void shouldUpdatePublisher() {
        Publishers publisher = repo.getById("2");
        String oldName = publisher.getName();

        publisher.setName("Updated Name");
        repo.update(publisher);

        Publishers updated = repo.getById("2");
        assertEquals("Updated Name", updated.getName());

        // Optional: revert change if needed
        publisher.setName(oldName);
        repo.update(publisher);
    }
}
