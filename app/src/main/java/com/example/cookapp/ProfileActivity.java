package com.example.cookapp;

import android.content.Intent;
import android.os.Bundle;
import android.widget.FrameLayout;
import android.widget.ImageView;
import androidx.activity.EdgeToEdge;
import androidx.appcompat.app.AppCompatActivity;
import androidx.core.view.ViewCompat;
import androidx.core.view.WindowInsetsCompat;

public class ProfileActivity extends AppCompatActivity {
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        EdgeToEdge.enable(this);
        setContentView(R.layout.activity_profile);

        ViewCompat.setOnApplyWindowInsetsListener(findViewById(R.id.main), (v, insets) -> {
            androidx.core.graphics.Insets systemBars = insets.getInsets(WindowInsetsCompat.Type.systemBars());
            v.setPadding(v.getPaddingLeft(), systemBars.top, v.getPaddingRight(), systemBars.bottom);
            return insets;
        });

        ImageView ivBack = findViewById(R.id.iv_back);
        if (ivBack != null) {
            ivBack.setOnClickListener(v -> finish());
        }

        ImageView ivSettings = findViewById(R.id.iv_settings);
        if (ivSettings != null) {
            ivSettings.setOnClickListener(v -> startActivity(new Intent(ProfileActivity.this, SettingsActivity.class)));
        }

        FrameLayout btnMyPosts = findViewById(R.id.btn_my_posts);
        if (btnMyPosts != null) {
            btnMyPosts.setOnClickListener(v -> startActivity(new Intent(ProfileActivity.this, CommunityActivity.class)));
        }

        FrameLayout btnCommunity = findViewById(R.id.btn_community);
        if (btnCommunity != null) {
            btnCommunity.setOnClickListener(v -> startActivity(new Intent(ProfileActivity.this, CommunityActivity.class)));
        }
    }
}
