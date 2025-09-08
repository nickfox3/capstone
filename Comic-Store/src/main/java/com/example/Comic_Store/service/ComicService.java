package com.example.Comic_Store.service;

import com.example.Comic_Store.model.Comics;
import com.example.Comic_Store.repository.ComicRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class ComicService {

    private final ComicRepository comicRepository;

    public ComicService(ComicRepository comicRepository) {
        this.comicRepository = comicRepository;
    }

    public List<Comics> getAllComics() {
        return comicRepository.findAll();
    }

    public Optional<Comics> getComicById(int id) {
        return comicRepository.findById(id);
    }

    public Comics addComic(Comics comic) {
        return comicRepository.save(comic);
    }

    public Comics updateComic(Comics comic) {
        return comicRepository.save(comic);
    }

    public boolean deleteComic(int id) {
        return comicRepository.deleteById(id);
    }

    public boolean updatePrice(int id, double price) {
        return comicRepository.updatePrice(id, price);
    }

    public List<Comics> getNewComics() { return comicRepository.getNewComics(); }

    public List<Comics> getFeaturedComics() { return comicRepository.getFeaturedComics(); }

    public List<Comics> getNewArrivals() { return comicRepository.getNewArrivals(); }
}

