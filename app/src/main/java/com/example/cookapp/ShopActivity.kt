package com.example.cookapp

import android.os.Bundle
import android.widget.ImageView
import androidx.activity.enableEdgeToEdge
import androidx.appcompat.app.AppCompatActivity
import androidx.core.view.ViewCompat
import androidx.core.view.WindowInsetsCompat
import androidx.recyclerview.widget.LinearLayoutManager
import androidx.recyclerview.widget.RecyclerView

class ShopActivity : AppCompatActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()
        setContentView(R.layout.activity_shop)
        
        ViewCompat.setOnApplyWindowInsetsListener(findViewById(R.id.rv_products)) { v, insets ->
            val systemBars = insets.getInsets(WindowInsetsCompat.Type.systemBars())
            v.setPadding(v.paddingLeft, v.paddingTop, v.paddingRight, systemBars.bottom)
            insets
        }

        findViewById<ImageView>(R.id.iv_back).setOnClickListener {
            finish()
        }

        val bottomNav = findViewById<com.google.android.material.bottomnavigation.BottomNavigationView>(R.id.bottom_nav)
        bottomNav.selectedItemId = R.id.nav_shop
        bottomNav.setOnItemSelectedListener { item ->
            when (item.itemId) {
                R.id.nav_recipe -> {
                    startActivity(android.content.Intent(this, MainActivity::class.java))
                    overridePendingTransition(0, 0)
                    finish()
                    true
                }
                R.id.nav_fav -> {
                    startActivity(android.content.Intent(this, FavoritesActivity::class.java))
                    overridePendingTransition(0, 0)
                    finish()
                    true
                }
                R.id.nav_settings -> {
                    startActivity(android.content.Intent(this, SettingsActivity::class.java))
                    overridePendingTransition(0, 0)
                    finish()
                    true
                }
                R.id.nav_shop -> true
                else -> false
            }
        }

        findViewById<android.widget.FrameLayout>(R.id.btn_cart)?.setOnClickListener {
            startActivity(android.content.Intent(this, CartActivity::class.java))
        }

        findViewById<android.widget.LinearLayout>(R.id.btn_nearby_stores)?.setOnClickListener {
            startActivity(android.content.Intent(this, NearbyStoresActivity::class.java))
        }

        val recyclerView: RecyclerView = findViewById(R.id.rv_products)
        recyclerView.layoutManager = LinearLayoutManager(this)

        // Mock data from Figma: "Mua sắm" Screen
        val products = listOf(
            Product(1, "Thịt lợn", "Đơn vị : 1 lạng", "15.000 đ", R.drawable.img_category3),
            Product(2, "Thịt bò", "Đơn vị : 1 lạng", "20.000 đ", R.drawable.img_category3),
            Product(3, "Thịt gà", "Đơn vị : 1 con", "120.000 đ", R.drawable.img_category3),
            Product(4, "Cá hồi", "Đơn vị : 1 lạng", "45.000 đ", R.drawable.img_category3)
        )

        recyclerView.adapter = ShopAdapter(products)
    }
}
