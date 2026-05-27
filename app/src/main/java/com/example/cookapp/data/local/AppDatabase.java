package com.example.cookapp.data.local;

import android.content.Context;

import androidx.room.Database;
import androidx.room.Room;
import androidx.room.RoomDatabase;

import com.example.cookapp.data.local.dao.CommunityDao;
import com.example.cookapp.data.local.dao.FavoriteReviewDao;
import com.example.cookapp.data.local.dao.NotificationDao;
import com.example.cookapp.data.local.dao.NutritionDao;
import com.example.cookapp.data.local.dao.RecipeDao;
import com.example.cookapp.data.local.dao.ShoppingDao;
import com.example.cookapp.data.local.dao.ShoppingListDao;
import com.example.cookapp.data.local.entity.CategoryEntity;
import com.example.cookapp.data.local.entity.DietTypeEntity;
import com.example.cookapp.data.local.entity.FavoriteEntity;
import com.example.cookapp.data.local.entity.IngredientEntity;
import com.example.cookapp.data.local.entity.NotificationEntity;
import com.example.cookapp.data.local.entity.NutritionFactEntity;
import com.example.cookapp.data.local.entity.PostCommentEntity;
import com.example.cookapp.data.local.entity.PostEntity;
import com.example.cookapp.data.local.entity.PostLikeEntity;
import com.example.cookapp.data.local.entity.RecipeDietTagEntity;
import com.example.cookapp.data.local.entity.RecipeEntity;
import com.example.cookapp.data.local.entity.RecipeIngredientEntity;
import com.example.cookapp.data.local.entity.RecipeStepEntity;
import com.example.cookapp.data.local.entity.ReviewEntity;
import com.example.cookapp.data.local.entity.UserEntity;
import com.example.cookapp.data.local.entity.ShoppingListEntity;
import com.example.cookapp.data.local.entity.ShoppingListItemEntity;

/**
 * Room database local cua ung dung.
 *
 * Chuc nang tim kiem dung RecipeDao de doc du lieu offline khi API loi hoac mat mang.
 * Day la lop trung tam cua Room:
 * - Khai bao danh sach Entity tuong ung cac bang SQLite local.
 * - Cung cap cac DAO de Repository truy van du lieu.
 * - Tao database singleton de toan app dung chung mot ket noi local.
 */
@Database(
        entities = {
                UserEntity.class,
                CategoryEntity.class,
                DietTypeEntity.class,
                IngredientEntity.class,
                RecipeEntity.class,
                RecipeStepEntity.class,
                RecipeIngredientEntity.class,
                RecipeDietTagEntity.class,
                ReviewEntity.class,
                PostEntity.class,
                PostLikeEntity.class,
                PostCommentEntity.class,
                FavoriteEntity.class,
                ShoppingListEntity.class,
                ShoppingListItemEntity.class,
                NutritionFactEntity.class,
                NotificationEntity.class      // Phase 2: per-user notifications
        },
        version = 36,   // Trigger destructive wipe for database seed update
        exportSchema = false
)
public abstract class AppDatabase extends RoomDatabase {

    // INSTANCE dung volatile de cac thread luon nhin thay database instance moi nhat.
    private static volatile AppDatabase INSTANCE;

    // DAO phuc vu module cong thuc: lay danh sach, tim kiem offline, lay theo danh muc.
    public abstract RecipeDao recipeDao();

    // Cac DAO khac cua ung dung, khai bao o day de Room sinh implementation.
    public abstract ShoppingDao shoppingDao();
    public abstract CommunityDao communityDao();
    public abstract NutritionDao nutritionDao();
    public abstract FavoriteReviewDao favoriteReviewDao();
    public abstract ShoppingListDao shoppingListDao();
    public abstract NotificationDao notificationDao();
    public abstract com.example.cookapp.data.local.dao.UserDao userDao();

    /**
     * Tra ve database singleton.
     *
     * Luong xu ly:
     * 1. Neu INSTANCE da co thi tra ve ngay.
     * 2. Neu chua co, synchronized de tranh tao hai database khi nhieu thread goi cung luc.
     * 3. Room.databaseBuilder tao file SQLite ten cookapp_database trong bo nho app.
     * 4. addCallback(onCreate) seed du lieu mau khi database duoc tao lan dau.
     *
     * Repository goi ham nay de lay localDb va fallback khi API loi/mat mang.
     */
    public static AppDatabase getDatabase(final Context context) {
        if (INSTANCE == null) {
            synchronized (AppDatabase.class) {
                if (INSTANCE == null) {
                    INSTANCE = Room.databaseBuilder(context.getApplicationContext(),
                            AppDatabase.class, "cookapp_database")
                            // Khi version database thay doi, xoa va tao lai bang.
                            // Phu hop voi do an vi du lieu co the seed lai tu DatabaseInitializer.
                            .fallbackToDestructiveMigration()
                            .addCallback(new RoomDatabase.Callback() {
                                @Override
                                public void onCreate(@androidx.annotation.NonNull androidx.sqlite.db.SupportSQLiteDatabase db) {
                                    super.onCreate(db);
                                    // Seed du lieu mau tren background thread de khong block UI thread.
                                    new Thread(() ->
                                        DatabaseInitializer.populateSync(getDatabase(context))
                                    ).start();
                                }
                            })
                            .build();
                }
            }
        }
        return INSTANCE;
    }
}
