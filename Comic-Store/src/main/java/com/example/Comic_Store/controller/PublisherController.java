package com.example.Comic_Store.controller;

import com.example.Comic_Store.model.Publishers;
import com.example.Comic_Store.service.PublisherService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/publishers")
public class PublisherController {

    private final PublisherService publisherService;

    @Autowired
    public PublisherController(PublisherService publisherService) {
        this.publisherService = publisherService;
    }

    @GetMapping
    public List<Publishers> getAllPublishers() {
        return publisherService.getAllPublishers();
    }

    @GetMapping("/{id}")
    public Publishers getPublisherById(@PathVariable String id) {
        return publisherService.getPublisherById(id);
    }

    @PostMapping
    public void addPublisher(@RequestBody Publishers publisher) {
        publisherService.addPublisher(publisher);
    }

    @PutMapping("/{id}")
    public void updatePublisher(@PathVariable String id, @RequestBody Publishers publisher) {
        publisher.setPublisher_Id(id);
        publisherService.updatePublisher(publisher);
    }

    @DeleteMapping("/{id}")
    public void deletePublisher(@PathVariable String id) {
        publisherService.deletePublisher(id);
    }
}

