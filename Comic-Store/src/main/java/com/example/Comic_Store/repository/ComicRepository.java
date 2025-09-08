package com.example.Comic_Store.repository;

import com.example.Comic_Store.model.Comics;

import java.util.List;
import java.util.Optional;

public interface ComicRepository {
    List<Comics> findAll();
    Optional<Comics> findById(int id);
    Comics save(Comics comic);
    boolean updatePrice(int id, double p);
    boolean deleteById(int id);
    List<Comics> getNewComics();
    List<Comics> getFeaturedComics();
    List<Comics> getNewArrivals();
    Comics add (Comics comic);
    Comics update(Comics comic);

}

