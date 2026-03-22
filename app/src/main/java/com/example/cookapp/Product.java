package com.example.cookapp;

public class Product {
    private int id;
    private String name;
    private String unit;
    private String priceText;
    private int imageResId;

    public Product(int id, String name, String unit, String priceText, int imageResId) {
        this.id = id;
        this.name = name;
        this.unit = unit;
        this.priceText = priceText;
        this.imageResId = imageResId;
    }

    public int getId() { return id; }
    public void setId(int id) { this.id = id; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public String getUnit() { return unit; }
    public void setUnit(String unit) { this.unit = unit; }
    public String getPriceText() { return priceText; }
    public void setPriceText(String priceText) { this.priceText = priceText; }
    public int getImageResId() { return imageResId; }
    public void setImageResId(int imageResId) { this.imageResId = imageResId; }
}
