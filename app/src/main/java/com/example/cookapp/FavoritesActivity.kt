package com.example.cookapp

import android.content.Intent
import android.os.Bundle
import android.view.View
import android.widget.ImageView
import android.widget.TextView
import androidx.activity.enableEdgeToEdge
import androidx.appcompat.app.AlertDialog
import androidx.appcompat.app.AppCompatActivity
import androidx.core.view.ViewCompat
import androidx.core.view.WindowInsetsCompat
import androidx.recyclerview.widget.LinearLayoutManager
import androidx.recyclerview.widget.RecyclerView
import com.google.android.material.bottomnavigation.BottomNavigationView

class FavoritesActivity : AppCompatActivity() {

    private lateinit var rvFavorites: RecyclerView
    private lateinit var tvEmpty: TextView
    private lateinit var adapter: FavoriteAdapter
    private var favoriteRecipes = mutableListOf<FavoriteRecipe>()

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()
        setContentView(R.layout.activity_favorites)

        ViewCompat.setOnApplyWindowInsetsListener(findViewById(R.id.main)) { v, insets ->
            val systemBars = insets.getInsets(WindowInsetsCompat.Type.systemBars())
            v.setPadding(v.paddingLeft, systemBars.top, v.paddingRight, systemBars.bottom)
            insets
        }

        findViewById<ImageView>(R.id.iv_back).setOnClickListener {
            finish()
        }

        rvFavorites = findViewById(R.id.rv_favorites)
        tvEmpty = findViewById(R.id.tv_empty)
        rvFavorites.layoutManager = LinearLayoutManager(this)

        favoriteRecipes = mutableListOf(
            FavoriteRecipe("1", "Món ăn 1", R.drawable.img_category4),
            FavoriteRecipe("2", "Món ăn 2", R.drawable.img_category4),
            FavoriteRecipe("3", "Món ăn 3", R.drawable.img_category2),
            FavoriteRecipe("4", "Món ăn 4", R.drawable.img_category3)
        )

        adapter = FavoriteAdapter(favoriteRecipes,
            onDeleteClick = { recipe ->
                showDeleteConfirmDialog(recipe)
            },
            onItemClick = { recipe ->
                // Basic navigation to RecipeDetail based on mock logic
                // For a real app, pass the recipe ID
                startActivity(Intent(this, RecipeDetailActivity::class.java))
            }
        )
        rvFavorites.adapter = adapter
        updateEmptyState()

        val bottomNav = findViewById<BottomNavigationView>(R.id.bottom_nav)
        bottomNav.selectedItemId = R.id.nav_fav
        bottomNav.setOnItemSelectedListener { item ->
            when (item.itemId) {
                R.id.nav_recipe -> {
                    startActivity(Intent(this, MainActivity::class.java))
                    overridePendingTransition(0, 0)
                    finish()
                    true
                }
                R.id.nav_shop -> {
                    startActivity(Intent(this, ShopActivity::class.java))
                    overridePendingTransition(0, 0)
                    finish()
                    true
                }
                R.id.nav_settings -> {
                    startActivity(Intent(this, SettingsActivity::class.java))
                    overridePendingTransition(0, 0)
                    finish()
                    true
                }
                R.id.nav_fav -> true
                else -> false
            }
        }
    }

    private fun showDeleteConfirmDialog(recipe: FavoriteRecipe) {
        AlertDialog.Builder(this)
            .setTitle("Xác nhận xóa công thức")
            .setPositiveButton("Đồng ý") { _, _ ->
                val index = favoriteRecipes.indexOf(recipe)
                if (index != -1) {
                    favoriteRecipes.removeAt(index)
                    adapter.notifyItemRemoved(index)
                    updateEmptyState()
                }
            }
            .setNegativeButton("Thoát", null)
            .show()
    }

    private fun updateEmptyState() {
        if (favoriteRecipes.isEmpty()) {
            rvFavorites.visibility = View.GONE
            tvEmpty.visibility = View.VISIBLE
        } else {
            rvFavorites.visibility = View.VISIBLE
            tvEmpty.visibility = View.GONE
        }
    }
}
