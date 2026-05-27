package com.example.cookapp.data.local.dao;

import androidx.room.Dao;
import androidx.room.Insert;
import androidx.room.OnConflictStrategy;
import androidx.room.Query;

import com.example.cookapp.data.local.entity.IngredientEntity;
import com.example.cookapp.data.local.entity.RecipeEntity;
import com.example.cookapp.data.local.entity.RecipeIngredientEntity;
import com.example.cookapp.data.local.entity.RecipeDietTagEntity;
import com.example.cookapp.data.local.entity.RecipeStepEntity;

import java.util.List;

/**
 * DAO cho du lieu cong thuc trong Room database.
 *
 * Module tim kiem dung DAO nay lam du lieu fallback khi backend khong truy cap duoc.
 * Repository goi cac method o day trong background thread de tranh block UI.
 */
@Dao
public interface RecipeDao {

    /** Lay toan bo cong thuc local khi API getAllRecipes() that bai. */
    @Query("SELECT * FROM recipes")
    List<RecipeEntity> getAllRecipes();

    /** Lay danh sach danh muc local de seed/hien thi khi can. */
    @Query("SELECT * FROM categories ORDER BY id ASC")
    List<com.example.cookapp.data.local.entity.CategoryEntity> getAllCategories();

    /** Lay danh sach nguyen lieu local, dung cho chi tiet/smart-fridge/offline. */
    @Query("SELECT * FROM ingredients")
    List<IngredientEntity> getAllIngredients();

    /** Lay mot nguyen lieu theo id. */
    @Query("SELECT * FROM ingredients WHERE id = :ingredientId LIMIT 1")
    IngredientEntity getIngredientById(int ingredientId);

    /**
     * Tim kiem offline theo ten cong thuc hoac ten nguyen lieu.
     * Tu khoa dau vao can co ky tu % de dung voi LIKE cua SQLite.
     */
    @Query("SELECT DISTINCT r.* FROM recipes r " +
           "LEFT JOIN recipe_ingredients ri ON r.id = ri.recipe_id " +
           "LEFT JOIN ingredients i ON ri.ingredient_id = i.id " +
           "WHERE r.title LIKE :q OR i.name LIKE :q " +
           "ORDER BY r.id ASC")
    List<RecipeEntity> searchRecipes(String q);



    /** Lay mot cong thuc local theo id. */
    @Query("SELECT * FROM recipes WHERE id = :id LIMIT 1")
    RecipeEntity getRecipeById(int id);

    /** Lay cac buoc nau cua cong thuc theo dung thu tu step_number. */
    @Query("SELECT * FROM recipe_steps WHERE recipe_id = :recipeId ORDER BY step_number ASC")
    List<RecipeStepEntity> getStepsByRecipeId(int recipeId);

    /** Lay danh sach nguyen lieu cua cong thuc local. */
    @Query("SELECT * FROM recipe_ingredients WHERE recipe_id = :recipeId GROUP BY ingredient_id")
    List<RecipeIngredientEntity> getIngredientsByRecipeId(int recipeId);

    /** Fallback loc cong thuc theo danh muc khi backend khong phan hoi. */
    @Query("SELECT * FROM recipes WHERE category_id = :categoryId")
    List<RecipeEntity> getRecipesByCategory(int categoryId);

    /** Ghi de danh sach cong thuc khi seed/sync du lieu local. */
    @Insert(onConflict = OnConflictStrategy.REPLACE)
    void insertRecipes(List<RecipeEntity> recipes);

    /** Ghi de mot cong thuc local. */
    @Insert(onConflict = OnConflictStrategy.REPLACE)
    void insertRecipe(RecipeEntity recipe);

    @Query("DELETE FROM recipe_steps WHERE recipe_id = :recipeId")
    void deleteStepsByRecipe(int recipeId);

    @Query("DELETE FROM recipe_ingredients WHERE recipe_id = :recipeId")
    void deleteIngredientsByRecipe(int recipeId);

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    void insertStep(RecipeStepEntity step);

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    void insertSteps(List<RecipeStepEntity> steps);

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    void insertCategory(com.example.cookapp.data.local.entity.CategoryEntity category);

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    void insertIngredient(IngredientEntity ingredient);

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    void insertIngredients(List<IngredientEntity> ingredients);

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    void insertRecipeIngredient(RecipeIngredientEntity item);

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    void insertRecipeIngredients(List<RecipeIngredientEntity> items);

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    void insertDietTags(List<RecipeDietTagEntity> tags);

    /** Lay cac diet tag cua cong thuc local de dung lai Recipe.dietTypes khi fallback. */
    @Query("SELECT diet_type_id FROM recipe_diet_tags WHERE recipe_id = :recipeId")
    List<Integer> getDietTagsForRecipe(int recipeId);

    @Query("DELETE FROM ingredients")
    void deleteAllIngredients();



    @Query("DELETE FROM recipes")
    void deleteAllRecipes();

    @Query("DELETE FROM recipe_steps")
    void deleteAllSteps();

    @Query("DELETE FROM recipe_ingredients")
    void deleteAllRecipeIngredients();

    @Query("DELETE FROM recipe_diet_tags")
    void deleteAllRecipeDietTags();

    @Query("SELECT COUNT(*) FROM recipes")
    int countRecipes();
}
