package com.example.cookapp;

import android.content.Intent;
import android.os.Bundle;
import android.widget.FrameLayout;
import android.widget.ImageView;
import android.widget.LinearLayout;
import androidx.activity.EdgeToEdge;
import androidx.appcompat.app.AppCompatActivity;
import androidx.core.view.ViewCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.recyclerview.widget.LinearLayoutManager;
import androidx.recyclerview.widget.RecyclerView;
import com.google.android.material.bottomnavigation.BottomNavigationView;
import java.util.Arrays;
import java.util.List;

public class ShopActivity extends AppCompatActivity {
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        EdgeToEdge.enable(this);
        setContentView(R.layout.activity_shop);

        ViewCompat.setOnApplyWindowInsetsListener(findViewById(R.id.rv_products), (v, insets) -> {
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
            bottomNav.setSelectedItemId(R.id.nav_shop);
            bottomNav.setOnItemSelectedListener(item -> {
                int id = item.getItemId();
                if (id == R.id.nav_recipe) {
                    startActivity(new Intent(ShopActivity.this, MainActivity.class));
                    overridePendingTransition(0, 0);
                    finish();
                    return true;
                } else if (id == R.id.nav_fav) {
                    startActivity(new Intent(ShopActivity.this, FavoritesActivity.class));
                    overridePendingTransition(0, 0);
                    finish();
                    return true;
                } else if (id == R.id.nav_settings) {
                    startActivity(new Intent(ShopActivity.this, SettingsActivity.class));
                    overridePendingTransition(0, 0);
                    finish();
                    return true;
                } else if (id == R.id.nav_shop) {
                    return true;
                }
                return false;
            });
        }

        FrameLayout btnCart = findViewById(R.id.btn_cart);
        if (btnCart != null) {
            btnCart.setOnClickListener(v -> startActivity(new Intent(ShopActivity.this, CartActivity.class)));
        }

        LinearLayout btnNearbyStores = findViewById(R.id.btn_nearby_stores);
        if (btnNearbyStores != null) {
            btnNearbyStores.setOnClickListener(v -> startActivity(new Intent(ShopActivity.this, NearbyStoresActivity.class)));
        }

        RecyclerView recyclerView = findViewById(R.id.rv_products);
        if (recyclerView != null) {
            recyclerView.setLayoutManager(new LinearLayoutManager(this));
            
            List<Product> products = Arrays.asList(
                new Product(1, "Thịt lợn", "Đơn vị : 1 lạng", "15.000 đ", R.drawable.img_category3),
                new Product(2, "Thịt bò", "Đơn vị : 1 lạng", "20.000 đ", R.drawable.img_category3),
                new Product(3, "Thịt gà", "Đơn vị : 1 con", "120.000 đ", R.drawable.img_category3),
                new Product(4, "Cá hồi", "Đơn vị : 1 lạng", "45.000 đ", R.drawable.img_category3)
            );

            recyclerView.setAdapter(new ShopAdapter(products, product -> {
                // Handle product click if needed
            }));
        }
    }
}
