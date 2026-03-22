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
            bottomNav.setOnItemSelectedListener { item ->
                when (item.itemId) {
                    R.id.nav_shop -> {
                        startActivity(android.content.Intent(this, ShopActivity::class.java))
                        true
                    }
                    R.id.nav_fav -> {
                        startActivity(android.content.Intent(this, FavoritesActivity::class.java))
                        true
                    }
                    R.id.nav_settings -> {
                        startActivity(android.content.Intent(this, SettingsActivity::class.java))
                        true
                    }
                    R.id.nav_recipe -> true
                    else -> false
                }
            }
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

        val adapter = RecipeAdapter(recipes) { recipe ->
            val intent = android.content.Intent(this, RecipeDetailActivity::class.java)
            // intent.putExtra("RECIPE_ID", recipe.id)
            startActivity(intent)
        }
        recyclerView.adapter = adapter

        // Make search interactive
        val etSearch = findViewById<android.widget.EditText>(R.id.et_search)
        etSearch.addTextChangedListener(object : android.text.TextWatcher {
            override fun beforeTextChanged(s: CharSequence?, start: Int, count: Int, after: Int) {}
            override fun onTextChanged(s: CharSequence?, start: Int, before: Int, count: Int) {
                val query = s.toString().lowercase()
                val filtered = if (query.isEmpty()) {
                    recipes
                } else {
                    recipes.filter { it.title.lowercase().contains(query) }
                }
                adapter.updateRecipes(filtered)
            }
            override fun afterTextChanged(s: android.text.Editable?) {}
        })

        // Filter button
        findViewById<android.view.View>(R.id.btn_filter).setOnClickListener {
            val dialogView = layoutInflater.inflate(R.layout.layout_dialog_filter, null)
            val dialog = androidx.appcompat.app.AlertDialog.Builder(this, android.R.style.Theme_Material_Light_Dialog_Alert)
                .setView(dialogView)
                .create()
                
            dialogView.findViewById<android.view.View>(R.id.btn_close).setOnClickListener {
                dialog.dismiss()
            }
            dialogView.findViewById<android.view.View>(R.id.btn_apply_filter).setOnClickListener {
                // Implement advanced filter logic here
                dialog.dismiss()
            }
            
            dialog.window?.setBackgroundDrawable(android.graphics.drawable.ColorDrawable(android.graphics.Color.TRANSPARENT))
            dialog.show()
        }

        // Difficulty dropdown
        val spinnerDifficulty = findViewById<android.widget.TextView>(R.id.spinner_difficulty)
        spinnerDifficulty.setOnClickListener {
            val difficulties = arrayOf("Tất cả", "Dễ", "Trung bình", "Khó")
            androidx.appcompat.app.AlertDialog.Builder(this)
                .setTitle("Chọn Độ khó")
                .setItems(difficulties) { _, which ->
                    spinnerDifficulty.text = "${difficulties[which]} ▼"
                }
                .show()
        }
    }
}
