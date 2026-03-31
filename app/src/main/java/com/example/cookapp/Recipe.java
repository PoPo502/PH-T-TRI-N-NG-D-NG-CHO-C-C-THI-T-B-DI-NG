package com.example.cookapp;

import com.google.gson.annotations.SerializedName;

/**
 * Model công thức nấu ăn — ánh xạ từ API response (Gson)
 * và cũng dùng trực tiếp trong RecyclerView adapter.
 */
public class Recipe {
    // ── Core fields (API + adapter) ───────────────────────────────────────
    private int id;
    private String title;

    @SerializedName("calories")
    private String calories;

    @SerializedName("cook_time")
    private String time;

    @SerializedName("image_url")
    private String imageUrl;

    // Category đơn (backward compat — primary category)
    @SerializedName("Category")
    private CategoryInfo category;

    // Mảng nhiều danh mục (M-N) từ API
    @SerializedName("categories")
    private java.util.List<CategoryInfo> categories;

    public static class CategoryInfo {
        @SerializedName("name")
        public String name;
        @SerializedName("id")
        public int id;
    }

    // ── Detail fields ─────────────────────────────────────────────────────
    private String description;
    private String difficulty;
    private int servings;

    @SerializedName("video_url")
    private String videoUrl;

    @SerializedName("video_thumbnail_url")
    private String videoThumbnailUrl;

    // ── Diet / Allergy boolean flags (từ backend) ─────────────────────────
    @SerializedName("isVegetarian")  private boolean isVegetarian;
    @SerializedName("isKeto")        private boolean isKeto;
    @SerializedName("isLowCarb")     private boolean isLowCarb;
    @SerializedName("isEatClean")    private boolean isEatClean;
    @SerializedName("isGlutenFree")  private boolean isGlutenFree;
    @SerializedName("isDairyFree")   private boolean isDairyFree;
    @SerializedName("isSeafoodFree") private boolean isSeafoodFree;
    @SerializedName("isPeanutFree")  private boolean isPeanutFree;

    // ── No-arg constructor for Gson ───────────────────────────────────────
    public Recipe() {}

    /** Constructor dùng trong RecipeAdapter / RecipeListActivity */
    public Recipe(int id, String title, String calories, String time, String imageUrl) {
        this.id       = id;
        this.title    = title;
        this.calories = calories;
        this.time     = time;
        this.imageUrl = imageUrl;
    }

    /** Constructor dùng trong RecipeRepository fallback (từ Room entities) */
    public Recipe(String idStr, String title, String description, String cookTime,
                  String difficulty, int servings, String calories, String imageUrl) {
        try { this.id = Integer.parseInt(idStr); } catch (NumberFormatException ignored) {}
        this.title       = title;
        this.description = description;
        this.time        = cookTime;
        this.difficulty  = difficulty;
        this.servings    = servings;
        this.calories    = calories;
        this.imageUrl    = imageUrl;
    }

    // ── Getters & Setters ─────────────────────────────────────────────────
    public int getId() { return id; }
    public void setId(int id) { this.id = id; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getCalories() { return calories; }
    public void setCalories(String calories) { this.calories = calories; }

    public String getTime() { return time; }
    public void setTime(String time) { this.time = time; }

    public String getImageUrl() { return imageUrl; }
    public void setImageUrl(String imageUrl) { this.imageUrl = imageUrl; }

    // getLikes() / getComments() removed — không dùng trong RecipeAdapter

    public String getCategoryName() {
        // Ưu tiên mảng categories (M-N), fallback về primary Category
        if (categories != null && !categories.isEmpty()) {
            return categories.get(0).name;
        }
        return category != null ? category.name : null;
    }

    /** Trả về tất cả danh mục cách nhau bằng " · " để hiển thị lên card */
    public String getCategoriesString() {
        if (categories != null && !categories.isEmpty()) {
            StringBuilder sb = new StringBuilder();
            for (int i = 0; i < categories.size(); i++) {
                if (i > 0) sb.append(" · ");
                sb.append(categories.get(i).name);
            }
            return sb.toString();
        }
        return getCategoryName();
    }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public String getDifficulty() { return difficulty; }
    public void setDifficulty(String difficulty) { this.difficulty = difficulty; }

    public int getServings() { return servings; }
    public void setServings(int servings) { this.servings = servings; }

    public String getVideoUrl() { return videoUrl; }
    public void setVideoUrl(String videoUrl) { this.videoUrl = videoUrl; }

    public String getVideoThumbnailUrl() { return videoThumbnailUrl; }
    public void setVideoThumbnailUrl(String v) { this.videoThumbnailUrl = v; }

    // Diet flags
    public boolean isVegetarian()  { return isVegetarian; }
    public boolean isKeto()        { return isKeto; }
    public boolean isLowCarb()     { return isLowCarb; }
    public boolean isEatClean()    { return isEatClean; }
    public boolean isGlutenFree()  { return isGlutenFree; }
    public boolean isDairyFree()   { return isDairyFree; }
    public boolean isSeafoodFree() { return isSeafoodFree; }
    public boolean isPeanutFree()  { return isPeanutFree; }
}
