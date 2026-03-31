package com.example.cookapp;

import android.app.ActivityOptions;
import android.content.Intent;
import android.os.Build;
import android.os.Bundle;
import android.widget.ImageView;
import android.widget.LinearLayout;
import android.widget.TextView;
import androidx.activity.EdgeToEdge;
import androidx.appcompat.app.AppCompatActivity;
import androidx.core.view.ViewCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.recyclerview.widget.LinearLayoutManager;
import androidx.recyclerview.widget.RecyclerView;
import com.example.cookapp.data.local.AppDatabase;
import com.example.cookapp.data.local.DatabaseInitializer;
import com.example.cookapp.data.local.entity.CategoryEntity;
import com.google.android.material.bottomnavigation.BottomNavigationView;

import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.Executors;

public class MainActivity extends AppCompatActivity {

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        EdgeToEdge.enable(this);
        setContentView(R.layout.activity_main);

        // Initialise DB & seed data
        AppDatabase db = AppDatabase.getDatabase(this);
        DatabaseInitializer.populateAsync(db);

        ViewCompat.setOnApplyWindowInsetsListener(findViewById(R.id.main), (v, insets) -> {
            androidx.core.graphics.Insets systemBars = insets.getInsets(WindowInsetsCompat.Type.systemBars());
            v.setPadding(systemBars.left, systemBars.top, systemBars.right, 0);
            return insets;
        });

        // ── Bottom navigation ──────────────────────────────────────────────
        BottomNavigationView bottomNav = findViewById(R.id.bottom_nav);
        if (bottomNav != null) {
            bottomNav.setSelectedItemId(R.id.nav_recipe);
            bottomNav.setOnItemSelectedListener(item -> {
                int id = item.getItemId();
                if (id == R.id.nav_shop) {
                    startActivityWithNoTransition(new Intent(this, ShopActivity.class)); return true;
                } else if (id == R.id.nav_fav) {
                    startActivityWithNoTransition(new Intent(this, FavoritesActivity.class)); return true;
                } else if (id == R.id.nav_settings) {
                    startActivityWithNoTransition(new Intent(this, SettingsActivity.class)); return true;
                } else if (id == R.id.nav_recipe) { return true; }
                return false;
            });
        }

        // ── Category RecyclerView (horizontal) ────────────────────────────
        RecyclerView rvCategories = findViewById(R.id.rv_categories);
        if (rvCategories != null) {
            LinearLayoutManager llm = new LinearLayoutManager(this, LinearLayoutManager.HORIZONTAL, false);
            rvCategories.setLayoutManager(llm);

            Executors.newSingleThreadExecutor().execute(() -> {
                List<CategoryEntity> cats = db.recipeDao().getAllCategories();
                runOnUiThread(() -> {
                    CategoryAdapter adapter = new CategoryAdapter(cats, cat -> {
                        Intent intent = new Intent(this, RecipeListActivity.class);
                        intent.putExtra("category_id",   cat.id);
                        intent.putExtra("category_name", cat.name);
                        startActivity(intent);
                    });
                    rvCategories.setAdapter(adapter);
                });
            });
        }

        // ── "Xem tất cả" link ─────────────────────────────────────────────
        TextView tvViewAll = findViewById(R.id.tv_view_all);
        if (tvViewAll != null) tvViewAll.setOnClickListener(v ->
                startActivity(new Intent(this, RecipeListActivity.class)));

        // ── Quick actions ─────────────────────────────────────────────────
        LinearLayout btnQuickShop = findViewById(R.id.btn_quick_shop);
        if (btnQuickShop != null) btnQuickShop.setOnClickListener(v ->
                startActivity(new Intent(this, ShopActivity.class)));

        LinearLayout btnQuickFav = findViewById(R.id.btn_quick_fav);
        if (btnQuickFav != null) btnQuickFav.setOnClickListener(v ->
                startActivity(new Intent(this, FavoritesActivity.class)));

        LinearLayout btnQuickCom = findViewById(R.id.btn_quick_com);
        if (btnQuickCom != null) btnQuickCom.setOnClickListener(v ->
                startActivity(new Intent(this, CommunityActivity.class)));
                
        LinearLayout btnQuickList = findViewById(R.id.btn_quick_list);
        if (btnQuickList != null) btnQuickList.setOnClickListener(v ->
                startActivity(new Intent(this, ShoppingListActivity.class)));

        // ── Search bar ────────────────────────────────────────────────────
        TextView etSearch = findViewById(R.id.et_search);
        if (etSearch != null) etSearch.setOnClickListener(v ->
                startActivity(new Intent(this, RecipeListActivity.class)));

        // ── Avatar / notification icons ───────────────────────────────────
        ImageView ivAvatar = findViewById(R.id.iv_avatar);
        if (ivAvatar != null) ivAvatar.setOnClickListener(v ->
                startActivity(new Intent(this, CommunityActivity.class)));

        ImageView ivNotif = findViewById(R.id.iv_notification);
        if (ivNotif != null) ivNotif.setOnClickListener(v ->
                startActivity(new Intent(this, NotificationActivity.class)));
    }

    private void startActivityWithNoTransition(Intent intent) {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.UPSIDE_DOWN_CAKE) {
            startActivity(intent, ActivityOptions.makeCustomAnimation(this, 0, 0).toBundle());
        } else {
            startActivity(intent);
            overridePendingTransition(0, 0);
        }
    }
}
