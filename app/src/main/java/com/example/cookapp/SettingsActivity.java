package com.example.cookapp;

import android.content.Intent;
import android.os.Bundle;
import android.widget.LinearLayout;
import androidx.activity.EdgeToEdge;
import androidx.appcompat.app.AppCompatActivity;
import androidx.core.view.ViewCompat;
import androidx.core.view.WindowInsetsCompat;
import com.google.android.material.bottomnavigation.BottomNavigationView;

public class SettingsActivity extends AppCompatActivity {

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        EdgeToEdge.enable(this);
        setContentView(R.layout.activity_settings);

        ViewCompat.setOnApplyWindowInsetsListener(findViewById(R.id.main), (v, insets) -> {
            androidx.core.graphics.Insets systemBars = insets.getInsets(WindowInsetsCompat.Type.systemBars());
            v.setPadding(v.getPaddingLeft(), systemBars.top, v.getPaddingRight(), systemBars.bottom);
            return insets;
        });

        LinearLayout btnProfile = findViewById(R.id.btn_profile);
        if (btnProfile != null) {
            btnProfile.setOnClickListener(v -> startActivity(new Intent(SettingsActivity.this, ProfileActivity.class)));
        }

        LinearLayout btnProfileMenu = findViewById(R.id.btn_profile_menu);
        if (btnProfileMenu != null) {
            btnProfileMenu.setOnClickListener(v -> startActivity(new Intent(SettingsActivity.this, ProfileActivity.class)));
        }

        LinearLayout btnCommunity = findViewById(R.id.btn_community);
        if (btnCommunity != null) {
            btnCommunity.setOnClickListener(v -> startActivity(new Intent(SettingsActivity.this, CommunityActivity.class)));
        }

        LinearLayout btnNotificationsMenu = findViewById(R.id.btn_notifications_menu);
        if (btnNotificationsMenu != null) {
            btnNotificationsMenu.setOnClickListener(v -> startActivity(new Intent(SettingsActivity.this, NotificationActivity.class)));
        }

        LinearLayout btnLogout = findViewById(R.id.btn_logout);
        if (btnLogout != null) {
            btnLogout.setOnClickListener(v -> finishAffinity());
        }

        BottomNavigationView bottomNav = findViewById(R.id.bottom_nav);
        if (bottomNav != null) {
            bottomNav.setSelectedItemId(R.id.nav_settings);
            bottomNav.setOnItemSelectedListener(item -> {
                int id = item.getItemId();
                if (id == R.id.nav_recipe) {
                    startActivity(new Intent(SettingsActivity.this, MainActivity.class));
                    overridePendingTransition(0, 0);
                    finish();
                    return true;
                } else if (id == R.id.nav_shop) {
                    startActivity(new Intent(SettingsActivity.this, ShopActivity.class));
                    overridePendingTransition(0, 0);
                    finish();
                    return true;
                } else if (id == R.id.nav_fav) {
                    startActivity(new Intent(SettingsActivity.this, FavoritesActivity.class));
                    overridePendingTransition(0, 0);
                    finish();
                    return true;
                } else if (id == R.id.nav_settings) {
                    return true;
                }
                return false;
            });
        }
    }
}
