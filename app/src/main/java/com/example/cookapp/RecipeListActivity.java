package com.example.cookapp;

import android.content.Intent;
import android.graphics.Color;
import android.graphics.drawable.ColorDrawable;
import android.os.Bundle;
import android.text.Editable;
import android.widget.TextView;
import android.widget.Toast;
import android.widget.EditText;
import android.widget.ImageView;
import android.widget.CheckBox;
import android.view.View;
import android.view.inputmethod.EditorInfo;
import android.content.Context;
import android.view.inputmethod.InputMethodManager;
import androidx.activity.EdgeToEdge;
import androidx.appcompat.app.AlertDialog;
import androidx.appcompat.app.AppCompatActivity;
import androidx.core.view.ViewCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.recyclerview.widget.LinearLayoutManager;
import androidx.recyclerview.widget.RecyclerView;
import com.example.cookapp.api.Resource;
import com.example.cookapp.repository.RecipeRepository;
import com.google.android.material.bottomnavigation.BottomNavigationView;
import java.util.ArrayList;
import java.util.List;

public class RecipeListActivity extends AppCompatActivity {

    // Danh sách gốc từ API/cache (không bao giờ sửa trực tiếp)
    private final List<Recipe> fullList    = new ArrayList<>();
    // Danh sách đang hiển thị
    private final List<Recipe> displayList = new ArrayList<>();

    private RecipeAdapter adapter;
    private RecipeRepository recipeRepo;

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

        recipeRepo = new RecipeRepository(this);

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

        // Nếu màn hình được mở với category_id từ MainActivity
        int categoryId = getIntent().getIntExtra("category_id", -1);
        String categoryName = getIntent().getStringExtra("category_name");
        if (categoryId != -1 && categoryName != null) {
            TextView tvTitle = findViewById(R.id.tv_title);
            if (tvTitle != null) tvTitle.setText(categoryName);
        }

        loadAllRecipes();
        setupSearch();
        setupFilterButton();
    }

    // ─────────────────────────────────────────────────────────────────────
    // DATA LOADING — API first, Room fallback (via RecipeRepository)
    // ─────────────────────────────────────────────────────────────────────

    private void loadAllRecipes() {
        RecyclerView rv = findViewById(R.id.rv_recipes);
        View pbLoading = rv; // hiển thị shimmer/spinner nếu muốn

        recipeRepo.getAllRecipes(result -> {
            if (result.status == Resource.Status.SUCCESS && result.data != null) {
                List<Recipe> loaded = new ArrayList<>(result.data);
                runOnUiThread(() -> {
                    fullList.clear();
                    fullList.addAll(loaded);
                    displayList.clear();
                    displayList.addAll(loaded);
                    adapter.notifyDataSetChanged();
                });
            } else if (result.status == Resource.Status.ERROR) {
                runOnUiThread(() ->
                    Toast.makeText(this, "Không tải được dữ liệu: " + result.message, Toast.LENGTH_SHORT).show());
            }
        });
    }

    // ─────────────────────────────────────────────────────────────────────
    // SEARCH — in-memory filter trên fullList (hỗ trợ tên, thời gian)
    // ─────────────────────────────────────────────────────────────────────

    private void setupSearch() {
        EditText etSearch = findViewById(R.id.et_search);
        if (etSearch == null) return;

        etSearch.addTextChangedListener(new android.text.TextWatcher() {
            @Override public void beforeTextChanged(CharSequence s, int st, int c, int a) {}
            @Override public void onTextChanged(CharSequence s, int st, int b, int c) {
                filterByText(s.toString().trim());
            }
            @Override public void afterTextChanged(Editable s) {}
        });

        etSearch.setOnEditorActionListener((v, actionId, event) -> {
            if (actionId == EditorInfo.IME_ACTION_SEARCH) {
                InputMethodManager imm = (InputMethodManager) getSystemService(Context.INPUT_METHOD_SERVICE);
                if (imm != null) imm.hideSoftInputFromWindow(etSearch.getWindowToken(), 0);
                filterByText(etSearch.getText().toString().trim());
                return true;
            }
            return false;
        });
    }

    private void filterByText(String query) {
        if (query.isEmpty()) { updateDisplay(fullList); return; }

        // Parse số → lọc theo thời gian nấu
        try {
            int mins = Integer.parseInt(query);
            List<Recipe> result = new ArrayList<>();
            for (Recipe r : fullList) {
                try {
                    String t = r.getTime() != null ? r.getTime().replaceAll("[^0-9]", "") : "0";
                    if (!t.isEmpty() && Integer.parseInt(t) <= mins) result.add(r);
                } catch (Exception ignored) {}
            }
            updateDisplay(result);
            return;
        } catch (NumberFormatException ignored) {}

        // Lọc theo tên có dấu
        List<Recipe> result = new ArrayList<>();
        String lower = query.toLowerCase(java.util.Locale.ROOT);
        for (Recipe r : fullList) {
            if (r.getTitle() != null && StringUtil.containsIgnoreCaseAndAccents(r.getTitle(), query)) {
                result.add(r);
            }
        }
        updateDisplay(result);
    }

    // ─────────────────────────────────────────────────────────────────────
    // FILTER DIALOG — diet checkbox multi-select + ingredient text
    // ─────────────────────────────────────────────────────────────────────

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

            View btnApply = dialogView.findViewById(R.id.btn_apply_filter);
            if (btnApply != null) {
                btnApply.setOnClickListener(x -> {
                    android.widget.EditText etInclude = dialogView.findViewById(R.id.et_include);
                    String includeText = etInclude != null ? etInclude.getText().toString().trim().toLowerCase() : "";

                    boolean isVeg      = isChecked(dialogView, R.id.cb_vegetarian);
                    boolean isKeto     = isChecked(dialogView, R.id.cb_keto);
                    boolean isLowCarb  = isChecked(dialogView, R.id.cb_lowcarb);
                    boolean isEatClean = isChecked(dialogView, R.id.cb_eatclean);
                    boolean noGluten   = isChecked(dialogView, R.id.cb_gluten_free);
                    boolean noDairy    = isChecked(dialogView, R.id.cb_dairy_free);
                    boolean noSeafood  = isChecked(dialogView, R.id.cb_seafood_free);
                    boolean noPeanut   = isChecked(dialogView, R.id.cb_peanut_free);

                    // Filter in-memory trên fullList đã load từ API
                    List<Recipe> filtered = new ArrayList<>();
                    for (Recipe r : fullList) {
                        // Filter theo ingredient text (filter by title for now — API data)
                        if (!includeText.isEmpty()) {
                            String t = r.getTitle() != null ? r.getTitle().toLowerCase() : "";
                            if (!StringUtil.containsIgnoreCaseAndAccents(r.getTitle() != null ? r.getTitle() : "", includeText)) continue;
                        }
                        // Diet filters từ Recipe model (Gson-mapped từ API)
                        if (isVeg      && !r.isVegetarian())  continue;
                        if (isKeto     && !r.isKeto())         continue;
                        if (isLowCarb  && !r.isLowCarb())      continue;
                        if (isEatClean && !r.isEatClean())     continue;
                        if (noGluten   && !r.isGlutenFree())   continue;
                        if (noDairy    && !r.isDairyFree())    continue;
                        if (noSeafood  && !r.isSeafoodFree())  continue;
                        if (noPeanut   && !r.isPeanutFree())   continue;
                        filtered.add(r);
                    }

                    runOnUiThread(() -> {
                        updateDisplay(filtered);
                        Toast.makeText(this, "Tìm thấy " + filtered.size() + " công thức", Toast.LENGTH_SHORT).show();
                        dialog.dismiss();
                    });
                });
            }

            dialog.show();
        });

        // Độ khó (in-memory filter)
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
                            String sel = difficulties[which];
                            List<Recipe> result = new ArrayList<>();
                            for (Recipe r : fullList) {
                                if (sel.equalsIgnoreCase(r.getDifficulty())) result.add(r);
                            }
                            updateDisplay(result);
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
}
