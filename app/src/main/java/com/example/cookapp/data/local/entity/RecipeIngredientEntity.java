package com.example.cookapp.data.local.entity;

import androidx.room.Entity;
import androidx.room.PrimaryKey;

@Entity(tableName = "recipe_ingredients")
public class RecipeIngredientEntity {
    @PrimaryKey(autoGenerate = true)
    public int id;
    
    public int recipe_id;
    public int ingredient_id;
    public float quantity;
    public String unit;
}
