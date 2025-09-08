package com.example.Comic_Store.service;

import com.example.Comic_Store.model.Publishers;
import com.example.Comic_Store.repository.PublisherRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class PublisherService {

    private final PublisherRepository publisherRepository;

    @Autowired
    public PublisherService(PublisherRepository publisherRepository) {
        this.publisherRepository = publisherRepository;
    }

    public List<Publishers> getAllPublishers() {
        return publisherRepository.getAll();
    }

    public Publishers getPublisherById(String id) {
        return publisherRepository.getById(id);
    }

    public void addPublisher(Publishers publisher) {
        publisherRepository.add(publisher);
    }

    public void updatePublisher(Publishers publisher) {
        publisherRepository.update(publisher);
    }

    public void deletePublisher(String id) {
        publisherRepository.delete(id);
    }
}
