package com.example.Comic_Store.repository;

import com.example.Comic_Store.model.Publishers;
import java.util.List;

public interface PublisherRepository {
    List<Publishers> getAll();
    Publishers getById(String id);
    Publishers add(Publishers publisher);
    void update(Publishers publisher);
    void delete(String id);
}
