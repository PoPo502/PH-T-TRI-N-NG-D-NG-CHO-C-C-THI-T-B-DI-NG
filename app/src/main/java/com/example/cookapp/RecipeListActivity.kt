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

        val recyclerView: RecyclerView = findViewById(R.id.rv_recipes)
        recyclerView.layoutManager = LinearLayoutManager(this)
        
        val recipes = listOf(
            Recipe("Thịt kho tàu", "216", "30 phút", android.R.drawable.ic_menu_gallery),
            Recipe("Phở Bò", "400", "2 giờ", android.R.drawable.ic_menu_gallery),
            Recipe("Bún Chả", "350", "45 phút", android.R.drawable.ic_menu_gallery),
            Recipe("Gỏi Cuốn", "150", "20 phút", android.R.drawable.ic_menu_gallery),
            Recipe("Bánh Mì", "300", "15 phút", android.R.drawable.ic_menu_gallery)
        )
        
        recyclerView.adapter = RecipeAdapter(recipes)
    }
}
