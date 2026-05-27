package com.example.cookapp.data.local.entity;

import androidx.room.Entity;
import androidx.room.PrimaryKey;

/**
 * Entity Room anh xa bang recipes trong SQLite local.
 *
 * RecipeRepository dung entity nay khi fallback offline. Sau khi doc tu Room,
 * Repository map RecipeEntity thanh Recipe de Activity/Adapter van dung chung
 * model hien thi nhu khi nhan data tu backend.
 */
@Entity(tableName = "recipes")
public class RecipeEntity {
    @PrimaryKey(autoGenerate = true)
    public int id;

    // Thong tin co ban hien thi tren card cong thuc.
    public String title;
    public String description;
    public String image_url;
    public int cook_time;
    public String difficulty;
    public int servings;
    public int calories;

    // Khoa ngoai den danh muc va diet type chinh.
    public int category_id;
    public int diet_type_id;

    // Thong tin video neu cong thuc co video huong dan.
    public String video_url;
    public String video_thumbnail_url;
    public String video_title;

    // Metadata cho anh local/seed data.
    public String imageSource;
    public boolean imageVerified;
    public String normalizedName;

    // Cac cot bo loc phuc vu tim kiem offline theo che do an.
    public boolean isVegetarian;
    public boolean isKeto;
    public boolean isLowCarb;
    public boolean isEatClean;

    // Cac cot bo loc phuc vu dieu kien kieng/di ung offline.
    public boolean isGlutenFree;
    public boolean isDairyFree;
    public boolean isSeafoodFree;
    public boolean isPeanutFree;
}
