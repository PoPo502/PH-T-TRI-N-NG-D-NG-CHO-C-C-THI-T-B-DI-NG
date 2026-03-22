package com.example.cookapp;

public class FavoriteRecipe {
    private String id;
    private String name;
    private int imgResId;

    public FavoriteRecipe(String id, String name, int imgResId) {
        this.id = id;
        this.name = name;
        this.imgResId = imgResId;
    }

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    public int getImgResId() { return imgResId; }
    public void setImgResId(int imgResId) { this.imgResId = imgResId; }
}
