package com.example.cookapp;

import android.content.Intent;
import android.graphics.Color;
import android.graphics.drawable.ColorDrawable;
import android.os.Bundle;
import android.text.Editable;
import android.text.TextWatcher;
import android.view.View;
import android.widget.EditText;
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
import java.util.Arrays;
import java.util.List;

public class RecipeListActivity extends AppCompatActivity {

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        EdgeToEdge.enable(this);
        setContentView(R.layout.activity_recipe_list);
        
        ViewCompat.setOnApplyWindowInsetsListener(findViewById(R.id.rv_recipes), (v, insets) -> {
            androidx.core.graphics.Insets systemBars = insets.getInsets(WindowInsetsCompat.Type.systemBars());
            v.setPadding(v.getPaddingLeft(), v.getPaddingTop(), v.getPaddingRight(), systemBars.bottom);
            return insets;
        });

        ImageView ivBack = findViewById(R.id.iv_back);
        if (ivBack != null) {
            ivBack.setOnClickListener(v -> finish());
        }

        BottomNavigationView bottomNav = findViewById(R.id.bottom_nav);
        if (bottomNav != null) {
            bottomNav.setSelectedItemId(R.id.nav_recipe);
            bottomNav.setOnItemSelectedListener(item -> {
                int id = item.getItemId();
                if (id == R.id.nav_shop) {
                    startActivity(new Intent(RecipeListActivity.this, ShopActivity.class));
                    return true;
                } else if (id == R.id.nav_fav) {
                    startActivity(new Intent(RecipeListActivity.this, FavoritesActivity.class));
                    return true;
                } else if (id == R.id.nav_settings) {
                    startActivity(new Intent(RecipeListActivity.this, SettingsActivity.class));
                    return true;
                } else if (id == R.id.nav_recipe) {
                    return true;
                }
                return false;
            });
        }

        RecyclerView recyclerView = findViewById(R.id.rv_recipes);
        if (recyclerView != null) {
            recyclerView.setLayoutManager(new LinearLayoutManager(this));
        }

        List<Recipe> recipes = Arrays.asList(
            new Recipe("Thịt kho tàu", "450.9 Calories", "30 phút", R.drawable.img_category3, "200", "20"),
            new Recipe("Nem rán", "450.9 Calories", "25 phút", R.drawable.img_category3, "200", "20"),
            new Recipe("Phở Bò", "380 Calories", "2 giờ", R.drawable.img_category3, "150", "15"),
            new Recipe("Bún Chả", "350 Calories", "45 phút", R.drawable.img_category3, "180", "18")
        );

        RecipeAdapter adapter = new RecipeAdapter(recipes, recipe -> {
            Intent intent = new Intent(RecipeListActivity.this, RecipeDetailActivity.class);
            startActivity(intent);
        });
        
        if (recyclerView != null) {
            recyclerView.setAdapter(adapter);
        }

        EditText etSearch = findViewById(R.id.et_search);
        if (etSearch != null) {
            etSearch.addTextChangedListener(new TextWatcher() {
                @Override
                public void beforeTextChanged(CharSequence s, int start, int count, int after) {}

                @Override
                public void onTextChanged(CharSequence s, int start, int before, int count) {
                    String query = s.toString().toLowerCase();
                    List<Recipe> filtered = new ArrayList<>();
                    if (query.isEmpty()) {
                        filtered.addAll(recipes);
                    } else {
                        for (Recipe r : recipes) {
                            if (r.getTitle().toLowerCase().contains(query)) {
                                filtered.add(r);
                            }
                        }
                    }
                    adapter.updateRecipes(filtered);
                }

                @Override
                public void afterTextChanged(Editable s) {}
            });
        }

        View btnFilter = findViewById(R.id.btn_filter);
        if (btnFilter != null) {
            btnFilter.setOnClickListener(v -> {
                View dialogView = getLayoutInflater().inflate(R.layout.layout_dialog_filter, null);
                AlertDialog dialog = new AlertDialog.Builder(RecipeListActivity.this, android.R.style.Theme_Material_Light_Dialog_Alert)
                    .setView(dialogView)
                    .create();

                View btnClose = dialogView.findViewById(R.id.btn_close);
                if (btnClose != null) btnClose.setOnClickListener(v1 -> dialog.dismiss());
                
                View btnApplyFilter = dialogView.findViewById(R.id.btn_apply_filter);
                if (btnApplyFilter != null) btnApplyFilter.setOnClickListener(v12 -> dialog.dismiss());

                if (dialog.getWindow() != null) {
                    dialog.getWindow().setBackgroundDrawable(new ColorDrawable(Color.TRANSPARENT));
                }
                dialog.show();
            });
        }

        TextView spinnerDifficulty = findViewById(R.id.spinner_difficulty);
        if (spinnerDifficulty != null) {
            spinnerDifficulty.setOnClickListener(v -> {
                String[] difficulties = {"Tất cả", "Dễ", "Trung bình", "Khó"};
                new AlertDialog.Builder(RecipeListActivity.this)
                    .setTitle("Chọn Độ khó")
                    .setItems(difficulties, (dialog, which) -> spinnerDifficulty.setText(difficulties[which] + " ▼"))
                    .show();
            });
        }
    }
}
