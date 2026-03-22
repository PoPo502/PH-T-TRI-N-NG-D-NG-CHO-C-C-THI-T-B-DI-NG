package com.example.cookapp;

import android.content.Intent;
import android.graphics.Color;
import android.os.Bundle;
import android.view.View;
import android.widget.Button;
import android.widget.ImageView;
import android.widget.LinearLayout;
import android.widget.TextView;
import android.widget.Toast;
import androidx.activity.EdgeToEdge;
import androidx.appcompat.app.AppCompatActivity;
import com.google.android.material.bottomnavigation.BottomNavigationView;

public class RecipeDetailActivity extends AppCompatActivity {
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        EdgeToEdge.enable(this);
        setContentView(R.layout.activity_recipe_detail);

        ImageView ivBack = findViewById(R.id.iv_back);
        if (ivBack != null) {
            ivBack.setOnClickListener(v -> finish());
        }

        LinearLayout btnLetsCook = findViewById(R.id.btn_lets_cook);
        if (btnLetsCook != null) {
            btnLetsCook.setOnClickListener(v -> startActivity(new Intent(RecipeDetailActivity.this, CookingModeActivity.class)));
        }

        TextView tabIngredients = findViewById(R.id.tab_ingredients);
        TextView tabNutrition = findViewById(R.id.tab_nutrition);
        LinearLayout llIngredients = findViewById(R.id.ll_ingredients);
        LinearLayout llNutrition = findViewById(R.id.ll_nutrition);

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

        LinearLayout llInlineShoppingList = findViewById(R.id.ll_inline_shopping_list);
        LinearLayout btnShoppingList = findViewById(R.id.btn_shopping_list);
        if (btnShoppingList != null && llInlineShoppingList != null) {
            btnShoppingList.setOnClickListener(v -> {
                if (llInlineShoppingList.getVisibility() == View.GONE) {
                    llInlineShoppingList.setVisibility(View.VISIBLE);
                } else {
                    llInlineShoppingList.setVisibility(View.GONE);
                }
            });
        }

        Button btnConfirmShopping = findViewById(R.id.btn_confirm_shopping);
        if (btnConfirmShopping != null && llInlineShoppingList != null) {
            btnConfirmShopping.setOnClickListener(v -> {
                llInlineShoppingList.setVisibility(View.GONE);
                Toast.makeText(RecipeDetailActivity.this, "Đã lưu vào danh sách mua sắm", Toast.LENGTH_SHORT).show();
            });
        }

        LinearLayout btnRating = findViewById(R.id.btn_rating);
        if (btnRating != null) {
            btnRating.setOnClickListener(v -> startActivity(new Intent(RecipeDetailActivity.this, ReviewActivity.class)));
        }

        BottomNavigationView bottomNav = findViewById(R.id.bottom_nav);
        if (bottomNav != null) {
            bottomNav.setSelectedItemId(R.id.nav_recipe);
        }
    }
}
