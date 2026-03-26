package com.example.cookapp.data.local;

import android.content.Context;

import androidx.room.Database;
import androidx.room.Room;
import androidx.room.RoomDatabase;

import com.example.cookapp.data.local.dao.CommunityDao;
import com.example.cookapp.data.local.dao.FavoriteReviewDao;
import com.example.cookapp.data.local.dao.NutritionDao;
import com.example.cookapp.data.local.dao.RecipeDao;
import com.example.cookapp.data.local.dao.ShoppingDao;
import com.example.cookapp.data.local.entity.CategoryEntity;
import com.example.cookapp.data.local.entity.DietTypeEntity;
import com.example.cookapp.data.local.entity.FavoriteEntity;
import com.example.cookapp.data.local.entity.IngredientEntity;
import com.example.cookapp.data.local.entity.NutritionFactEntity;
import com.example.cookapp.data.local.entity.PostCommentEntity;
import com.example.cookapp.data.local.entity.PostEntity;
import com.example.cookapp.data.local.entity.RecipeEntity;
import com.example.cookapp.data.local.entity.RecipeIngredientEntity;
import com.example.cookapp.data.local.entity.RecipeStepEntity;
import com.example.cookapp.data.local.entity.ReviewEntity;
import com.example.cookapp.data.local.entity.ShoppingListEntity;
import com.example.cookapp.data.local.entity.ShoppingListItemEntity;

@Database(entities = {
        CategoryEntity.class,
        DietTypeEntity.class,
        FavoriteEntity.class,
        IngredientEntity.class,
        NutritionFactEntity.class,
        PostCommentEntity.class,
        PostEntity.class,
        RecipeEntity.class,
        RecipeIngredientEntity.class,
        RecipeStepEntity.class,
        ReviewEntity.class,
        ShoppingListEntity.class,
        ShoppingListItemEntity.class
}, version = 4, exportSchema = false)
public abstract class AppDatabase extends RoomDatabase {

    private static volatile AppDatabase INSTANCE;

    public abstract RecipeDao recipeDao();
    public abstract ShoppingDao shoppingDao();
    public abstract CommunityDao communityDao();
    public abstract NutritionDao nutritionDao();
    public abstract FavoriteReviewDao favoriteReviewDao();

    public static AppDatabase getDatabase(final Context context) {
        if (INSTANCE == null) {
            synchronized (AppDatabase.class) {
                if (INSTANCE == null) {
                    INSTANCE = Room.databaseBuilder(context.getApplicationContext(),
                            AppDatabase.class, "cookapp_database")
                            .fallbackToDestructiveMigration()
                            .build();
                }
            }
        }
        return INSTANCE;
    }
}
