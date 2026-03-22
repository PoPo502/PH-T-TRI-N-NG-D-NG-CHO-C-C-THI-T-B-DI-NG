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
import com.google.android.material.bottomnavigation.BottomNavigationView;
import java.util.ArrayList;
import java.util.List;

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
            v.setPadding(v.getPaddingLeft(), systemBars.top, v.getPaddingRight(), systemBars.bottom);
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
        favoriteRecipes.add(new FavoriteRecipe("1", "Món ăn 1", R.drawable.img_category4));
        favoriteRecipes.add(new FavoriteRecipe("2", "Món ăn 2", R.drawable.img_category4));
        favoriteRecipes.add(new FavoriteRecipe("3", "Món ăn 3", R.drawable.img_category2));
        favoriteRecipes.add(new FavoriteRecipe("4", "Món ăn 4", R.drawable.img_category3));

        adapter = new FavoriteAdapter(favoriteRecipes, new FavoriteAdapter.OnFavoriteClickListener() {
            @Override
            public void onDeleteClick(FavoriteRecipe recipe) {
                showDeleteConfirmDialog(recipe);
            }

            @Override
            public void onItemClick(FavoriteRecipe recipe) {
                startActivity(new Intent(FavoritesActivity.this, RecipeDetailActivity.class));
            }
        });
        rvFavorites.setAdapter(adapter);
        updateEmptyState();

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
