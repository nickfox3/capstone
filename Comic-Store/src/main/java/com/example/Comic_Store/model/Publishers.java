package com.example.Comic_Store.model;

public class Publishers {
    private String publisher_Id;
    private String name;

    public Publishers() {}

    public Publishers(String publisherId, String name) {
        publisher_Id = publisherId;
        this.name = name;
    }

    public String getPublisher_Id() {
        return publisher_Id;
    }

    public void setPublisher_Id(String publisher_Id) {
        this.publisher_Id = publisher_Id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }
}
