package com.example.cookapp.repository;

import android.content.Context;
import android.util.Log;

import com.example.cookapp.Recipe;
import com.example.cookapp.api.ApiService;
import com.example.cookapp.api.Resource;
import com.example.cookapp.api.RetrofitClient;
import com.example.cookapp.data.local.AppDatabase;

import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.Executors;

import retrofit2.Call;
import retrofit2.Callback;
import retrofit2.Response;

/**
 * Repository trung gian cho module cong thuc.
 *
 * Activity khong goi Retrofit truc tiep. Moi yeu cau lay danh sach, tim kiem,
 * loc hoac lay chi tiet cong thuc deu di qua lop nay. Repository uu tien lay
 * du lieu online tu backend; neu API loi hoac mat mang, lop nay fallback ve
 * Room database local de man hinh van co du lieu co ban.
 */
public class RecipeRepository {

    private final ApiService apiService;
    private final AppDatabase localDb;

    /**
     * Tao service goi API va ket noi Room database local cho du lieu offline.
     */
    public RecipeRepository(Context context) {
        apiService = RetrofitClient.getClient(context).create(ApiService.class);
        localDb = AppDatabase.getDatabase(context);
    }

    /** Callback tra danh sach Recipe kem trang thai loading/success/error cho Activity. */
    public interface RecipeListCallback {
        void onResult(Resource<List<Recipe>> result);
    }

    /** Callback tra mot Recipe chi tiet kem trang thai request. */
    public interface RecipeDetailCallback {
        void onResult(Resource<Recipe> result);
    }

    /**
     * Lay toan bo cong thuc tu backend.
     *
     * Luong xu ly:
     * 1. Bao cho UI trang thai loading.
     * 2. Goi GET /api/recipes qua ApiService.
     * 3. Neu thanh cong thi tra Resource.success().
     * 4. Neu loi thi goi fallbackToLocal() de lay du lieu Room.
     */
    public void getAllRecipes(RecipeListCallback callback) {
        callback.onResult(Resource.loading(null));

        apiService.getAllRecipes().enqueue(new Callback<List<Recipe>>() {
            @Override
            public void onResponse(Call<List<Recipe>> call, Response<List<Recipe>> response) {
                if (response.isSuccessful() && response.body() != null) {
                    List<Recipe> remoteRecipes = response.body();
                    // Sync to Local Room DB
                    Executors.newSingleThreadExecutor().execute(() -> {
                        // In a fully developed sync we'd map DTO to Entity and insert
                        // Since Recipe DTO matches fields, we might just update DB.
                        // (Phase 3: Keep it simple, just return remote).
                    });
                    callback.onResult(Resource.success(remoteRecipes));
                } else {
                    fallbackToLocal(callback, null);
                }
            }

            @Override
            public void onFailure(Call<List<Recipe>> call, Throwable t) {
                Log.e("API_ERR", "Fetch recipes failed. Fallback to Local", t);
                fallbackToLocal(callback, t);
            }
        });
    }

    /**
     * Fallback lay toan bo cong thuc tu Room khi API getAllRecipes() that bai.
     */
    private void fallbackToLocal(RecipeListCallback callback, Throwable t) {
        Executors.newSingleThreadExecutor().execute(() -> {
            List<com.example.cookapp.data.local.entity.RecipeEntity> entities = localDb.recipeDao().getAllRecipes();
            List<Recipe> mappedList = new ArrayList<>();
            for (com.example.cookapp.data.local.entity.RecipeEntity e : entities) {
                Recipe r = new Recipe(
                        String.valueOf(e.id),
                        e.title,
                        e.description,
                        String.valueOf(e.cook_time),
                        e.difficulty,
                        e.servings,
                        String.valueOf(e.calories),
                        e.image_url);
                r.setVideoUrl(e.video_url);
                r.setVideoThumbnailUrl(e.video_thumbnail_url);

                // Dung cac cot boolean local de dung lai danh sach diet tag cho Recipe.
                List<Recipe.DietTypeInfo> offlineDiets = new ArrayList<>();
                if (e.isVegetarian) offlineDiets.add(new Recipe.DietTypeInfo(com.example.cookapp.utils.DietTagConstants.VEGETARIAN, "Veg"));
                if (e.isKeto) offlineDiets.add(new Recipe.DietTypeInfo(com.example.cookapp.utils.DietTagConstants.KETO, "Keto"));
                if (e.isLowCarb) offlineDiets.add(new Recipe.DietTypeInfo(com.example.cookapp.utils.DietTagConstants.LOW_CARB, "LowCarb"));
                if (e.isEatClean) offlineDiets.add(new Recipe.DietTypeInfo(com.example.cookapp.utils.DietTagConstants.EAT_CLEAN, "EatClean"));
                if (e.isGlutenFree) offlineDiets.add(new Recipe.DietTypeInfo(com.example.cookapp.utils.DietTagConstants.GLUTEN_FREE, "GF"));
                if (e.isDairyFree) offlineDiets.add(new Recipe.DietTypeInfo(com.example.cookapp.utils.DietTagConstants.DAIRY_FREE, "DF"));
                if (e.isSeafoodFree) offlineDiets.add(new Recipe.DietTypeInfo(com.example.cookapp.utils.DietTagConstants.SEAFOOD_FREE, "SF"));
                if (e.isPeanutFree) offlineDiets.add(new Recipe.DietTypeInfo(com.example.cookapp.utils.DietTagConstants.PEANUT_FREE, "PF"));
                r.setDietTypes(offlineDiets);

                mappedList.add(r);
            }
            if (!mappedList.isEmpty()) {
                callback.onResult(Resource.success(mappedList));
            } else {
                callback.onResult(Resource.error("Lỗi: " + (t != null ? t.getMessage() : "Offline"), null));
            }
        });
    }

    /**
     * Lay cong thuc theo danh muc.
     * Neu backend loi, fallbackToLocalByCategory() se truy van Room bang category_id.
     */
    public void getRecipesByCategory(int categoryId, RecipeListCallback callback) {
        callback.onResult(Resource.loading(null));

        apiService.getRecipesByCategory(categoryId).enqueue(new Callback<List<Recipe>>() {
            @Override
            public void onResponse(Call<List<Recipe>> call, Response<List<Recipe>> response) {
                if (response.isSuccessful() && response.body() != null) {
                    callback.onResult(Resource.success(response.body()));
                } else {
                    fallbackToLocalByCategory(categoryId, callback, null);
                }
            }

            @Override
            public void onFailure(Call<List<Recipe>> call, Throwable t) {
                fallbackToLocalByCategory(categoryId, callback, t);
            }
        });
    }

    /**
     * Fallback theo danh muc tren Room database.
     */
    private void fallbackToLocalByCategory(int categoryId, RecipeListCallback callback, Throwable t) {
        Executors.newSingleThreadExecutor().execute(() -> {
            List<com.example.cookapp.data.local.entity.RecipeEntity> entities = localDb.recipeDao().getRecipesByCategory(categoryId);
            List<Recipe> mappedList = new ArrayList<>();
            for (com.example.cookapp.data.local.entity.RecipeEntity e : entities) {
                Recipe r = new Recipe(
                        String.valueOf(e.id),
                        e.title,
                        e.description,
                        String.valueOf(e.cook_time),
                        e.difficulty,
                        e.servings,
                        String.valueOf(e.calories),
                        e.image_url);
                r.setVideoUrl(e.video_url);
                r.setVideoThumbnailUrl(e.video_thumbnail_url);

                // Dung cac cot boolean local de dung lai danh sach diet tag cho Recipe.
                List<Recipe.DietTypeInfo> offlineDiets = new ArrayList<>();
                if (e.isVegetarian) offlineDiets.add(new Recipe.DietTypeInfo(com.example.cookapp.utils.DietTagConstants.VEGETARIAN, "Veg"));
                if (e.isKeto) offlineDiets.add(new Recipe.DietTypeInfo(com.example.cookapp.utils.DietTagConstants.KETO, "Keto"));
                if (e.isLowCarb) offlineDiets.add(new Recipe.DietTypeInfo(com.example.cookapp.utils.DietTagConstants.LOW_CARB, "LowCarb"));
                if (e.isEatClean) offlineDiets.add(new Recipe.DietTypeInfo(com.example.cookapp.utils.DietTagConstants.EAT_CLEAN, "EatClean"));
                if (e.isGlutenFree) offlineDiets.add(new Recipe.DietTypeInfo(com.example.cookapp.utils.DietTagConstants.GLUTEN_FREE, "GF"));
                if (e.isDairyFree) offlineDiets.add(new Recipe.DietTypeInfo(com.example.cookapp.utils.DietTagConstants.DAIRY_FREE, "DF"));
                if (e.isSeafoodFree) offlineDiets.add(new Recipe.DietTypeInfo(com.example.cookapp.utils.DietTagConstants.SEAFOOD_FREE, "SF"));
                if (e.isPeanutFree) offlineDiets.add(new Recipe.DietTypeInfo(com.example.cookapp.utils.DietTagConstants.PEANUT_FREE, "PF"));
                r.setDietTypes(offlineDiets);

                mappedList.add(r);
            }
            if (!mappedList.isEmpty()) {
                callback.onResult(Resource.success(mappedList));
            } else {
                callback.onResult(Resource.error("Lỗi: " + (t != null ? t.getMessage() : "Offline"), null));
            }
        });
    }

    /**
     * Tim kiem cong thuc tren server theo tu khoa va bo loc.
     *
     * Ham nay la diem noi chinh giua RecipeListActivity va backend:
     * - query -> tham so search.
     * - categoryId -> tham so category.
     * - difficulty -> tham so difficulty.
     * - dietOr -> tham so diet_or, loc OR cho nhom che do an.
     * - dietAnd -> tham so diet_and, loc AND cho nhom kieng/di ung.
     * - page/limit -> phan trang de RecyclerView tai them khi cuon.
     */
    public void searchRecipesFromServer(String query, Integer categoryId, String difficulty, String dietOr, String dietAnd, int page, int limit, RecipeListCallback callback) {
        callback.onResult(Resource.loading(null));
        apiService.getRecipesByQuery(query, categoryId, dietOr, dietAnd, difficulty, page, limit).enqueue(new Callback<List<Recipe>>() {
            @Override
            public void onResponse(Call<List<Recipe>> call, Response<List<Recipe>> response) {
                if (response.isSuccessful() && response.body() != null) {
                    callback.onResult(Resource.success(response.body()));
                } else {
                    // Neu server tra loi khong hop le, dung Room local lam du lieu du phong.
                    fallbackToLocalSearch(query, categoryId, difficulty, callback, null);
                }
            }

            @Override
            public void onFailure(Call<List<Recipe>> call, Throwable t) {
                fallbackToLocalSearch(query, categoryId, difficulty, callback, t);
            }
        });
    }

    /**
     * Tim kiem tren Room database khi server khong phan hoi.
     *
     * RecipeDao.searchRecipes(q) tim theo ten cong thuc hoac ten nguyen lieu trong local DB.
     * Sau do Repository loc them category va difficulty de ket qua gan voi dieu kien UI nhat co the.
     */
    private void fallbackToLocalSearch(String query, Integer categoryId, String difficulty, RecipeListCallback callback, Throwable t) {
        Executors.newSingleThreadExecutor().execute(() -> {
            // Local offline search dung tu khoa hien tai nhu fallback gan dung nhat.
            String q = "%" + (query == null ? "" : query) + "%";
            List<com.example.cookapp.data.local.entity.RecipeEntity> entities = localDb.recipeDao().searchRecipes(q);
            List<Recipe> mappedList = new ArrayList<>();
            for (com.example.cookapp.data.local.entity.RecipeEntity e : entities) {
                if (categoryId != null && e.category_id != categoryId) continue;
                if (difficulty != null && !difficulty.equals("Tất cả") && !difficulty.equalsIgnoreCase(e.difficulty)) continue;

                Recipe r = new Recipe(
                        String.valueOf(e.id),
                        e.title,
                        e.description,
                        String.valueOf(e.cook_time),
                        e.difficulty,
                        e.servings,
                        String.valueOf(e.calories),
                        e.image_url);
                r.setVideoUrl(e.video_url);
                r.setVideoThumbnailUrl(e.video_thumbnail_url);

                List<Recipe.DietTypeInfo> offlineDiets = new ArrayList<>();
                if (e.isVegetarian) offlineDiets.add(new Recipe.DietTypeInfo(com.example.cookapp.utils.DietTagConstants.VEGETARIAN, "Veg"));
                if (e.isKeto) offlineDiets.add(new Recipe.DietTypeInfo(com.example.cookapp.utils.DietTagConstants.KETO, "Keto"));
                if (e.isLowCarb) offlineDiets.add(new Recipe.DietTypeInfo(com.example.cookapp.utils.DietTagConstants.LOW_CARB, "LowCarb"));
                if (e.isEatClean) offlineDiets.add(new Recipe.DietTypeInfo(com.example.cookapp.utils.DietTagConstants.EAT_CLEAN, "EatClean"));
                if (e.isGlutenFree) offlineDiets.add(new Recipe.DietTypeInfo(com.example.cookapp.utils.DietTagConstants.GLUTEN_FREE, "GF"));
                if (e.isDairyFree) offlineDiets.add(new Recipe.DietTypeInfo(com.example.cookapp.utils.DietTagConstants.DAIRY_FREE, "DF"));
                if (e.isSeafoodFree) offlineDiets.add(new Recipe.DietTypeInfo(com.example.cookapp.utils.DietTagConstants.SEAFOOD_FREE, "SF"));
                if (e.isPeanutFree) offlineDiets.add(new Recipe.DietTypeInfo(com.example.cookapp.utils.DietTagConstants.PEANUT_FREE, "PF"));
                r.setDietTypes(offlineDiets);

                mappedList.add(r);
            }
            if (!mappedList.isEmpty()) {
                callback.onResult(Resource.success(mappedList));
            } else {
                callback.onResult(Resource.error("Lỗi: " + (t != null ? t.getMessage() : "Offline"), null));
            }
        });
    }

    /**
     * Lay chi tiet mot cong thuc theo id.
     * Man hinh detail dung ham nay sau khi nguoi dung bam vao item trong RecyclerView.
     */
    public void getRecipeDetail(int id, RecipeDetailCallback callback) {
        callback.onResult(Resource.loading(null));
        apiService.getRecipeDetail(id).enqueue(new Callback<Recipe>() {
            @Override
            public void onResponse(Call<Recipe> call, Response<Recipe> response) {
                if (response.isSuccessful() && response.body() != null) {
                    callback.onResult(Resource.success(response.body()));
                } else {
                    callback.onResult(Resource.error("Lỗi lấy chi tiết công thức", null));
                }
            }

            @Override
            public void onFailure(Call<Recipe> call, Throwable t) {
                callback.onResult(Resource.error("Lỗi mạng: " + t.getMessage(), null));
            }
        });
    }
}
