package com.example.Comic_Store;

import com.example.Comic_Store.model.RareComics;

import com.example.Comic_Store.repository.impl.RareComicRepositoryImpl;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.jdbc.datasource.DriverManagerDataSource;

import java.util.List;
import java.util.Optional;

import static org.junit.jupiter.api.Assertions.*;

class RareComicRepositoryImplTest {

    private RareComicRepositoryImpl repo;

    @BeforeEach
    void setup() {
        DriverManagerDataSource ds = new DriverManagerDataSource();
        ds.setDriverClassName("com.mysql.cj.jdbc.Driver");
        ds.setUrl("jdbc:mysql://localhost:3306/comics_store_tests");
        ds.setUsername("root");            // adjust if you use a test user
        ds.setPassword("Fox730864");

        JdbcTemplate jdbc = new JdbcTemplate(ds);
        jdbc.execute("CALL set_known_good_state()");   // clean, predictable data each run

        repo = new RareComicRepositoryImpl(jdbc);
    }

    private RareComics make(String title) {
        RareComics rc = new RareComics();
        rc.setTitle(title);
        rc.setDescription("IT row for " + title);
        rc.setGenre("Superhero");
        rc.setPublisher("Marvel");
        rc.setPrice(123.45);
        rc.setImageUrl("https://example.com/" + title.replace(' ', '_') + ".jpg");
        rc.setRarity_level("Rare");
        rc.setIssue_year(1962);
        return rc;
    }

    @Test
    void shouldSaveAndFindByIdAndDelete() {
        // add
        RareComics toAdd = make("IT_Save_Find_Delete");
        repo.save(toAdd);

        // find created row (by unique title) to get its id
        RareComics created = repo.findAll().stream()
                .filter(rc -> "IT_Save_Find_Delete".equals(rc.getTitle()))
                .findFirst()
                .orElseThrow();

        assertTrue(created.getId() > 0);

        // byId
        Optional<RareComics> byId = repo.findById(created.getId());
        assertTrue(byId.isPresent());
        assertEquals("IT_Save_Find_Delete", byId.get().getTitle());

        // delete
        assertTrue(repo.delete(created.getId()));
        assertTrue(repo.findById(created.getId()).isEmpty());
    }

    @Test
    void shouldUpdateExistingRareComic() {
        // insert one to update
        RareComics toAdd = make("IT_Update");
        repo.save(toAdd);

        RareComics inserted = repo.findAll().stream()
                .filter(rc -> "IT_Update".equals(rc.getTitle()))
                .findFirst()
                .orElseThrow();

        // mutate fields
        inserted.setTitle("IT_Update_Done");
        inserted.setPrice(777.77);
        inserted.setRarity_level("Legendary");
        inserted.setPublisher("DC");
        inserted.setIssue_year(1939);

        assertTrue(repo.update(inserted));

        RareComics after = repo.findById(inserted.getId()).orElseThrow();
        assertEquals("IT_Update_Done", after.getTitle());
        assertEquals(777.77, after.getPrice(), 0.0001);
        assertEquals("Legendary", after.getRarity_level());
        assertEquals("DC", after.getPublisher());
        assertEquals(1939, after.getIssue_year());
    }

    @Test
    void shouldFindAllReturnsInsertedRows() {
        repo.save(make("IT_All_1"));
        repo.save(make("IT_All_2"));

        List<RareComics> all = repo.findAll();
        assertNotNull(all);
        assertTrue(all.size() >= 2);
        assertTrue(all.stream().anyMatch(rc -> "IT_All_1".equals(rc.getTitle())));
        assertTrue(all.stream().anyMatch(rc -> "IT_All_2".equals(rc.getTitle())));
    }

    @Test
    void findById_missing_returnsEmpty_andDeleteMissingFalse() {
        assertTrue(repo.findById(-12345).isEmpty());
        assertFalse(repo.delete(-12345));
    }
}
