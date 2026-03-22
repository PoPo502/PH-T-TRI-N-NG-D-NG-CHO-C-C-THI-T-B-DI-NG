package com.example.cookapp;

public class Recipe {
    private String title;
    private String calories;
    private String time;
    private int imageResId;
    private String likes;
    private String comments;

    public Recipe(String title, String calories, String time, int imageResId) {
        this.title = title;
        this.calories = calories;
        this.time = time;
        this.imageResId = imageResId;
        this.likes = "200";
        this.comments = "20";
    }

    public Recipe(String title, String calories, String time, int imageResId, String likes, String comments) {
        this.title = title;
        this.calories = calories;
        this.time = time;
        this.imageResId = imageResId;
        this.likes = likes;
        this.comments = comments;
    }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public String getCalories() { return calories; }
    public void setCalories(String calories) { this.calories = calories; }
    public String getTime() { return time; }
    public void setTime(String time) { this.time = time; }
    public int getImageResId() { return imageResId; }
    public void setImageResId(int imageResId) { this.imageResId = imageResId; }
    public String getLikes() { return likes; }
    public void setLikes(String likes) { this.likes = likes; }
    public String getComments() { return comments; }
    public void setComments(String comments) { this.comments = comments; }
}
