package com.example.cookapp;

import android.content.Intent;
import android.graphics.Color;
import android.graphics.Typeface;
import android.net.Uri;
import android.os.Bundle;
import android.view.Gravity;
import android.view.View;
import android.widget.Button;
import android.widget.ImageView;
import android.widget.LinearLayout;
import android.widget.TextView;
import android.widget.Toast;
import androidx.activity.EdgeToEdge;
import androidx.appcompat.app.AppCompatActivity;
import com.example.cookapp.data.local.AppDatabase;
import com.example.cookapp.data.local.entity.NutritionFactEntity;
import com.example.cookapp.data.local.entity.RecipeEntity;
import com.example.cookapp.data.local.entity.RecipeIngredientEntity;
import com.example.cookapp.data.local.entity.RecipeStepEntity;
import com.google.android.material.bottomnavigation.BottomNavigationView;

import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.HashMap;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

public class RecipeDetailActivity extends AppCompatActivity {

    // Dữ liệu gốc để scale nguyên liệu
    private List<RecipeIngredientEntity> baseIngredients = new ArrayList<>();
    private Map<Integer, String> ingredientNames = new HashMap<>();
    private int baseServings = 4;
    private int currentServings = 4;
    private LinearLayout llIngredients;
    private RecipeEntity loadedRecipe;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        EdgeToEdge.enable(this);
        setContentView(R.layout.activity_recipe_detail);

        int recipeId = getIntent().getIntExtra("recipe_id", 1);

        ImageView ivBack = findViewById(R.id.iv_back);
        if (ivBack != null) ivBack.setOnClickListener(v -> finish());

        // Let's Cook → CookingModeActivity với recipe_id
        LinearLayout btnLetsCook = findViewById(R.id.btn_lets_cook);
        if (btnLetsCook != null) {
            btnLetsCook.setOnClickListener(v -> {
                Intent intent = new Intent(this, CookingModeActivity.class);
                intent.putExtra("recipe_id", recipeId);
                startActivity(intent);
            });
        }

        // Share Recipe
        ImageView ivShare = findViewById(R.id.iv_share);
        if (ivShare != null) {
            ivShare.setOnClickListener(v -> shareRecipe());
        }

        // Tab Ingredients / Nutrition
        TextView tabIngredients = findViewById(R.id.tab_ingredients);
        TextView tabNutrition   = findViewById(R.id.tab_nutrition);
        llIngredients = findViewById(R.id.ll_ingredients);
        LinearLayout llNutrition   = findViewById(R.id.ll_nutrition);

        if (tabIngredients != null && tabNutrition != null && llIngredients != null && llNutrition != null) {
            tabIngredients.setOnClickListener(v -> {
                tabIngredients.setBackgroundColor(Color.WHITE);
                tabNutrition.setBackgroundColor(Color.parseColor("#F5F5F5"));
                llIngredients.setVisibility(View.VISIBLE);
                llNutrition.setVisibility(View.GONE);
            });
            tabNutrition.setOnClickListener(v -> {
                tabNutrition.setBackgroundColor(Color.WHITE);
                tabIngredients.setBackgroundColor(Color.parseColor("#F5F5F5"));
                llNutrition.setVisibility(View.VISIBLE);
                llIngredients.setVisibility(View.GONE);
            });
        }

        // Servings +/- buttons
        TextView tvServeCount = findViewById(R.id.tv_serve_count);
        View btnServePlus  = findViewById(R.id.btn_serve_plus);
        View btnServeMinus = findViewById(R.id.btn_serve_minus);
        if (btnServePlus != null && tvServeCount != null) {
            btnServePlus.setOnClickListener(v -> {
                currentServings++;
                tvServeCount.setText(String.valueOf(currentServings));
                renderScaledIngredients();
            });
        }
        if (btnServeMinus != null && tvServeCount != null) {
            btnServeMinus.setOnClickListener(v -> {
                if (currentServings > 1) {
                    currentServings--;
                    tvServeCount.setText(String.valueOf(currentServings));
                    renderScaledIngredients();
                }
            });
        }

        LinearLayout llInlineShoppingList = findViewById(R.id.ll_inline_shopping_list);
        LinearLayout btnShoppingList = findViewById(R.id.btn_shopping_list);
        if (btnShoppingList != null && llInlineShoppingList != null) {
            btnShoppingList.setOnClickListener(v -> {
                llInlineShoppingList.setVisibility(
                    llInlineShoppingList.getVisibility() == View.GONE ? View.VISIBLE : View.GONE);
            });
        }

        Button btnConfirmShopping = findViewById(R.id.btn_confirm_shopping);
        if (btnConfirmShopping != null && llInlineShoppingList != null) {
            btnConfirmShopping.setOnClickListener(v -> {
                llInlineShoppingList.setVisibility(View.GONE);
                Toast.makeText(this, "Đã lưu vào danh sách mua sắm", Toast.LENGTH_SHORT).show();
            });
        }

        LinearLayout btnRating = findViewById(R.id.btn_rating);
        if (btnRating != null) {
            btnRating.setOnClickListener(v -> {
                Intent intent = new Intent(this, ReviewActivity.class);
                intent.putExtra("recipe_id", recipeId);
                startActivity(intent);
            });
        }

        BottomNavigationView bottomNav = findViewById(R.id.bottom_nav);
        if (bottomNav != null) bottomNav.setSelectedItemId(R.id.nav_recipe);

        // ============================================================
        // Load dữ liệu từ Room Database theo recipe_id
        // ============================================================
        ExecutorService executor = Executors.newSingleThreadExecutor();
        executor.execute(() -> {
            AppDatabase db = AppDatabase.getDatabase(this);

            RecipeEntity recipe = db.recipeDao().getRecipeById(recipeId);
            List<RecipeStepEntity> steps = db.recipeDao().getStepsByRecipeId(recipeId);
            List<RecipeIngredientEntity> ings = db.recipeDao().getIngredientsByRecipeId(recipeId);
            NutritionFactEntity nutrition = db.nutritionDao().getNutritionByRecipe(recipeId);

            // Lấy tên nguyên liệu từ bảng ingredients trong Room
            Map<Integer, String> ingNames = new HashMap<>();
            List<com.example.cookapp.data.local.entity.IngredientEntity> allIngs =
                db.recipeDao().getAllIngredients();
            for (com.example.cookapp.data.local.entity.IngredientEntity ing : allIngs) {
                ingNames.put(ing.id, ing.name);
            }

            runOnUiThread(() -> {
                if (recipe != null) {
                    loadedRecipe = recipe;
                    baseServings = recipe.servings > 0 ? recipe.servings : 4;
                    currentServings = baseServings;

                    TextView tvTitle = findViewById(R.id.tv_title);
                    if (tvTitle != null) tvTitle.setText(recipe.title);

                    TextView tvDesc = findViewById(R.id.tv_description);
                    if (tvDesc != null) tvDesc.setText(recipe.description);

                    TextView tvServe = findViewById(R.id.tv_serve_count);
                    if (tvServe != null) tvServe.setText(String.valueOf(currentServings));

                    // Video: nếu có video_url thì mở YouTube
                    View videoBlock = findViewById(R.id.video_block);
                    if (recipe.video_url != null && !recipe.video_url.isEmpty()) {
                        if (videoBlock != null) videoBlock.setVisibility(View.VISIBLE);
                        View btnPlayVideo = findViewById(R.id.btn_play_video);
                        if (btnPlayVideo != null) {
                            btnPlayVideo.setOnClickListener(v -> {
                                Intent intent = new Intent(Intent.ACTION_VIEW, Uri.parse(recipe.video_url));
                                startActivity(intent);
                            });
                        }
                    } else {
                        if (videoBlock != null) videoBlock.setVisibility(View.GONE);
                    }
                }

                // Lưu nguyên liệu gốc để scale
                if (ings != null) {
                    baseIngredients.clear();
                    baseIngredients.addAll(ings);
                    ingredientNames.clear();
                    ingredientNames.putAll(ingNames);
                    renderScaledIngredients();
                }

                // ── CÁC BƯỚC NẤU → ll_steps (phần "Các bước thực hiện") ──
                LinearLayout llSteps = findViewById(R.id.ll_steps);
                if (llSteps != null && steps != null && !steps.isEmpty()) {
                    llSteps.removeAllViews();
                    for (RecipeStepEntity step : steps) {
                        LinearLayout row = new LinearLayout(this);
                        row.setOrientation(LinearLayout.HORIZONTAL);
                        row.setPadding(0, 0, 0, 16);

                        // Số thứ tự bước trong vòng tròn
                        TextView tvNum = new TextView(this);
                        tvNum.setText(String.valueOf(step.step_number));
                        tvNum.setTextSize(18f);
                        tvNum.setTextColor(Color.BLACK);
                        tvNum.setGravity(Gravity.CENTER);
                        tvNum.setWidth(88);
                        tvNum.setHeight(88);
                        tvNum.setBackgroundResource(R.drawable.bg_circle_outline);

                        // Nội dung bước kèm timer
                        TextView tvInst = new TextView(this);
                        String timer = step.timer_seconds > 0
                            ? "\n⏱ " + (step.timer_seconds >= 60 ? step.timer_seconds / 60 + " phút" : step.timer_seconds + " giây")
                            : "";
                        tvInst.setText(step.instruction + timer);
                        tvInst.setTextSize(14f);
                        tvInst.setTextColor(Color.parseColor("#333333"));
                        tvInst.setPadding(24, 12, 12, 12);
                        tvInst.setBackgroundResource(R.drawable.bg_grey_pill);
                        LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(0, LinearLayout.LayoutParams.WRAP_CONTENT, 1f);
                        lp.setMarginStart(24);
                        tvInst.setLayoutParams(lp);

                        row.addView(tvNum);
                        row.addView(tvInst);
                        llSteps.addView(row);
                    }
                }

                // ── NGUYÊN LIỆU → ll_ingredients (Tab "Nguyên liệu") ──
                if (llIngredients != null) {
                    llIngredients.removeAllViews();
                    if (ings != null && !ings.isEmpty()) {
                        for (RecipeIngredientEntity ing : ings) {
                            String name = ingNames.getOrDefault(ing.ingredient_id, "Nguyên liệu #" + ing.ingredient_id);
                            String qty = (ing.quantity == (int) ing.quantity)
                                ? (int) ing.quantity + " " + ing.unit
                                : ing.quantity + " " + ing.unit;

                            LinearLayout row = new LinearLayout(this);
                            row.setOrientation(LinearLayout.HORIZONTAL);
                            row.setPadding(0, 16, 0, 16);

                            TextView tvName = new TextView(this);
                            tvName.setText(name);
                            tvName.setTextSize(15f);
                            tvName.setTextColor(Color.BLACK);
                            tvName.setTypeface(null, android.graphics.Typeface.BOLD);
                            tvName.setLayoutParams(new LinearLayout.LayoutParams(0, LinearLayout.LayoutParams.WRAP_CONTENT, 1f));

                            TextView tvQty = new TextView(this);
                            tvQty.setText(qty);
                            tvQty.setTextSize(15f);
                            tvQty.setTextColor(Color.parseColor("#49454F"));
                            tvQty.setGravity(Gravity.END);

                            row.addView(tvName);
                            row.addView(tvQty);
                            llIngredients.addView(row);

                            View div = new View(this);
                            div.setBackgroundColor(Color.parseColor("#F0F0F0"));
                            div.setLayoutParams(new LinearLayout.LayoutParams(LinearLayout.LayoutParams.MATCH_PARENT, 1));
                            llIngredients.addView(div);
                        }
                    }
                }

                // ── DANH SÁCH MUA SẮM → ll_shopping_items (checkbox nguyên liệu) ──
                LinearLayout llShoppingItems = findViewById(R.id.ll_shopping_items);
                if (llShoppingItems != null && ings != null && !ings.isEmpty()) {
                    llShoppingItems.removeAllViews();
                    for (RecipeIngredientEntity ing : ings) {
                        String name = ingNames.getOrDefault(ing.ingredient_id, "Nguyên liệu #" + ing.ingredient_id);
                        String qty  = (ing.quantity == (int) ing.quantity)
                            ? (int) ing.quantity + " " + ing.unit
                            : ing.quantity + " " + ing.unit;
                        android.widget.CheckBox cb = new android.widget.CheckBox(this);
                        cb.setText(name + " (" + qty + ")");
                        cb.setTextColor(Color.BLACK);
                        cb.setTextSize(14f);
                        cb.setChecked(true);
                        llShoppingItems.addView(cb);
                    }
                }

                // ── DINH DƯỠNG → ll_nutrition (Tab "Dinh dưỡng") ──
                if (llNutrition != null && nutrition != null) {
                    llNutrition.removeAllViews();
                    addNutritionRow(llNutrition, "🔥 Calories",  nutrition.calories + " kcal");
                    addNutritionRow(llNutrition, "🥩 Protein",   nutrition.protein + " g");
                    addNutritionRow(llNutrition, "🧈 Chất béo",  nutrition.fat + " g");
                    addNutritionRow(llNutrition, "🍞 Carbs",     nutrition.carbs + " g");
                    addNutritionRow(llNutrition, "🌾 Chất xơ",   nutrition.fiber + " g");
                    addNutritionRow(llNutrition, "🍬 Đường",     nutrition.sugar + " g");
                    addNutritionRow(llNutrition, "🧂 Natri",     nutrition.sodium + " mg");
                }
            });
        });
    }

    /** Tạo một hàng dinh dưỡng (label - value) trong llNutrition */
    private void addNutritionRow(LinearLayout parent, String label, String value) {
        LinearLayout row = new LinearLayout(this);
        row.setOrientation(LinearLayout.HORIZONTAL);
        row.setPadding(0, 14, 0, 14);

        TextView tvLabel = new TextView(this);
        tvLabel.setText(label);
        tvLabel.setTextSize(14f);
        tvLabel.setTextColor(Color.parseColor("#555555"));
        LinearLayout.LayoutParams lpLabel = new LinearLayout.LayoutParams(0, LinearLayout.LayoutParams.WRAP_CONTENT, 1f);
        tvLabel.setLayoutParams(lpLabel);

        TextView tvValue = new TextView(this);
        tvValue.setText(value);
        tvValue.setTextSize(14f);
        tvValue.setTextColor(Color.parseColor("#FF6B35"));
        tvValue.setGravity(Gravity.END);
        LinearLayout.LayoutParams lpValue = new LinearLayout.LayoutParams(0, LinearLayout.LayoutParams.WRAP_CONTENT, 1f);
        tvValue.setLayoutParams(lpValue);

        row.addView(tvLabel);
        row.addView(tvValue);
        parent.addView(row);

        View divider = new View(this);
        divider.setBackgroundColor(Color.parseColor("#F0F0F0"));
        LinearLayout.LayoutParams dp = new LinearLayout.LayoutParams(
            LinearLayout.LayoutParams.MATCH_PARENT, 1);
        divider.setLayoutParams(dp);
        parent.addView(divider);
    }

    /** Chia sẻ công thức nấu ăn */
    private void shareRecipe() {
        String shareText = "Xem công thức nấu ăn tuyệt vời này trên CookApp!";
        if (loadedRecipe != null) {
            shareText = loadedRecipe.title + " - " + loadedRecipe.description;
        }
        Intent shareIntent = new Intent(Intent.ACTION_SEND);
        shareIntent.setType("text/plain");
        shareIntent.putExtra(Intent.EXTRA_TEXT, shareText);
        startActivity(Intent.createChooser(shareIntent, "Chia sẻ công thức qua..."));
    }

    /** Render ingredients scaled to currentServings/baseServings ratio */
    private void renderScaledIngredients() {
        if (llIngredients == null) return;
        llIngredients.removeAllViews();
        float ratio = (baseServings > 0) ? (float) currentServings / baseServings : 1f;
        for (RecipeIngredientEntity ing : baseIngredients) {
            String name = ingredientNames.getOrDefault(ing.ingredient_id, "Nguyen lieu #" + ing.ingredient_id);
            float scaledQty = ing.quantity * ratio;
            String qtyStr = (scaledQty == (int) scaledQty)
                ? (int) scaledQty + " " + ing.unit
                : String.format(java.util.Locale.getDefault(), "%.1f", scaledQty) + " " + ing.unit;

            android.widget.LinearLayout row = new android.widget.LinearLayout(this);
            row.setOrientation(android.widget.LinearLayout.HORIZONTAL);
            row.setPadding(0, 16, 0, 16);

            android.widget.TextView tvName = new android.widget.TextView(this);
            tvName.setText(name);
            tvName.setTextSize(15f);
            tvName.setTextColor(android.graphics.Color.BLACK);
            tvName.setTypeface(null, android.graphics.Typeface.BOLD);
            tvName.setLayoutParams(new android.widget.LinearLayout.LayoutParams(0, android.widget.LinearLayout.LayoutParams.WRAP_CONTENT, 1f));

            android.widget.TextView tvQty = new android.widget.TextView(this);
            tvQty.setText(qtyStr);
            tvQty.setTextSize(15f);
            tvQty.setTextColor(android.graphics.Color.parseColor("#49454F"));
            tvQty.setGravity(android.view.Gravity.END);

            row.addView(tvName);
            row.addView(tvQty);
            llIngredients.addView(row);

            android.view.View div = new android.view.View(this);
            div.setBackgroundColor(android.graphics.Color.parseColor("#F0F0F0"));
            div.setLayoutParams(new android.widget.LinearLayout.LayoutParams(android.widget.LinearLayout.LayoutParams.MATCH_PARENT, 1));
            llIngredients.addView(div);
        }
    }
}
