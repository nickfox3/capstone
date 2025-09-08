package com.example.Comic_Store.controller;

import com.example.Comic_Store.model.Comics;
import com.example.Comic_Store.service.ComicService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.util.UriComponentsBuilder;

import java.net.URI;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/comics")
@CrossOrigin(origins = {"http://localhost:5173","http://127.0.0.1:5173"})
public class ComicController {

    private final ComicService comicService;

    public ComicController(ComicService comicService) {
        this.comicService = comicService;
    }

    // GET /api/comics  -> all
    @GetMapping
    public ResponseEntity<List<Comics>> getAllComics() {
        return ResponseEntity.ok(comicService.getAllComics());
    }

    // GET /api/comics/new  -> only is_new = 1
    @GetMapping("/new")
    public ResponseEntity<List<Comics>> getNewComics() {
        return ResponseEntity.ok(comicService.getNewComics());
    }

    // GET /api/comics/featured  -> only is_featured = 1
    @GetMapping("/featured")
    public ResponseEntity<List<Comics>> getFeaturedComics() {
        return ResponseEntity.ok(comicService.getFeaturedComics());
    }

    // GET /api/comics/new_arrivals
    @GetMapping("/new_arrivals")
    public ResponseEntity<List<Comics>> getNewArrivals() {
        return ResponseEntity.ok(comicService.getNewArrivals());
    }

    // GET /api/comics/{id}
    @GetMapping("/{id}")
    public ResponseEntity<Comics> getComicById(@PathVariable int id) {
        return comicService.getComicById(id)
                .map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    // POST /api/comics  (ADMIN)
    @PostMapping
    public ResponseEntity<Comics> addComic(@RequestBody Comics comic, UriComponentsBuilder uri) {
        Comics created = comicService.addComic(comic);
        URI location = uri.path("/api/comics/{id}").buildAndExpand(created.getId()).toUri();
        return ResponseEntity.created(location).body(created);
    }

    // PUT /api/comics/{id}  (ADMIN) – full update
    @PutMapping("/{id}")
    public ResponseEntity<Comics> updateComic(@PathVariable int id, @RequestBody Comics comic) {
        return comicService.getComicById(id)
                .map(existing -> {
                    comic.setId(id);
                    Comics updated = comicService.updateComic(comic);
                    return ResponseEntity.ok(updated);
                })
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    // PATCH /api/comics/{id}/price  (ADMIN) – update only price
    @PatchMapping("/{id}/price")
    public ResponseEntity<?> updatePrice(@PathVariable int id, @RequestBody Map<String, Object> body) {
        Object p = body.get("price");
        if (p == null) return ResponseEntity.badRequest().body(Map.of("message","price is required"));
        double price = (p instanceof Number n) ? n.doubleValue() : Double.parseDouble(p.toString());

        boolean ok = comicService.updatePrice(id, price);
        if (!ok) return ResponseEntity.notFound().build();

        return comicService.getComicById(id)
                .<ResponseEntity<?>>map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.ok().build());
    }

    // DELETE /api/comics/{id}  (ADMIN)
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteComic(@PathVariable int id) {
        boolean deleted = comicService.deleteComic(id);
        return deleted ? ResponseEntity.ok("Comic deleted successfully.")
                : ResponseEntity.notFound().build();
    }
}

