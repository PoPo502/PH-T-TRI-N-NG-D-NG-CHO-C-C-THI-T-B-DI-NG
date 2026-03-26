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
import androidx.cardview.widget.CardView;
import androidx.core.view.ViewCompat;
import androidx.core.view.WindowInsetsCompat;
import com.example.cookapp.data.local.AppDatabase;
import com.example.cookapp.data.local.DatabaseInitializer;
import com.google.android.material.bottomnavigation.BottomNavigationView;

public class MainActivity extends AppCompatActivity {
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        EdgeToEdge.enable(this);
        setContentView(R.layout.activity_main);

        // Khởi tạo Room Database và nạp dữ liệu mẫu lần đầu
        AppDatabase db = AppDatabase.getDatabase(this);
        DatabaseInitializer.populateAsync(db);
        
        ViewCompat.setOnApplyWindowInsetsListener(findViewById(R.id.main), (v, insets) -> {
            androidx.core.graphics.Insets systemBars = insets.getInsets(WindowInsetsCompat.Type.systemBars());
            v.setPadding(systemBars.left, systemBars.top, systemBars.right, systemBars.bottom);
            return insets;
        });

        BottomNavigationView bottomNav = findViewById(R.id.bottom_nav);
        if (bottomNav != null) {
            bottomNav.setSelectedItemId(R.id.nav_recipe);
            bottomNav.setOnItemSelectedListener(item -> {
                int id = item.getItemId();
                if (id == R.id.nav_shop) {
                    startActivityWithNoTransition(new Intent(MainActivity.this, ShopActivity.class));
                    return true;
                } else if (id == R.id.nav_fav) {
                    startActivityWithNoTransition(new Intent(MainActivity.this, FavoritesActivity.class));
                    return true;
                } else if (id == R.id.nav_settings) {
                    startActivityWithNoTransition(new Intent(MainActivity.this, SettingsActivity.class));
                    return true;
                } else if (id == R.id.nav_recipe) {
                    return true;
                }
                return false;
            });
        }

        Runnable categoryClickListener = () -> startActivity(new Intent(MainActivity.this, RecipeListActivity.class));

        CardView card1 = findViewById(R.id.card_category_1);
        if (card1 != null) card1.setOnClickListener(v -> categoryClickListener.run());
        CardView card2 = findViewById(R.id.card_category_2);
        if (card2 != null) card2.setOnClickListener(v -> categoryClickListener.run());
        CardView card3 = findViewById(R.id.card_category_3);
        if (card3 != null) card3.setOnClickListener(v -> categoryClickListener.run());
        CardView card4 = findViewById(R.id.card_category_4);
        if (card4 != null) card4.setOnClickListener(v -> categoryClickListener.run());
        
        TextView tvViewAll = findViewById(R.id.tv_view_all);
        if (tvViewAll != null) tvViewAll.setOnClickListener(v -> categoryClickListener.run());

        LinearLayout btnQuickShop = findViewById(R.id.btn_quick_shop);
        if (btnQuickShop != null) btnQuickShop.setOnClickListener(v -> startActivity(new Intent(MainActivity.this, ShopActivity.class)));

        LinearLayout btnQuickFav = findViewById(R.id.btn_quick_fav);
        if (btnQuickFav != null) btnQuickFav.setOnClickListener(v -> startActivity(new Intent(MainActivity.this, FavoritesActivity.class)));

        LinearLayout btnQuickCom = findViewById(R.id.btn_quick_com);
        if (btnQuickCom != null) btnQuickCom.setOnClickListener(v -> startActivity(new Intent(MainActivity.this, CommunityActivity.class)));

        TextView etSearch = findViewById(R.id.et_search);
        if (etSearch != null) etSearch.setOnClickListener(v -> startActivity(new Intent(MainActivity.this, RecipeListActivity.class)));

        ImageView ivAvatar = findViewById(R.id.iv_avatar);
        if (ivAvatar != null) ivAvatar.setOnClickListener(v -> startActivity(new Intent(MainActivity.this, CommunityActivity.class)));

        ImageView ivNotif = findViewById(R.id.iv_notification);
        if (ivNotif != null) ivNotif.setOnClickListener(v -> startActivity(new Intent(MainActivity.this, NotificationActivity.class)));
    }

    private void startActivityWithNoTransition(Intent intent) {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.UPSIDE_DOWN_CAKE) {
            ActivityOptions options = ActivityOptions.makeBasic();
            options.setPendingIntentBackgroundActivityStartMode(ActivityOptions.MODE_BACKGROUND_ACTIVITY_START_ALLOWED);
            startActivity(intent, ActivityOptions.makeCustomAnimation(this, 0, 0).toBundle());
        } else {
            startActivity(intent);
            overridePendingTransition(0, 0);
        }
    }
}
