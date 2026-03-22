package com.example.cookapp

import android.os.Bundle
import android.widget.ImageView
import androidx.activity.enableEdgeToEdge
import androidx.appcompat.app.AppCompatActivity

class RecipeDetailActivity : AppCompatActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()
        setContentView(R.layout.activity_recipe_detail)

        findViewById<ImageView>(R.id.iv_back).setOnClickListener {
            finish()
        }

        findViewById<android.widget.LinearLayout>(R.id.btn_lets_cook).setOnClickListener {
            val intent = android.content.Intent(this, CookingModeActivity::class.java)
            startActivity(intent)
        }

        val tabIngredients = findViewById<android.widget.TextView>(R.id.tab_ingredients)
        val tabNutrition = findViewById<android.widget.TextView>(R.id.tab_nutrition)
        val llIngredients = findViewById<android.widget.LinearLayout>(R.id.ll_ingredients)
        val llNutrition = findViewById<android.widget.LinearLayout>(R.id.ll_nutrition)

        tabIngredients.setOnClickListener {
            tabIngredients.setBackgroundColor(android.graphics.Color.WHITE)
            tabNutrition.setBackgroundColor(android.graphics.Color.parseColor("#F5F5F5"))
            llIngredients.visibility = android.view.View.VISIBLE
            llNutrition.visibility = android.view.View.GONE
        }

        tabNutrition.setOnClickListener {
            tabNutrition.setBackgroundColor(android.graphics.Color.WHITE)
            tabIngredients.setBackgroundColor(android.graphics.Color.parseColor("#F5F5F5"))
            llNutrition.visibility = android.view.View.VISIBLE
            llIngredients.visibility = android.view.View.GONE
        }

        val llInlineShoppingList = findViewById<android.widget.LinearLayout>(R.id.ll_inline_shopping_list)
        findViewById<android.widget.LinearLayout>(R.id.btn_shopping_list).setOnClickListener {
            if (llInlineShoppingList.visibility == android.view.View.GONE) {
                llInlineShoppingList.visibility = android.view.View.VISIBLE
            } else {
                llInlineShoppingList.visibility = android.view.View.GONE
            }
        }

        findViewById<android.widget.Button>(R.id.btn_confirm_shopping)?.setOnClickListener {
            llInlineShoppingList.visibility = android.view.View.GONE
            android.widget.Toast.makeText(this, "Đã lưu vào danh sách mua sắm", android.widget.Toast.LENGTH_SHORT).show()
        }

        findViewById<android.widget.LinearLayout>(R.id.btn_rating)?.setOnClickListener {
            val intent = android.content.Intent(this, ReviewActivity::class.java)
            startActivity(intent)
        }

        val bottomNav = findViewById<com.google.android.material.bottomnavigation.BottomNavigationView>(R.id.bottom_nav)
        if (bottomNav != null) {
            bottomNav.selectedItemId = R.id.nav_recipe
        }
    }
}
