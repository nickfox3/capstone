package com.example.Comic_Store.model;

public class RareComics {
    private int id;
    private String title;
    private String description;
    private String genre;
    private String publisher;
    private double price;
    private String imageUrl; // `image_url`
    private String rarity_level;
    private int issue_year;

    public RareComics () {}

    public RareComics(int id, String title, String description, String genre, String publisher, double price, String imageUrl, String rarityLevel, int issueYear) {
        this.id = id;
        this.title = title;
        this.description = description;
        this.genre = genre;
        this.publisher = publisher;
        this.price = price;
        this.imageUrl = imageUrl;
        rarity_level = rarityLevel;
        issue_year = issueYear;
    }

    public String getTitle() {
        return title;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getGenre() {
        return genre;
    }

    public void setGenre(String genre) {
        this.genre = genre;
    }

    public String getPublisher() {
        return publisher;
    }

    public void setPublisher(String publisher) {
        this.publisher = publisher;
    }

    public double getPrice() {
        return price;
    }

    public void setPrice(double price) {
        this.price = price;
    }

    public String getImageUrl() {
        return imageUrl;
    }

    public void setImageUrl(String imageUrl) {
        this.imageUrl = imageUrl;
    }

    public String getRarity_level() {
        return rarity_level;
    }

    public void setRarity_level(String rarity_level) {
        this.rarity_level = rarity_level;
    }

    public int getIssue_year() {
        return issue_year;
    }

    public void setIssue_year(Integer issue_year) {
        this.issue_year = issue_year;
    }

    public int getId() {
        return id;
    }

    public void setId(int id) {
        this.id = id;
    }
}
