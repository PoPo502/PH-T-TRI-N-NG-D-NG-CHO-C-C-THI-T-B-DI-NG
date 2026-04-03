package com.example.cookapp;

import android.content.Intent;
import android.graphics.Color;
import android.graphics.Typeface;
import android.net.Uri;
import android.os.Bundle;
import android.view.Gravity;
import android.view.View;
import android.webkit.WebChromeClient;
import android.webkit.WebSettings;
import android.webkit.WebView;
import android.widget.Button;
import android.widget.CheckBox;
import android.widget.FrameLayout;
import android.widget.ImageView;
import android.widget.LinearLayout;
import android.widget.TextView;
import android.widget.Toast;
import androidx.activity.EdgeToEdge;
import androidx.appcompat.app.AppCompatActivity;
import androidx.media3.common.MediaItem;
import androidx.media3.exoplayer.ExoPlayer;
import androidx.media3.ui.PlayerView;

import com.bumptech.glide.Glide;
import com.example.cookapp.api.Resource;
import com.example.cookapp.api.dto.SyncShoppingListRequest;
import com.example.cookapp.data.local.AppDatabase;
import com.example.cookapp.data.local.entity.NutritionFactEntity;
import com.example.cookapp.data.local.entity.RecipeEntity;
import com.example.cookapp.data.local.entity.RecipeIngredientEntity;
import com.example.cookapp.data.local.entity.RecipeStepEntity;
import com.example.cookapp.data.local.entity.ShoppingListItemEntity;
import com.example.cookapp.repository.ShoppingRepository;
import com.example.cookapp.repository.UserRepository;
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
    private LinearLayout llShoppingItems;
    private RecipeEntity loadedRecipe;
    private NutritionFactEntity loadedNutrition;
    private boolean isFavorite = false;

    // Video player
    private ExoPlayer exoPlayer;
    private PlayerView playerView;
    private WebView webViewVideo;
    private FrameLayout videoThumbnailContainer;

    private UserRepository userRepo;
    private ShoppingRepository shoppingRepo;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        EdgeToEdge.enable(this);
        setContentView(R.layout.activity_recipe_detail);

        int recipeId = getIntent().getIntExtra("recipe_id", 1);

        userRepo = new UserRepository(this);
        shoppingRepo = new ShoppingRepository(this);

        ImageView ivBack = findViewById(R.id.iv_back);
        if (ivBack != null) ivBack.setOnClickListener(v -> finish());

        // ── Favorite toggle (API-based) ────────────────────────────────────
        ImageView ivFavorite = findViewById(R.id.iv_favorite);
        SessionManager session = new SessionManager(this);
        if (ivFavorite != null && session.isLoggedIn()) {
            // Load trạng thái ban đầu từ API
            userRepo.checkFavorite(recipeId, result -> {
                if (result.status == Resource.Status.SUCCESS && result.data != null) {
                    isFavorite = result.data;
                    runOnUiThread(() -> ivFavorite.setImageResource(
                        isFavorite ? android.R.drawable.btn_star_big_on : R.drawable.ic_star_outline));
                }
            });
            ivFavorite.setOnClickListener(v -> {
                userRepo.toggleFavorite(recipeId, result -> {
                    if (result.status == Resource.Status.SUCCESS && result.data != null) {
                        isFavorite = result.data.isFavorite;
                        runOnUiThread(() -> {
                            ivFavorite.setImageResource(
                                isFavorite ? android.R.drawable.btn_star_big_on : R.drawable.ic_star_outline);
                            Toast.makeText(this,
                                isFavorite ? "Đã thêm vào yêu thích ⭐" : "Đã xóa khỏi yêu thích",
                                Toast.LENGTH_SHORT).show();
                        });
                    } else if (result.status == Resource.Status.ERROR) {
                        runOnUiThread(() -> Toast.makeText(this,
                            "Lỗi cập nhật yêu thích: " + result.message, Toast.LENGTH_SHORT).show());
                    }
                });
            });
        } else if (ivFavorite != null) {
            ivFavorite.setOnClickListener(v ->
                Toast.makeText(this, "Vui lòng đăng nhập để yêu thích!", Toast.LENGTH_SHORT).show());
        }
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
        llShoppingItems = findViewById(R.id.ll_shopping_items);
        if (btnConfirmShopping != null && llShoppingItems != null) {
            btnConfirmShopping.setOnClickListener(v -> {
                // Thu thập checkbox đã check từ các row LinearLayout
                // (cấu trúc mới: mỗi row là LinearLayout chứa CheckBox + TextView store)
                List<ShoppingListItemEntity> toInsert = new ArrayList<>();
                for (int i = 0; i < llShoppingItems.getChildCount(); i++) {
                    View child = llShoppingItems.getChildAt(i);

                    // Tìm CheckBox — có thể nằm trực tiếp hoặc trong LinearLayout
                    CheckBox cb = null;
                    if (child instanceof CheckBox) {
                        cb = (CheckBox) child;
                    } else if (child instanceof android.widget.LinearLayout) {
                        android.widget.LinearLayout rowLayout = (android.widget.LinearLayout) child;
                        for (int j = 0; j < rowLayout.getChildCount(); j++) {
                            View inner = rowLayout.getChildAt(j);
                            if (inner instanceof CheckBox) {
                                cb = (CheckBox) inner;
                                break;
                            }
                        }
                    }

                    if (cb == null || !cb.isEnabled() || !cb.isChecked()) continue;

                    ShoppingListItemEntity item = new ShoppingListItemEntity();
                    // Tag format: "ingredientId|name|qty|unit|priceDong[|storeProductId]"
                    Object tag = cb.getTag();
                    if (tag instanceof String) {
                        String[] parts = ((String) tag).split("\\|");
                        item.ingredient_name = parts.length > 1 ? parts[1] : cb.getText().toString();
                        try { item.quantity = parts.length > 2 ? Float.parseFloat(parts[2]) : 1; } catch (Exception ignored) { item.quantity = 1; }
                        item.unit = parts.length > 3 ? parts[3] : "";
                        int price = 0;
                        try { price = parts.length > 4 ? Integer.parseInt(parts[4]) : 0; } catch (Exception ignored) {}

                        // Thêm vào giỏ hàng với giá từ siêu thị
                        String cartId = "ing_" + (parts.length > 0 ? parts[0] : i);
                        String cartUnit = item.unit == null ? "" : item.unit;
                        CartManager.getInstance().addOrUpdateItem(cartId, item.ingredient_name, cartUnit, price, 1);
                    } else {
                        item.ingredient_name = cb.getText().toString();
                        item.quantity = 1;
                        item.unit = "";
                        CartManager.getInstance().addOrUpdateItem("ing_" + i, item.ingredient_name, 0, 1);
                    }
                    item.checked = false;
                    toInsert.add(item);
                }
                if (toInsert.isEmpty()) {
                    Toast.makeText(this, "Chọn ít nhất một nguyên liệu", Toast.LENGTH_SHORT).show();
                    return;
                }

                // Kiểm tra đăng nhập
                SessionManager sessionShopping = new SessionManager(this);
                if (!sessionShopping.isLoggedIn()) {
                    Toast.makeText(this, "Vui lòng đăng nhập để lưu danh sách mua sắm", Toast.LENGTH_SHORT).show();
                    return;
                }

                // Ẩn panel
                if (llInlineShoppingList != null)
                    llInlineShoppingList.setVisibility(View.GONE);

                // Gọi API lưu shopping list (background)
                for (ShoppingListItemEntity item : toInsert) {
                    SyncShoppingListRequest.ShoppingItem dto =
                        new SyncShoppingListRequest.ShoppingItem(
                            item.ingredient_name,
                            item.quantity,
                            item.unit != null ? item.unit : "",
                            false
                        );
                    shoppingRepo.addShoppingItem(dto, result -> { /* silent sync */ });
                }

                Toast.makeText(this,
                    "✓ Đã thêm " + toInsert.size() + " nguyên liệu vào giỏ hàng!",
                    Toast.LENGTH_SHORT).show();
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
        if (bottomNav != null) {
            bottomNav.setSelectedItemId(R.id.nav_recipe);
            bottomNav.setOnItemSelectedListener(item -> {
                int id = item.getItemId();
                if (id == R.id.nav_recipe) {
                    Intent intent = new Intent(this, MainActivity.class);
                    intent.setFlags(Intent.FLAG_ACTIVITY_CLEAR_TOP);
                    startActivity(intent);
                    return true;
                }
                if (id == R.id.nav_shop) {
                    Intent intent = new Intent(this, ShopActivity.class);
                    intent.setFlags(Intent.FLAG_ACTIVITY_CLEAR_TOP);
                    startActivity(intent);
                    return true;
                }
                if (id == R.id.nav_fav) {
                    Intent intent = new Intent(this, FavoritesActivity.class);
                    intent.setFlags(Intent.FLAG_ACTIVITY_CLEAR_TOP);
                    startActivity(intent);
                    return true;
                }
                if (id == R.id.nav_settings) {
                    Intent intent = new Intent(this, SettingsActivity.class);
                    intent.setFlags(Intent.FLAG_ACTIVITY_CLEAR_TOP);
                    startActivity(intent);
                    return true;
                }
                return false;
            });
        }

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
            
            final double finalAvg = db.favoriteReviewDao().getAverageRating(recipeId);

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
                    loadedNutrition = nutrition;
                    baseServings = recipe.servings > 0 ? recipe.servings : 4;
                    currentServings = baseServings;

                    TextView tvTitle = findViewById(R.id.tv_title);
                    if (tvTitle != null) tvTitle.setText(recipe.title);

                    TextView tvAuthor = findViewById(R.id.tv_author);
                    if (tvAuthor != null) {
                        if (recipe.imageSource != null && !recipe.imageSource.trim().isEmpty()) {
                            tvAuthor.setText("Nguồn: " + recipe.imageSource);
                        } else {
                            tvAuthor.setText("Tác giả: CookApp Team");
                        }
                    }

                    ImageView ivRecipe = findViewById(R.id.iv_recipe);
                    if (ivRecipe != null) {
                        com.example.cookapp.utils.image.GlideHelper.loadRecipe(
                            RecipeDetailActivity.this, recipe.image_url, ivRecipe);
                    }

                    TextView tvDesc = findViewById(R.id.tv_description);
                    if (tvDesc != null) tvDesc.setText(recipe.description);

                    TextView tvServe = findViewById(R.id.tv_serve_count);
                    if (tvServe != null) tvServe.setText(String.valueOf(currentServings));

                    TextView tvTime = findViewById(R.id.tv_time);
                    if (tvTime != null) tvTime.setText(recipe.cook_time + " phút");

                    TextView tvDifficulty = findViewById(R.id.tv_difficulty);
                    if (tvDifficulty != null) tvDifficulty.setText(recipe.difficulty != null && !recipe.difficulty.isEmpty() ? recipe.difficulty : "Trung bình");

                    TextView tvRatingVal = findViewById(R.id.tv_rating_val);
                    if (tvRatingVal != null) {
                        String ratingStr = (finalAvg > 0) ? String.format(java.util.Locale.US, "%.1f", finalAvg) : "0.0";
                        tvRatingVal.setText("Đánh giá: " + ratingStr + "/5 ⭐");
                    }

                    // Video: phát inline — YouTube IFrame API qua WebView
                    View videoBlock = findViewById(R.id.video_block);
                    playerView = findViewById(R.id.player_view);
                    webViewVideo = findViewById(R.id.web_view_video);
                    videoThumbnailContainer = findViewById(R.id.video_thumbnail_container);

                    if (recipe.video_url != null && !recipe.video_url.isEmpty()) {
                        if (videoBlock != null) videoBlock.setVisibility(View.VISIBLE);

                        // Load thumbnail cho video preview
                        ImageView ivMedia = findViewById(R.id.iv_media);
                        if (ivMedia != null) {
                            String thumbUrl;
                            if (recipe.video_thumbnail_url != null && !recipe.video_thumbnail_url.isEmpty()) {
                                // Có thumbnail riêng (YouTube hoặc ảnh trích từ video MP4)
                                thumbUrl = recipe.video_thumbnail_url;
                            } else if (isYouTubeUrl(recipe.video_url)) {
                                // YouTube nhưng chưa có thumbnail → lấy từ YouTube
                                thumbUrl = "https://img.youtube.com/vi/" + extractYoutubeId(recipe.video_url) + "/hqdefault.jpg";
                            } else {
                                // MP4 local → dùng ảnh recipe làm thumbnail
                                thumbUrl = recipe.image_url;
                            }
                            Glide.with(RecipeDetailActivity.this).load(thumbUrl).into(ivMedia);
                        }

                        View btnPlayVideo = findViewById(R.id.btn_play_video);
                        if (btnPlayVideo != null) {
                            btnPlayVideo.setOnClickListener(v -> playVideoInline(recipe.video_url));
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

                // ── DANH SÁCH MUA SẮM → ll_shopping_items (kiểm tra siêu thị) ──
                LinearLayout llShoppingItems = findViewById(R.id.ll_shopping_items);
                if (llShoppingItems != null && ings != null && !ings.isEmpty()) {
                    llShoppingItems.removeAllViews();

                    // Thêm loading indicator
                    android.widget.TextView tvLoading = new android.widget.TextView(RecipeDetailActivity.this);
                    tvLoading.setText("🔍 Đang tìm sản phẩm tại siêu thị...");
                    tvLoading.setTextColor(android.graphics.Color.parseColor("#888888"));
                    tvLoading.setTextSize(13f);
                    tvLoading.setPadding(0, 8, 0, 8);
                    llShoppingItems.addView(tvLoading);

                    // Collect ingredient names
                    java.util.List<String> ingNameList = new java.util.ArrayList<>();
                    for (com.example.cookapp.data.local.entity.RecipeIngredientEntity ing : ings) {
                        String n = ingNames.getOrDefault(ing.ingredient_id, "");
                        if (!n.isEmpty()) ingNameList.add(n);
                    }

                    // Gọi API check-ingredients (chạy trên UI thread nhưng callback async)
                    com.example.cookapp.api.dto.CheckIngredientsRequest checkReq =
                        new com.example.cookapp.api.dto.CheckIngredientsRequest(ingNameList);

                    com.example.cookapp.api.RetrofitClient.getClient(RecipeDetailActivity.this)
                        .create(com.example.cookapp.api.ApiService.class)
                        .checkIngredients(checkReq)
                        .enqueue(new retrofit2.Callback<java.util.Map<String, java.util.List<com.example.cookapp.api.dto.StoreProductDto>>>() {
                            @Override
                            public void onResponse(
                                retrofit2.Call<java.util.Map<String, java.util.List<com.example.cookapp.api.dto.StoreProductDto>>> call,
                                retrofit2.Response<java.util.Map<String, java.util.List<com.example.cookapp.api.dto.StoreProductDto>>> response
                            ) {
                                java.util.Map<String, java.util.List<com.example.cookapp.api.dto.StoreProductDto>> storeMap =
                                    (response.isSuccessful() && response.body() != null)
                                    ? response.body()
                                    : new java.util.HashMap<>();

                                runOnUiThread(() -> {
                                    llShoppingItems.removeAllViews();
                                    renderShoppingWithStore(llShoppingItems, ings, ingNames, storeMap);
                                });
                            }

                            @Override
                            public void onFailure(retrofit2.Call<java.util.Map<String, java.util.List<com.example.cookapp.api.dto.StoreProductDto>>> call, Throwable t) {
                                // Fallback: hiển thị checkbox không có giá
                                runOnUiThread(() -> {
                                    llShoppingItems.removeAllViews();
                                    renderShoppingWithStore(llShoppingItems, ings, ingNames, new java.util.HashMap<>());
                                });
                            }
                        });
                }

                // Dinh dưỡng sẽ được render thông qua hàm renderScaledIngredients
                // Cùng lúc với setup ings ở block code trên.

            });
        });
    }

    /**
     * Phát video inline:
     * - YouTube → WebView với YouTube IFrame Player API (JavaScript chính thức)
     * - MP4/direct URL → ExoPlayer
     */
    private void playVideoInline(String videoUrl) {
        if (isYouTubeUrl(videoUrl)) {
            // ── YouTube IFrame Player API qua WebView ─────────────────
            if (videoThumbnailContainer != null)
                videoThumbnailContainer.setVisibility(View.GONE);

            if (webViewVideo != null) {
                webViewVideo.setVisibility(View.VISIBLE);

                WebSettings ws = webViewVideo.getSettings();
                ws.setJavaScriptEnabled(true);
                ws.setDomStorageEnabled(true);
                ws.setMediaPlaybackRequiresUserGesture(false);
                ws.setLoadWithOverviewMode(true);
                ws.setUseWideViewPort(true);
                if (android.os.Build.VERSION.SDK_INT >= android.os.Build.VERSION_CODES.LOLLIPOP) {
                    ws.setMixedContentMode(WebSettings.MIXED_CONTENT_ALWAYS_ALLOW);
                }
                webViewVideo.setWebChromeClient(new WebChromeClient());
                webViewVideo.setLayerType(View.LAYER_TYPE_HARDWARE, null);

                final String videoId = extractYoutubeId(videoUrl);
                final String fullUrl  = videoUrl;

                // Bridge: JS gọi Android khi embed bị chặn → tự mở YouTube app
                webViewVideo.addJavascriptInterface(new Object() {
                    @android.webkit.JavascriptInterface
                    public void onEmbedBlocked() {
                        runOnUiThread(() -> openYouTubeApp(fullUrl));
                    }
                }, "AndroidBridge");

                // YouTube IFrame Player API với onError fallback tự động
                String html =
                    "<!DOCTYPE html><html><head>" +
                    "<meta name='viewport' content='width=device-width, initial-scale=1'>" +
                    "<style>*{margin:0;padding:0;background:#000;}" +
                    "html,body{width:100%;height:100%;overflow:hidden;}" +
                    "#player{width:100%;height:100%;}</style></head><body>" +
                    "<div id='player'></div>" +
                    "<script>" +
                    "var tag=document.createElement('script');" +
                    "tag.src='https://www.youtube.com/iframe_api';" +
                    "document.head.appendChild(tag);" +
                    "var player;" +
                    "function onYouTubeIframeAPIReady(){" +
                    "  player=new YT.Player('player',{" +
                    "    videoId:'" + videoId + "'," +
                    "    playerVars:{playsinline:1,autoplay:1,controls:1,rel:0,modestbranding:1}," +
                    "    events:{" +
                    "      onReady:function(e){e.target.playVideo()}," +
                    "      onError:function(e){" +
                    // lỗi 100=not found, 101/150=embed disabled, 5=html5 error
                    "        if(e.data===100||e.data===101||e.data===150||e.data===5){" +
                    "          AndroidBridge.onEmbedBlocked();" +  // fallback sang app YouTube
                    "        }" +
                    "      }" +
                    "    }" +
                    "  });" +
                    "}" +
                    "</script></body></html>";

                webViewVideo.loadDataWithBaseURL(
                    "https://www.youtube.com", html, "text/html", "utf-8", null);
            }
        } else {
            // ── ExoPlayer cho video MP4 direct ────────────────────────
            if (videoThumbnailContainer != null)
                videoThumbnailContainer.setVisibility(View.GONE);
            if (playerView != null) {
                playerView.setVisibility(View.VISIBLE);
                exoPlayer = new ExoPlayer.Builder(this).build();
                playerView.setPlayer(exoPlayer);
                MediaItem mediaItem = MediaItem.fromUri(Uri.parse(videoUrl));
                exoPlayer.setMediaItem(mediaItem);
                exoPlayer.prepare();
                exoPlayer.setPlayWhenReady(true);
            }
        }
    }

    /** Kiểm tra URL có phải YouTube không */
    private boolean isYouTubeUrl(String url) {
        return url != null && (url.contains("youtube.com") || url.contains("youtu.be"));
    }

    /** Trích xuất YouTube Video ID từ các dạng URL */
    private String extractYoutubeId(String url) {
        if (url == null) return "";
        // https://www.youtube.com/watch?v=VIDEO_ID
        if (url.contains("v=")) {
            String id = url.substring(url.indexOf("v=") + 2);
            if (id.contains("&")) id = id.substring(0, id.indexOf("&"));
            return id;
        }
        // https://youtu.be/VIDEO_ID
        if (url.contains("youtu.be/")) {
            String id = url.substring(url.indexOf("youtu.be/") + 9);
            if (id.contains("?")) id = id.substring(0, id.indexOf("?"));
            return id;
        }
        // https://www.youtube.com/embed/VIDEO_ID
        if (url.contains("/embed/")) {
            String id = url.substring(url.indexOf("/embed/") + 7);
            if (id.contains("?")) id = id.substring(0, id.indexOf("?"));
            return id;
        }
        return url;
    }

    /**
     * Fallback: mở YouTube app hoặc trình duyệt khi embed bị chặn.
     * Được gọi tự động từ JavaScript bridge khi video lỗi 100/101/150/5.
     */
    private void openYouTubeApp(String videoUrl) {
        String youtubeId = extractYoutubeId(videoUrl);
        // Ẩn WebView bị lỗi, hiện lại thumbnail
        if (webViewVideo != null) webViewVideo.setVisibility(View.GONE);
        if (videoThumbnailContainer != null) videoThumbnailContainer.setVisibility(View.VISIBLE);

        try {
            Intent intent = new Intent(Intent.ACTION_VIEW,
                Uri.parse("vnd.youtube://" + youtubeId));
            startActivity(intent);
        } catch (android.content.ActivityNotFoundException e) {
            Intent intent = new Intent(Intent.ACTION_VIEW,
                Uri.parse("https://www.youtube.com/watch?v=" + youtubeId));
            startActivity(intent);
        }

        Toast.makeText(this,
            "Video không hỗ trợ phát trong app — đang mở YouTube...",
            Toast.LENGTH_SHORT).show();
    }

    @Override
    protected void onPause() {
        super.onPause();
        if (exoPlayer != null) exoPlayer.pause();
        if (webViewVideo != null) webViewVideo.onPause();
    }

    @Override
    protected void onResume() {
        super.onResume();
        if (webViewVideo != null) webViewVideo.onResume();
    }

    @Override
    protected void onDestroy() {
        super.onDestroy();
        if (exoPlayer != null) { exoPlayer.release(); exoPlayer = null; }
        if (webViewVideo != null) { webViewVideo.stopLoading(); webViewVideo.destroy(); }
    }

    /**
     * Render danh sách nguyên liệu kèm thông tin siêu thị có bán.
     * - Nếu siêu thị có sản phẩm phù hợp: hiện badge tên store + giá → checkbox enabled
     * - Nếu không có: hiện badge "Không tìm thấy" → checkbox disabled (không cho add giỏ)
     */
    private void renderShoppingWithStore(
        LinearLayout container,
        java.util.List<com.example.cookapp.data.local.entity.RecipeIngredientEntity> ings,
        java.util.Map<Integer, String> ingNames,
        java.util.Map<String, java.util.List<com.example.cookapp.api.dto.StoreProductDto>> storeMap
    ) {
        container.removeAllViews();

        for (com.example.cookapp.data.local.entity.RecipeIngredientEntity ing : ings) {
            String name = ingNames.getOrDefault(ing.ingredient_id, "Nguyên liệu #" + ing.ingredient_id);
            String qtyStr = (ing.quantity == (int) ing.quantity)
                ? String.valueOf((int) ing.quantity)
                : String.valueOf(ing.quantity);
            String unit = ing.unit != null ? ing.unit : "";

            // Tìm sản phẩm rẻ nhất trong store map
            java.util.List<com.example.cookapp.api.dto.StoreProductDto> products = storeMap.get(name);
            boolean hasStore = products != null && !products.isEmpty();
            com.example.cookapp.api.dto.StoreProductDto cheapest = hasStore ? products.get(0) : null;

            // ── Row container ──
            android.widget.LinearLayout row = new android.widget.LinearLayout(this);
            row.setOrientation(android.widget.LinearLayout.VERTICAL);
            row.setPadding(0, 10, 0, 10);
            row.setBackground(new android.graphics.drawable.ColorDrawable(android.graphics.Color.TRANSPARENT));

            // ── Hàng 1: Checkbox tên nguyên liệu ──
            android.widget.CheckBox cb = new android.widget.CheckBox(this);
            cb.setText(name + "  (" + qtyStr + " " + unit + ")");
            cb.setTextColor(hasStore ? android.graphics.Color.parseColor("#1A1A1A") : android.graphics.Color.parseColor("#AAAAAA"));
            cb.setTextSize(14f);
            cb.setChecked(hasStore);              // chỉ check nếu có sản phẩm
            cb.setEnabled(hasStore);              // disable nếu không tìm thấy ở siêu thị
            // Tag: "productId|name|qty|unit|priceDong|storeProductId"
            int prodId = cheapest != null ? cheapest.id : -1;
            int price  = cheapest != null ? cheapest.priceDong : 0;
            String storeUnit = cheapest != null && cheapest.unit != null ? cheapest.unit : unit;
            cb.setTag(ing.ingredient_id + "|" + name + "|" + qtyStr + "|" + storeUnit + "|" + price + "|" + prodId);
            row.addView(cb);

            // ── Hàng 2: Store badge ──
            android.widget.TextView tvStore = new android.widget.TextView(this);
            tvStore.setTextSize(12f);
            tvStore.setPadding(32, 2, 0, 4);

            if (hasStore && cheapest != null) {
                String priceStr = formatVndDetail(cheapest.priceDong);
                String stars = cheapest.rating >= 4.5 ? "⭐" : "";
                tvStore.setText("🛒 " + cheapest.storeName + "  ·  " + cheapest.unit
                    + "  ·  " + priceStr + " đ  " + stars);
                tvStore.setTextColor(android.graphics.Color.parseColor("#FF7043"));
            } else {
                tvStore.setText("⚠ Chưa tìm thấy ở siêu thị gần đây");
                tvStore.setTextColor(android.graphics.Color.parseColor("#999999"));
            }
            row.addView(tvStore);

            // Divider
            android.view.View div = new android.view.View(this);
            div.setBackgroundColor(android.graphics.Color.parseColor("#F0F0F0"));
            div.setLayoutParams(new android.widget.LinearLayout.LayoutParams(
                android.widget.LinearLayout.LayoutParams.MATCH_PARENT, 1));
            row.addView(div);

            container.addView(row);
        }
    }

    /** Format giá VND dạng 45.000 */
    private String formatVndDetail(int dong) {
        if (dong <= 0) return "0";
        java.text.DecimalFormat fmt = new java.text.DecimalFormat("#,###");
        return fmt.format(dong).replace(",", ".");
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
        String shareText = "Hãy thử nấu món ăn tuyệt vời này cùng CookApp!";
        if (loadedRecipe != null) {
            StringBuilder sb = new StringBuilder();
            sb.append("🍳 ").append(loadedRecipe.title != null ? loadedRecipe.title : "Công thức mới").append("\n\n");
            if (loadedRecipe.description != null && !loadedRecipe.description.isEmpty()) {
                sb.append("📝 ").append(loadedRecipe.description).append("\n");
            }
            sb.append("⏳ Thời gian nấu: ").append(loadedRecipe.cook_time > 0 ? loadedRecipe.cook_time + " phút" : "Tùy biến").append("\n");
            sb.append("🍽 Khẩu phần: ").append(loadedRecipe.servings > 0 ? loadedRecipe.servings + " người" : "Không xác định").append("\n\n");
            sb.append("Tải ngay ứng dụng CookApp để xem chi tiết cách làm nhé!");
            shareText = sb.toString();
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

        // Scale Nutrition
        LinearLayout llNutrition = findViewById(R.id.ll_nutrition);
        if (llNutrition != null && loadedNutrition != null) {
            llNutrition.removeAllViews();
            addNutritionRow(llNutrition, "🔥 Calories",  (int)(loadedNutrition.calories * ratio) + " kcal");
            addNutritionRow(llNutrition, "🥩 Protein",   String.format(java.util.Locale.US, "%.1f", loadedNutrition.protein * ratio) + " g");
            addNutritionRow(llNutrition, "🧈 Chất béo",  String.format(java.util.Locale.US, "%.1f", loadedNutrition.fat * ratio) + " g");
            addNutritionRow(llNutrition, "🍞 Carbs",     String.format(java.util.Locale.US, "%.1f", loadedNutrition.carbs * ratio) + " g");
            addNutritionRow(llNutrition, "🌾 Chất xơ",   String.format(java.util.Locale.US, "%.1f", loadedNutrition.fiber * ratio) + " g");
            addNutritionRow(llNutrition, "🍬 Đường",     String.format(java.util.Locale.US, "%.1f", loadedNutrition.sugar * ratio) + " g");
            addNutritionRow(llNutrition, "🧂 Natri",     (int)(loadedNutrition.sodium * ratio) + " mg");
        }
    }
}
