package com.example.cookapp

import android.app.ActivityOptions
import android.content.Intent
import android.os.Build
import android.os.Bundle
import android.widget.LinearLayout
import android.widget.TextView
import androidx.activity.enableEdgeToEdge
import androidx.appcompat.app.AppCompatActivity
import androidx.cardview.widget.CardView
import androidx.core.view.ViewCompat
import androidx.core.view.WindowInsetsCompat
import com.google.android.material.bottomnavigation.BottomNavigationView

class MainActivity : AppCompatActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()
        setContentView(R.layout.activity_main)
        ViewCompat.setOnApplyWindowInsetsListener(findViewById(R.id.main)) { v, insets ->
            val systemBars = insets.getInsets(WindowInsetsCompat.Type.systemBars())
            v.setPadding(systemBars.left, systemBars.top, systemBars.right, systemBars.bottom)
            insets
        }

        val bottomNav = findViewById<BottomNavigationView>(R.id.bottom_nav)
        bottomNav.selectedItemId = R.id.nav_recipe
        bottomNav.setOnItemSelectedListener { item ->
            when (item.itemId) {
                R.id.nav_shop -> {
                    startActivityWithNoTransition(Intent(this, ShopActivity::class.java))
                    true
                }
                R.id.nav_fav -> {
                    startActivityWithNoTransition(Intent(this, FavoritesActivity::class.java))
                    true
                }
                R.id.nav_settings -> {
                    startActivityWithNoTransition(Intent(this, SettingsActivity::class.java))
                    true
                }
                R.id.nav_recipe -> true
                else -> false
            }
        }

        // Category clicks
        val categoryClickListener = {
            startActivity(Intent(this, RecipeListActivity::class.java))
        }

        findViewById<CardView>(R.id.card_category_1).setOnClickListener { categoryClickListener() }
        findViewById<CardView>(R.id.card_category_2).setOnClickListener { categoryClickListener() }
        findViewById<CardView>(R.id.card_category_3).setOnClickListener { categoryClickListener() }
        findViewById<CardView>(R.id.card_category_4).setOnClickListener { categoryClickListener() }
        findViewById<TextView>(R.id.tv_view_all).setOnClickListener { categoryClickListener() }

        // Quick actions
        findViewById<LinearLayout>(R.id.btn_quick_shop).setOnClickListener {
            startActivity(Intent(this, ShopActivity::class.java))
        }

        findViewById<LinearLayout>(R.id.btn_quick_fav).setOnClickListener {
            startActivity(Intent(this, FavoritesActivity::class.java))
        }

        findViewById<LinearLayout>(R.id.btn_quick_com).setOnClickListener {
            startActivity(Intent(this, CommunityActivity::class.java))
        }

        // Search bar click
        findViewById<TextView>(R.id.et_search).setOnClickListener {
            startActivity(Intent(this, RecipeListActivity::class.java))
        }

        // Top right community button
        findViewById<android.widget.ImageView>(R.id.iv_avatar)?.setOnClickListener {
            startActivity(Intent(this, CommunityActivity::class.java))
        }

        // Notification button
        findViewById<android.widget.ImageView>(R.id.iv_notification)?.setOnClickListener {
            startActivity(Intent(this, NotificationActivity::class.java))
        }
    }

    private fun startActivityWithNoTransition(intent: Intent) {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.UPSIDE_DOWN_CAKE) {
            val options = ActivityOptions.makeBasic()
            options.setPendingIntentBackgroundActivityStartMode(ActivityOptions.MODE_BACKGROUND_ACTIVITY_START_ALLOWED)
            startActivity(intent, ActivityOptions.makeCustomAnimation(this, 0, 0).toBundle())
        } else {
            startActivity(intent)
            @Suppress("DEPRECATION")
            overridePendingTransition(0, 0)
        }
    }
}