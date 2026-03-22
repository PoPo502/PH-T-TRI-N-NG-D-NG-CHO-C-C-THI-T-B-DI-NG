package com.example.cookapp;

public class Store {
    private String id;
    private String name;
    private String type;
    private String distance;
    private String address;
    private boolean isOpen;
    private double rating;

    public Store(String id, String name, String type, String distance, String address, boolean isOpen, double rating) {
        this.id = id;
        this.name = name;
        this.type = type;
        this.distance = distance;
        this.address = address;
        this.isOpen = isOpen;
        this.rating = rating;
    }

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getType() { return type; }
    public void setType(String type) { this.type = type; }
    public String getDistance() { return distance; }
    public void setDistance(String distance) { this.distance = distance; }
    public String getAddress() { return address; }
    public void setAddress(String address) { this.address = address; }
    public boolean isOpen() { return isOpen; }
    public void setOpen(boolean open) { isOpen = open; }
    public double getRating() { return rating; }
    public void setRating(double rating) { this.rating = rating; }
}
