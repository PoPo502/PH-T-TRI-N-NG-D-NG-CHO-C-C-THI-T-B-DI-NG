package com.example.cookapp;

public class Review {
    private String id;
    private String authorName;
    private int rating;
    private String date;
    private String content;
    private boolean isCurrentUser;

    public Review(String id, String authorName, int rating, String date, String content) {
        this.id = id;
        this.authorName = authorName;
        this.rating = rating;
        this.date = date;
        this.content = content;
        this.isCurrentUser = false;
    }

    public Review(String id, String authorName, int rating, String date, String content, boolean isCurrentUser) {
        this.id = id;
        this.authorName = authorName;
        this.rating = rating;
        this.date = date;
        this.content = content;
        this.isCurrentUser = isCurrentUser;
    }

    public String getId() { return id; }
    public void setId(String id) { this.id = id; }
    public String getAuthorName() { return authorName; }
    public void setAuthorName(String authorName) { this.authorName = authorName; }
    public int getRating() { return rating; }
    public void setRating(int rating) { this.rating = rating; }
    public String getDate() { return date; }
    public void setDate(String date) { this.date = date; }
    public String getContent() { return content; }
    public void setContent(String content) { this.content = content; }
    public boolean isCurrentUser() { return isCurrentUser; }
    public void setCurrentUser(boolean currentUser) { this.isCurrentUser = currentUser; }
}
