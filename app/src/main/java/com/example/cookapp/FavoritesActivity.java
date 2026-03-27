package com.example.cookapp;

import android.content.Intent;
import android.os.Bundle;
import android.view.View;
import android.widget.ImageView;
import android.widget.TextView;
import androidx.activity.EdgeToEdge;
import androidx.appcompat.app.AlertDialog;
import androidx.appcompat.app.AppCompatActivity;
import androidx.core.view.ViewCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.recyclerview.widget.LinearLayoutManager;
import androidx.recyclerview.widget.RecyclerView;
import com.example.cookapp.data.local.AppDatabase;
import com.example.cookapp.data.local.entity.FavoriteEntity;
import com.example.cookapp.data.local.entity.RecipeEntity;
import com.google.android.material.bottomnavigation.BottomNavigationView;
import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

public class FavoritesActivity extends AppCompatActivity {

    private RecyclerView rvFavorites;
    private TextView tvEmpty;
    private FavoriteAdapter adapter;
    private List<FavoriteRecipe> favoriteRecipes;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        EdgeToEdge.enable(this);
        setContentView(R.layout.activity_favorites);

        ViewCompat.setOnApplyWindowInsetsListener(findViewById(R.id.main), (v, insets) -> {
            androidx.core.graphics.Insets systemBars = insets.getInsets(WindowInsetsCompat.Type.systemBars());
            v.setPadding(systemBars.left, systemBars.top, systemBars.right, 0);
            return insets;
        });

        ImageView ivBack = findViewById(R.id.iv_back);
        if (ivBack != null) {
            ivBack.setOnClickListener(v -> finish());
        }

        rvFavorites = findViewById(R.id.rv_favorites);
        rvFavorites.setLayoutManager(new LinearLayoutManager(this));
        tvEmpty = findViewById(R.id.tv_empty);

        favoriteRecipes = new ArrayList<>();
        adapter = new FavoriteAdapter(favoriteRecipes, new FavoriteAdapter.OnFavoriteClickListener() {
            @Override
            public void onDeleteClick(FavoriteRecipe recipe) {
                showDeleteConfirmDialog(recipe);
            }

            @Override
            public void onItemClick(FavoriteRecipe recipe) {
                Intent intent = new Intent(FavoritesActivity.this, RecipeDetailActivity.class);
                try {
                    intent.putExtra("recipe_id", Integer.parseInt(recipe.getId()));
                } catch (NumberFormatException e) {
                    intent.putExtra("recipe_id", 1);
                }
                startActivity(intent);
            }
        });
        rvFavorites.setAdapter(adapter);
        updateEmptyState();

        // Đọc danh sách yêu thích từ Room Database
        ExecutorService executor = Executors.newSingleThreadExecutor();
        executor.execute(() -> {
            AppDatabase db = AppDatabase.getDatabase(this);
            List<FavoriteEntity> favs = db.favoriteReviewDao().getAllFavorites();
            List<FavoriteRecipe> loaded = new ArrayList<>();
            for (FavoriteEntity fav : favs) {
                RecipeEntity recipe = db.recipeDao().getRecipeById(fav.recipe_id);
                if (recipe != null) {
                    loaded.add(new FavoriteRecipe(
                        String.valueOf(recipe.id),
                        recipe.title,
                        R.drawable.img_category3
                    ));
                }
            }
            runOnUiThread(() -> {
                favoriteRecipes.clear();
                favoriteRecipes.addAll(loaded);
                adapter.notifyDataSetChanged();
                updateEmptyState();
            });
        });

        BottomNavigationView bottomNav = findViewById(R.id.bottom_nav);
        if (bottomNav != null) {
            bottomNav.setSelectedItemId(R.id.nav_fav);
            bottomNav.setOnItemSelectedListener(item -> {
                int id = item.getItemId();
                if (id == R.id.nav_recipe) {
                    startActivity(new Intent(FavoritesActivity.this, MainActivity.class));
                    overridePendingTransition(0, 0);
                    finish();
                    return true;
                } else if (id == R.id.nav_shop) {
                    startActivity(new Intent(FavoritesActivity.this, ShopActivity.class));
                    overridePendingTransition(0, 0);
                    finish();
                    return true;
                } else if (id == R.id.nav_settings) {
                    startActivity(new Intent(FavoritesActivity.this, SettingsActivity.class));
                    overridePendingTransition(0, 0);
                    finish();
                    return true;
                } else if (id == R.id.nav_fav) {
                    return true;
                }
                return false;
            });
        }
    }

    private void showDeleteConfirmDialog(FavoriteRecipe recipe) {
        new AlertDialog.Builder(this)
            .setTitle("Xác nhận xóa công thức")
            .setPositiveButton("Đồng ý", (dialog, which) -> {
                int index = favoriteRecipes.indexOf(recipe);
                if (index != -1) {
                    favoriteRecipes.remove(index);
                    adapter.notifyItemRemoved(index);
                    updateEmptyState();
                }
                // Xóa khỏi Room DB
                try {
                    int recipeId = Integer.parseInt(recipe.getId());
                    ExecutorService ex = Executors.newSingleThreadExecutor();
                    ex.execute(() -> AppDatabase.getDatabase(this)
                        .favoriteReviewDao().removeFavorite(recipeId));
                } catch (NumberFormatException ignored) {}
            })
            .setNegativeButton("Thoát", null)
            .show();
    }

    private void updateEmptyState() {
        if (favoriteRecipes.isEmpty()) {
            if (rvFavorites != null) rvFavorites.setVisibility(View.GONE);
            if (tvEmpty != null) tvEmpty.setVisibility(View.VISIBLE);
        } else {
            if (rvFavorites != null) rvFavorites.setVisibility(View.VISIBLE);
            if (tvEmpty != null) tvEmpty.setVisibility(View.GONE);
        }
    }
}
