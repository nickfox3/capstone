package com.example.Comic_Store.service;

import com.example.Comic_Store.model.RareComics;
import com.example.Comic_Store.repository.RareComicRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class RareComicService {

    private final RareComicRepository RarecomicRepository;

    @Autowired
    public RareComicService(RareComicRepository comicRepository) {
        this.RarecomicRepository = comicRepository;
    }

    public List<RareComics> getAllComics() {
        return RarecomicRepository.findAll();
    }

    public Optional<RareComics> getComicById(int id) {
        return RarecomicRepository.findById(id);
    }

    public void addComic(RareComics comic) {
        RarecomicRepository.save(comic);
    }

    public boolean updateComic(RareComics comic) {
        return RarecomicRepository.update(comic);
    }

    public boolean deleteComic(int id) {
        return RarecomicRepository.delete(id);
    }
}

