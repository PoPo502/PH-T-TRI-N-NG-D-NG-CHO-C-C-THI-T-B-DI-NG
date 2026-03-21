package com.example.cookapp

import android.os.Bundle
import android.widget.ImageView
import androidx.activity.enableEdgeToEdge
import androidx.appcompat.app.AppCompatActivity
import androidx.core.view.ViewCompat
import androidx.core.view.WindowInsetsCompat
import androidx.recyclerview.widget.LinearLayoutManager
import androidx.recyclerview.widget.RecyclerView

class RecipeListActivity : AppCompatActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()
        setContentView(R.layout.activity_recipe_list)
        ViewCompat.setOnApplyWindowInsetsListener(findViewById(R.id.rv_recipes)) { v, insets ->
            val systemBars = insets.getInsets(WindowInsetsCompat.Type.systemBars())
            v.setPadding(v.paddingLeft, v.paddingTop, v.paddingRight, systemBars.bottom)
            insets
        }

        findViewById<ImageView>(R.id.iv_back).setOnClickListener {
            finish()
        }

        val bottomNav = findViewById<com.google.android.material.bottomnavigation.BottomNavigationView>(R.id.bottom_nav)
        if (bottomNav != null) {
            bottomNav.selectedItemId = R.id.nav_recipe
        }

        val recyclerView: RecyclerView = findViewById(R.id.rv_recipes)
        recyclerView.layoutManager = LinearLayoutManager(this)

        // Figma-matching recipe data for "Món ăn gia đình" category
        val recipes = listOf(
            Recipe(
                title = "Thịt kho tàu",
                calories = "450.9 Calories",
                time = "30 phút",
                imageResId = R.drawable.img_category3,
                likes = "200",
                comments = "20"
            ),
            Recipe(
                title = "Nem rán",
                calories = "450.9 Calories",
                time = "25 phút",
                imageResId = R.drawable.img_category3,
                likes = "200",
                comments = "20"
            ),
            Recipe(
                title = "Phở Bò",
                calories = "380 Calories",
                time = "2 giờ",
                imageResId = R.drawable.img_category3,
                likes = "150",
                comments = "15"
            ),
            Recipe(
                title = "Bún Chả",
                calories = "350 Calories",
                time = "45 phút",
                imageResId = R.drawable.img_category3,
                likes = "180",
                comments = "18"
            )
        )

        recyclerView.adapter = RecipeAdapter(recipes) { recipe ->
            // TODO: navigate to detail screen
        }
    }
}
