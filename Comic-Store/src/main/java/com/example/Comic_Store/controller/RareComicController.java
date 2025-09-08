package com.example.Comic_Store.controller;

import com.example.Comic_Store.model.RareComics;
import com.example.Comic_Store.service.RareComicService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/rare-comics")
public class RareComicController {

    private final RareComicService rareComicService;

    @Autowired
    public RareComicController(RareComicService comicService) {
        this.rareComicService = comicService;
    }

    // GET all comics
    @GetMapping
    public ResponseEntity<List<RareComics>> getAllComics() {
        return ResponseEntity.ok(rareComicService.getAllComics());
    }

    // GET comic by ID
    @GetMapping("/{id}")
    public ResponseEntity<Optional<RareComics>> getComicById(@PathVariable int id) {
        Optional<RareComics> comic = rareComicService.getComicById(id);
        if (comic.isPresent()) {
            return ResponseEntity.ok(comic);
        } else {
            return ResponseEntity.notFound().build();
        }
    }

    // POST - Add a new comic
    @PostMapping
    public ResponseEntity<String> addComic(@RequestBody RareComics comic) {
        rareComicService.addComic(comic);
        return ResponseEntity.ok("Comic added successfully.");
    }

    // PUT - Update an existing comic
    @PutMapping("/{id}")
    public ResponseEntity<String> updateComic(@PathVariable int id, @RequestBody RareComics comic) {
        comic.setId(id);
        boolean updated = rareComicService.updateComic(comic);
        if (updated) {
            return ResponseEntity.ok("Comic updated successfully.");
        } else {
            return ResponseEntity.notFound().build();
        }
    }

    // DELETE - Delete a comic by ID
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteComic(@PathVariable int id) {
        boolean deleted = rareComicService.deleteComic(id);
        if (deleted) {
            return ResponseEntity.ok("Comic deleted successfully.");
        } else {
            return ResponseEntity.notFound().build();
        }
    }
}
