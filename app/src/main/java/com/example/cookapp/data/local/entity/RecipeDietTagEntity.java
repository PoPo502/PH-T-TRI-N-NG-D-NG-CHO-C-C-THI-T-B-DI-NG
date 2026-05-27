package com.example.cookapp.data.local.entity;

import androidx.room.Entity;

@Entity(tableName = "recipe_diet_tags", primaryKeys = {"recipe_id", "diet_type_id"})
public class RecipeDietTagEntity {
    public int recipe_id;
    public int diet_type_id;

    public RecipeDietTagEntity(int recipe_id, int diet_type_id) {
        this.recipe_id = recipe_id;
        this.diet_type_id = diet_type_id;
    }
}
