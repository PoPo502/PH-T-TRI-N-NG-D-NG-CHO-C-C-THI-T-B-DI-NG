package com.example.cookapp;

import android.content.Intent;
import android.graphics.Color;
import android.graphics.drawable.ColorDrawable;
import android.os.Bundle;
import android.text.Editable;
import android.text.TextWatcher;
import android.view.View;
import android.widget.CheckBox;
import android.widget.EditText;
import android.widget.ImageView;
import android.widget.TextView;
import android.widget.Toast;
import androidx.activity.EdgeToEdge;
import androidx.appcompat.app.AlertDialog;
import androidx.appcompat.app.AppCompatActivity;
import androidx.core.view.ViewCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.recyclerview.widget.LinearLayoutManager;
import androidx.recyclerview.widget.RecyclerView;
import com.example.cookapp.data.local.AppDatabase;
import com.example.cookapp.data.local.DatabaseInitializer;
import com.example.cookapp.data.local.entity.RecipeEntity;
import com.google.android.material.bottomnavigation.BottomNavigationView;
import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

public class RecipeListActivity extends AppCompatActivity {

    // Full list loaded from DB (never modified)
    private final List<Recipe> fullList = new ArrayList<>();
    // Currently displayed list
    private final List<Recipe> displayList = new ArrayList<>();
    private RecipeAdapter adapter;
    private AppDatabase db;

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
        if (ivBack != null) ivBack.setOnClickListener(v -> finish());

        BottomNavigationView bottomNav = findViewById(R.id.bottom_nav);
        if (bottomNav != null) {
            bottomNav.setSelectedItemId(R.id.nav_recipe);
            bottomNav.setOnItemSelectedListener(item -> {
                int id = item.getItemId();
                if (id == R.id.nav_shop) {
                    startActivity(new Intent(this, ShopActivity.class)); return true;
                } else if (id == R.id.nav_fav) {
                    startActivity(new Intent(this, FavoritesActivity.class)); return true;
                } else if (id == R.id.nav_settings) {
                    startActivity(new Intent(this, SettingsActivity.class)); return true;
                } else if (id == R.id.nav_recipe) { return true; }
                return false;
            });
        }

        RecyclerView recyclerView = findViewById(R.id.rv_recipes);
        if (recyclerView != null) recyclerView.setLayoutManager(new LinearLayoutManager(this));

        adapter = new RecipeAdapter(displayList, recipe -> {
            Intent intent = new Intent(this, RecipeDetailActivity.class);
            intent.putExtra("recipe_id", recipe.getId());
            startActivity(intent);
        });
        if (recyclerView != null) recyclerView.setAdapter(adapter);

        db = AppDatabase.getDatabase(this);
        loadAllRecipes();
        setupSearch();
        setupFilterButton();
    }

    private void loadAllRecipes() {
        ExecutorService executor = Executors.newSingleThreadExecutor();
        executor.execute(() -> {
            List<RecipeEntity> entities = db.recipeDao().getAllRecipes();
            List<Recipe> loaded = entitiesToRecipes(entities);
            runOnUiThread(() -> {
                fullList.clear();
                fullList.addAll(loaded);
                displayList.clear();
                displayList.addAll(loaded);
                adapter.notifyDataSetChanged();
            });
        });
    }

    private void setupSearch() {
        EditText etSearch = findViewById(R.id.et_search);
        if (etSearch == null) return;

        etSearch.addTextChangedListener(new TextWatcher() {
            @Override public void beforeTextChanged(CharSequence s, int start, int count, int after) {}
            @Override public void afterTextChanged(Editable s) {}

            @Override
            public void onTextChanged(CharSequence s, int start, int before, int count) {
                String query = s.toString().trim();
                if (query.isEmpty()) {
                    updateDisplay(fullList);
                    return;
                }

                // Tìm theo số → filter bởi thời gian nấu
                try {
                    int mins = Integer.parseInt(query);
                    ExecutorService ex = Executors.newSingleThreadExecutor();
                    ex.execute(() -> {
                        List<RecipeEntity> result = db.recipeDao().getRecipesByMaxTime(mins);
                        runOnUiThread(() -> updateDisplay(entitiesToRecipes(result)));
                    });
                    return;
                } catch (NumberFormatException ignored) {}

                // Tìm theo tên + nguyên liệu
                String likeQuery = "%" + query + "%";
                ExecutorService ex = Executors.newSingleThreadExecutor();
                ex.execute(() -> {
                    List<RecipeEntity> result = db.recipeDao().searchRecipes(likeQuery);
                    runOnUiThread(() -> updateDisplay(entitiesToRecipes(result)));
                });
            }
        });
    }

    private void setupFilterButton() {
        View btnFilter = findViewById(R.id.btn_filter);
        if (btnFilter == null) return;

        btnFilter.setOnClickListener(v -> {
            View dialogView = getLayoutInflater().inflate(R.layout.layout_dialog_filter, null);
            AlertDialog dialog = new AlertDialog.Builder(this, android.R.style.Theme_Material_Light_Dialog_Alert)
                .setView(dialogView).create();
            if (dialog.getWindow() != null)
                dialog.getWindow().setBackgroundDrawable(new ColorDrawable(Color.TRANSPARENT));

            View btnClose = dialogView.findViewById(R.id.btn_close);
            if (btnClose != null) btnClose.setOnClickListener(x -> dialog.dismiss());

            // Populate diet spinner
            android.widget.Spinner spinnerDiet = dialogView.findViewById(R.id.spinner_diet);
            String[] dietLabels = {"Tất cả", "Ăn chay (chay)", "Không gluten", "Thuần chay (vegan)", "Không hạn chế"};
            android.widget.ArrayAdapter<String> dietAdapter = new android.widget.ArrayAdapter<>(
                this, android.R.layout.simple_spinner_dropdown_item, dietLabels);
            if (spinnerDiet != null) spinnerDiet.setAdapter(dietAdapter);

            View btnApply = dialogView.findViewById(R.id.btn_apply_filter);
            if (btnApply != null) {
                btnApply.setOnClickListener(x -> {
                    android.widget.EditText etInclude = dialogView.findViewById(R.id.et_include);
                    String includeText = (etInclude != null) ? etInclude.getText().toString().trim() : "";

                    int dietPos = (spinnerDiet != null) ? spinnerDiet.getSelectedItemPosition() : 0;
                    // dietPos 0 = all, 1-4 = diet_type_id 1-4
                    int dietTypeId = dietPos; // 0 means all

                    ExecutorService ex = Executors.newSingleThreadExecutor();
                    ex.execute(() -> {
                        java.util.LinkedHashMap<Integer, RecipeEntity> resultMap = new java.util.LinkedHashMap<>();

                        // Filter by ingredient/title text
                        if (!includeText.isEmpty()) {
                            String likeQuery = "%" + includeText + "%";
                            List<RecipeEntity> byText = db.recipeDao().searchRecipes(likeQuery);
                            for (RecipeEntity r : byText) resultMap.put(r.id, r);
                        } else {
                            List<RecipeEntity> all = db.recipeDao().getAllRecipes();
                            for (RecipeEntity r : all) resultMap.put(r.id, r);
                        }

                        // Apply diet filter (keep only those matching diet)
                        if (dietTypeId > 0) {
                            resultMap.entrySet().removeIf(e -> e.getValue().diet_type_id != dietTypeId);
                        }

                        List<RecipeEntity> filtered = new ArrayList<>(resultMap.values());
                        List<Recipe> result = entitiesToRecipes(filtered);
                        runOnUiThread(() -> {
                            updateDisplay(result);
                            Toast.makeText(this, "Tìm thấy " + result.size() + " công thức", Toast.LENGTH_SHORT).show();
                            dialog.dismiss();
                        });
                    });
                });
            }

            dialog.show();
        });

        // Spinner độ khó (outside dialog — on RecipeList screen)
        TextView spinnerDifficulty = findViewById(R.id.spinner_difficulty);
        if (spinnerDifficulty != null) {
            spinnerDifficulty.setOnClickListener(v -> {
                String[] difficulties = {"Tất cả", "Dễ", "Trung bình", "Khó"};
                new AlertDialog.Builder(this)
                    .setTitle("Chọn Độ khó")
                    .setItems(difficulties, (d, which) -> {
                        spinnerDifficulty.setText(difficulties[which] + " ▼");
                        if (which == 0) {
                            updateDisplay(fullList);
                        } else {
                            ExecutorService ex = Executors.newSingleThreadExecutor();
                            ex.execute(() -> {
                                List<RecipeEntity> result = db.recipeDao().getRecipesByDifficulty(difficulties[which]);
                                runOnUiThread(() -> updateDisplay(entitiesToRecipes(result)));
                            });
                        }
                    })
                    .show();
            });
        }
    }

    private void updateDisplay(List<Recipe> list) {
        displayList.clear();
        displayList.addAll(list);
        adapter.notifyDataSetChanged();
    }

    private boolean isChecked(View parent, int id) {
        View v = parent.findViewById(id);
        return v instanceof CheckBox && ((CheckBox) v).isChecked();
    }

    private List<Recipe> entitiesToRecipes(List<RecipeEntity> entities) {
        List<Recipe> list = new ArrayList<>();
        if (entities == null) return list;
        com.example.cookapp.data.local.AppDatabase db = com.example.cookapp.data.local.AppDatabase.getDatabase(this);
        for (RecipeEntity e : entities) {
            float avg = db.favoriteReviewDao().getAverageRating(e.id);
            int count = db.favoriteReviewDao().getReviewCount(e.id);
            
            String ratingStr = (avg > 0) ? String.format(java.util.Locale.US, "%.1f", avg) : "0.0";
            String revCount = String.valueOf(count);

            list.add(new Recipe(
                e.id, e.title,
                e.calories + " Calories",
                e.cook_time + " phút",
                R.drawable.img_category3,
                ratingStr,
                revCount
            ));
        }
        return list;
    }
}
