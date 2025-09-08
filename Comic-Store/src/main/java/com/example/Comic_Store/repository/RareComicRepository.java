package com.example.Comic_Store.repository;

import com.example.Comic_Store.model.RareComics;

import java.util.List;
import java.util.Optional;

public interface RareComicRepository {
    void save(RareComics rareComic);
    List<RareComics> findAll();
    Optional<RareComics> findById(int id);
    boolean update(RareComics rareComic);
    boolean delete(int id);
}

