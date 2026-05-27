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
import android.os.Handler;

/**
 * Man hinh danh sach cong thuc va la trung tam cua chuc nang ca nhan.
 *
 * Lop nay phu trach 4 viec chinh:
 * 1. Nhan tu khoa tim kiem va cac bo loc tu giao dien.
 * 2. Gom dieu kien thanh query parameter de gui len GET /api/recipes.
 * 3. Cap nhat RecyclerView bang du lieu tra ve tu Repository.
 * 4. Quan ly debounce 400ms va phan trang khi nguoi dung cuon danh sach.
 */
public class RecipeListActivity extends AppCompatActivity {

    private final List<Recipe> displayList = new ArrayList<>();
    private RecipeAdapter adapter;
    private RecipeRepository recipeRepo;

    // Tu khoa va bo loc hien tai. Cac gia tri nay duoc dua vao callSearchApi()
    // roi truyen tiep sang RecipeRepository.searchRecipesFromServer().
    private String currentSearchText = "";
    private String currentDifficulty = "Tất cả";
    private boolean isVeg, isKeto, isLowCarb, isEatClean, isGlutenFree, isDairyFree, isSeafoodFree, isPeanutFree;

    // Trang thai phan trang va debounce:
    // - currentPage: trang dang can tai.
    // - isLastPage: da het du lieu nen khong goi tiep.
    // - isLoading: chan request trung khi API dang tra ve.
    private int currentPage = 1;
    private boolean isLastPage = false;
    private boolean isLoading = false;
    private Handler searchHandler = new Handler();
    private Runnable searchRunnable;

    /**
     * Khoi tao man hinh:
     * - Gan layout va xu ly inset.
     * - Tao Repository de lay du lieu.
     * - Cau hinh BottomNavigation, RecyclerView, Search va Filter.
     * - Lan dau vao man hinh se goi triggerSearchDelayed() de tai trang 1.
     */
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

        // Bottom navigation giup nguoi dung chuyen nhanh giua cac module chinh.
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

        // RecyclerView hien thi danh sach cong thuc. Khi cuon den item cuoi,
        // Activity goi callSearchApi() de tai trang tiep theo.
        RecyclerView recyclerView = findViewById(R.id.rv_recipes);
        if (recyclerView != null) {
            recyclerView.setLayoutManager(new LinearLayoutManager(this));
            adapter = new RecipeAdapter(displayList, recipe -> {
                Intent intent = new Intent(this, RecipeDetailActivity.class);
                intent.putExtra("recipe_id", recipe.getId());
                startActivity(intent);
            });
            recyclerView.setAdapter(adapter);

            recyclerView.addOnScrollListener(new RecyclerView.OnScrollListener() {
                @Override
                public void onScrolled(RecyclerView recyclerView, int dx, int dy) {
                    super.onScrolled(recyclerView, dx, dy);
                    LinearLayoutManager layoutManager = (LinearLayoutManager) recyclerView.getLayoutManager();
                    if (!isLoading && !isLastPage && layoutManager != null) {
                        if (layoutManager.findLastCompletelyVisibleItemPosition() == displayList.size() - 1) {
                            callSearchApi();
                        }
                    }
                }
            });
        }

        // Neu man hinh duoc mo tu mot danh muc, category_id se tro thanh bo loc an.
        int categoryId = getIntent().getIntExtra("category_id", -1);
        String categoryName = getIntent().getStringExtra("category_name");
        if (categoryId != -1 && categoryName != null) {
            TextView tvTitle = findViewById(R.id.tv_title);
            if (tvTitle != null) tvTitle.setText(categoryName);
        }

        setupSearch();
        setupFilterButton();

        if (savedInstanceState == null) {
            triggerSearchDelayed();
        }
    }

    @Override
    protected void onSaveInstanceState(Bundle outState) {
        super.onSaveInstanceState(outState);
        // Luu lai bo loc hien tai de khong mat trang thai khi Activity bi recreate.
        outState.putString("search", currentSearchText);
        outState.putString("difficulty", currentDifficulty);
        outState.putBoolean("isVeg", isVeg);
        outState.putBoolean("isKeto", isKeto);
        outState.putBoolean("isLowCarb", isLowCarb);
        outState.putBoolean("isEatClean", isEatClean);
        outState.putBoolean("isGlutenFree", isGlutenFree);
        outState.putBoolean("isDairyFree", isDairyFree);
        outState.putBoolean("isSeafoodFree", isSeafoodFree);
        outState.putBoolean("isPeanutFree", isPeanutFree);
    }

    @Override
    protected void onRestoreInstanceState(Bundle savedInstanceState) {
        super.onRestoreInstanceState(savedInstanceState);
        if (savedInstanceState != null) {
            // Khoi phuc bo loc cu roi goi lai tim kiem theo dung dieu kien truoc do.
            currentSearchText = savedInstanceState.getString("search", "");
            currentDifficulty = savedInstanceState.getString("difficulty", "Tất cả");
            isVeg = savedInstanceState.getBoolean("isVeg");
            isKeto = savedInstanceState.getBoolean("isKeto");
            isLowCarb = savedInstanceState.getBoolean("isLowCarb");
            isEatClean = savedInstanceState.getBoolean("isEatClean");
            isGlutenFree = savedInstanceState.getBoolean("isGlutenFree");
            isDairyFree = savedInstanceState.getBoolean("isDairyFree");
            isSeafoodFree = savedInstanceState.getBoolean("isSeafoodFree");
            isPeanutFree = savedInstanceState.getBoolean("isPeanutFree");

            triggerSearchDelayed();
        }
    }

    /**
     * Gan TextWatcher cho o tim kiem.
     *
     * Moi lan nguoi dung go chu:
     * - currentSearchText duoc cap nhat.
     * - triggerSearchDelayed() duoc goi de reset trang va cho 400ms.
     * - Neu nguoi dung tiep tuc go, request cu bi huy va chi request cuoi duoc thuc hien.
     */
    private void setupSearch() {
        EditText etSearch = findViewById(R.id.et_search);
        if (etSearch == null) return;

        etSearch.setText(currentSearchText);

        etSearch.addTextChangedListener(new android.text.TextWatcher() {
            @Override public void beforeTextChanged(CharSequence s, int st, int c, int a) {}
            @Override public void onTextChanged(CharSequence s, int st, int b, int c) {
                currentSearchText = s.toString().trim();
                triggerSearchDelayed();
            }
            @Override public void afterTextChanged(Editable s) {}
        });

        etSearch.setOnEditorActionListener((v, actionId, event) -> {
            if (actionId == EditorInfo.IME_ACTION_SEARCH) {
                InputMethodManager imm = (InputMethodManager) getSystemService(Context.INPUT_METHOD_SERVICE);
                if (imm != null) imm.hideSoftInputFromWindow(etSearch.getWindowToken(), 0);
                return true;
            }
            return false;
        });
    }

    /**
     * Debounce tim kiem trong 400ms.
     *
     * Ham nay reset danh sach ve trang dau, xoa ket qua cu, sau do moi goi API.
     * Nhieu lan go lien tiep se chi tao ra mot request cuoi cung, giup giam tai backend.
     */
    private void triggerSearchDelayed() {
        if (searchRunnable != null) searchHandler.removeCallbacks(searchRunnable);
        searchRunnable = () -> {
            currentPage = 1;
            isLastPage = false;
            displayList.clear();
            adapter.notifyDataSetChanged();
            callSearchApi();
        };
        searchHandler.postDelayed(searchRunnable, 400); // 400ms debounce
    }

    /**
     * Gom toan bo dieu kien tim kiem/loc va goi Repository.
     *
     * Mapping tham so:
     * - currentSearchText -> query search.
     * - category_id tu Intent -> query category.
     * - currentDifficulty -> query difficulty.
     * - dietOr -> query diet_or, loc OR cho nhom che do an.
     * - dietAnd -> query diet_and, loc AND cho nhom kieng/di ung.
     * - currentPage va limit -> phan trang.
     */
    private void callSearchApi() {
        if (isLoading || isLastPage) return;
        isLoading = true;

        Integer catId = getIntent().getIntExtra("category_id", -1);
        if (catId == -1) catId = null;

        // diet_or: cong thuc chi can thuoc mot trong cac che do an duoc chon.
        List<String> dietOrList = new ArrayList<>();
        if (isVeg) dietOrList.add(String.valueOf(com.example.cookapp.utils.DietTagConstants.VEGETARIAN));
        if (isKeto) dietOrList.add(String.valueOf(com.example.cookapp.utils.DietTagConstants.KETO));
        if (isLowCarb) dietOrList.add(String.valueOf(com.example.cookapp.utils.DietTagConstants.LOW_CARB));
        if (isEatClean) dietOrList.add(String.valueOf(com.example.cookapp.utils.DietTagConstants.EAT_CLEAN));
        String dietOr = dietOrList.isEmpty() ? null : android.text.TextUtils.join(",", dietOrList);

        // diet_and: cong thuc phai dong thoi thoa tat ca dieu kien kieng/di ung.
        List<String> dietAndList = new ArrayList<>();
        if (isGlutenFree) dietAndList.add(String.valueOf(com.example.cookapp.utils.DietTagConstants.GLUTEN_FREE));
        if (isDairyFree) dietAndList.add(String.valueOf(com.example.cookapp.utils.DietTagConstants.DAIRY_FREE));
        if (isSeafoodFree) dietAndList.add(String.valueOf(com.example.cookapp.utils.DietTagConstants.SEAFOOD_FREE));
        if (isPeanutFree) dietAndList.add(String.valueOf(com.example.cookapp.utils.DietTagConstants.PEANUT_FREE));
        String dietAnd = dietAndList.isEmpty() ? null : android.text.TextUtils.join(",", dietAndList);

        recipeRepo.searchRecipesFromServer(
            currentSearchText.isEmpty() ? null : currentSearchText,
            catId,
            currentDifficulty,
            dietOr,
            dietAnd,
            currentPage,
            20,
            result -> {
                isLoading = false;
                if (result.status == Resource.Status.SUCCESS && result.data != null) {
                    runOnUiThread(() -> {
                        if (result.data.isEmpty()) {
                            isLastPage = true;
                        } else {
                            displayList.addAll(result.data);
                            adapter.notifyDataSetChanged();
                            currentPage++;
                        }
                    });
                } else if (result.status == Resource.Status.ERROR) {
                    runOnUiThread(() -> Toast.makeText(this, "Lỗi tải dữ liệu", Toast.LENGTH_SHORT).show());
                }
            }
        );
    }

    /**
     * Khoi tao dialog bo loc va bo chon do kho.
     *
     * Dialog lay trang thai checkbox tu cac bien boolean hien tai. Khi bam Ap dung,
     * cac bien boolean duoc cap nhat va danh sach duoc tai lai tu trang dau tien.
     */
    private void setupFilterButton() {
        View btnFilter = findViewById(R.id.btn_filter);
        if (btnFilter != null) {
            btnFilter.setOnClickListener(v -> {
                View dialogView = getLayoutInflater().inflate(R.layout.layout_dialog_filter, null);
                AlertDialog dialog = new AlertDialog.Builder(this, android.R.style.Theme_Material_Light_Dialog_Alert)
                    .setView(dialogView).create();
                if (dialog.getWindow() != null)
                    dialog.getWindow().setBackgroundDrawable(new ColorDrawable(Color.TRANSPARENT));

                View btnClose = dialogView.findViewById(R.id.btn_close);
                if (btnClose != null) btnClose.setOnClickListener(x -> dialog.dismiss());

                setCheckboxState(dialogView, R.id.cb_vegetarian, isVeg);
                setCheckboxState(dialogView, R.id.cb_keto, isKeto);
                setCheckboxState(dialogView, R.id.cb_lowcarb, isLowCarb);
                setCheckboxState(dialogView, R.id.cb_eatclean, isEatClean);
                setCheckboxState(dialogView, R.id.cb_gluten_free, isGlutenFree);
                setCheckboxState(dialogView, R.id.cb_dairy_free, isDairyFree);
                setCheckboxState(dialogView, R.id.cb_seafood_free, isSeafoodFree);
                setCheckboxState(dialogView, R.id.cb_peanut_free, isPeanutFree);

                View btnApply = dialogView.findViewById(R.id.btn_apply_filter);
                if (btnApply != null) {
                    btnApply.setOnClickListener(x -> {
                        isVeg      = isChecked(dialogView, R.id.cb_vegetarian);
                        isKeto     = isChecked(dialogView, R.id.cb_keto);
                        isLowCarb  = isChecked(dialogView, R.id.cb_lowcarb);
                        isEatClean = isChecked(dialogView, R.id.cb_eatclean);
                        isGlutenFree = isChecked(dialogView, R.id.cb_gluten_free);
                        isDairyFree  = isChecked(dialogView, R.id.cb_dairy_free);
                        isSeafoodFree = isChecked(dialogView, R.id.cb_seafood_free);
                        isPeanutFree  = isChecked(dialogView, R.id.cb_peanut_free);

                        triggerSearchDelayed();
                        dialog.dismiss();
                    });
                }
                dialog.show();
            });
        }

        TextView spinnerDifficulty = findViewById(R.id.spinner_difficulty);
        if (spinnerDifficulty != null) {
            spinnerDifficulty.setText(currentDifficulty + " ▼");
            spinnerDifficulty.setOnClickListener(v -> {
                String[] difficulties = {"Tất cả", "Dễ", "Trung bình", "Khó"};
                new AlertDialog.Builder(this)
                    .setTitle("Chọn Độ khó")
                    .setItems(difficulties, (d, which) -> {
                        currentDifficulty = difficulties[which];
                        spinnerDifficulty.setText(currentDifficulty + " ▼");
                        triggerSearchDelayed();
                    })
                    .show();
            });
        }
    }

    /** Dat trang thai checkbox trong dialog theo bo loc dang luu tren Activity. */
    private void setCheckboxState(View parent, int id, boolean checked) {
        View v = parent.findViewById(id);
        if (v instanceof CheckBox) {
            ((CheckBox) v).setChecked(checked);
        }
    }

    /** Doc trang thai checkbox an toan, tranh loi khi view khong ton tai trong layout. */
    private boolean isChecked(View parent, int id) {
        View v = parent.findViewById(id);
        return v instanceof CheckBox && ((CheckBox) v).isChecked();
    }
}
