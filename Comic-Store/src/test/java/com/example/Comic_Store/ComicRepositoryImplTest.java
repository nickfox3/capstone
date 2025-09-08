package com.example.Comic_Store;

import com.example.Comic_Store.model.Comics;

import com.example.Comic_Store.repository.impl.ComicRepositoryImpl;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.datasource.DriverManagerDataSource;

import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;

class ComicRepositoryImplTest {

    private ComicRepositoryImpl repo;

    @BeforeEach
    void setup() {
        DriverManagerDataSource ds = new DriverManagerDataSource();
        ds.setDriverClassName("com.mysql.cj.jdbc.Driver");
        ds.setUrl("jdbc:mysql://localhost:3306/comics_store_tests"); // test DB
        ds.setUsername("root");
        ds.setPassword("Fox730864");

        JdbcTemplate jdbcTemplate = new JdbcTemplate(ds);
        jdbcTemplate.execute("CALL set_known_good_state()");

        repo = new ComicRepositoryImpl(jdbcTemplate);
    }
    @Test
    void shouldReturnOnlyNewArrivals() {
        List<Comics> rows = repo.getNewArrivals();

        assertNotNull(rows);
        assertFalse(rows.isEmpty(), "Expected at least one new arrival from seed data");
        assertTrue(rows.stream().allMatch(Comics::isNewArrivals),
                "All returned comics must have new_arrivals = true");
    }

    @Test
    void shouldFindAllComics() {
        List<Comics> comics = repo.findAll();
        assertNotNull(comics);
        assertFalse(comics.isEmpty());
    }


    @Test
    void shouldFindComicById() {
        Optional<Comics> comic = repo.findById(1);
        assertTrue(comic.isPresent());
        assertEquals(1, comic.get().getId());
    }

    @Test
    void shouldGetNewComics() {
        List<Comics> newComics = repo.getNewComics();
        assertNotNull(newComics);
        assertTrue(newComics.stream().allMatch(Comics::isNew));
    }

    @Test
    void shouldGetFeaturedComics() {
        List<Comics> featuredComics = repo.getFeaturedComics();
        assertNotNull(featuredComics);
        assertTrue(featuredComics.stream().allMatch(Comics::isFeatured));
    }

    @Test
    void shouldAddComic() {
        Comics c = new Comics();
        c.setTitle("Batman #51");
        c.setDescription("Added from test");
        c.setGenre("Action");
        c.setRating(8.8);
        c.setPrice(5.49);
        c.setImageUrl("https://example.com/add.jpg");
        c.setNew(true);
        c.setFeatured(false);
        c.setPublisherId(1); // seeded publisher

        repo.save(c);

        // verify it exists and has an id
        Comics found = repo.findAll().stream()
                .filter(x -> "Batman #51".equals(x.getTitle()))
                .findFirst()
                .orElseThrow();

        assertTrue(found.getId() > 0);
        assertEquals(1, found.getPublisherId());
        assertTrue(found.isNew());
        assertFalse(found.isFeatured());
    }

    @Test
    void shouldUpdateComic() {
        Comics original = repo.findById(1).orElseThrow(); // seeded row
        original.setTitle("Integration Update");
        original.setPrice(6.25);
        original.setFeatured(true);
        original.setNew(false);

        repo.update(original);

        Comics updated = repo.findById(1).orElseThrow();
        assertEquals("Integration Update", updated.getTitle());
        assertEquals(6.25, updated.getPrice(), 0.0001);
        assertTrue(updated.isFeatured());
        assertFalse(updated.isNew());
    }

    @Test
    void shouldDeleteComic() {
        // first add one we can safely delete
        Comics c = new Comics();
        c.setTitle("Integration Delete");
        c.setDescription("Temp row");
        c.setGenre("Adventure");
        c.setRating(8.0);
        c.setPrice(4.25);
        c.setImageUrl("https://example.com/delete.jpg");
        c.setNew(false);
        c.setFeatured(false);
        c.setPublisherId(1);

        repo.save(c);

        int newId = repo.findAll().stream()
                .filter(x -> "Integration Delete".equals(x.getTitle()))
                .map(Comics::getId)
                .findFirst()
                .orElseThrow();

        assertTrue(repo.deleteById(newId));
        assertTrue(repo.findById(newId).isEmpty());
    }

}

