package com.example.cookapp

import android.content.Intent
import android.os.Bundle
import android.widget.ImageView
import androidx.activity.enableEdgeToEdge
import androidx.appcompat.app.AppCompatActivity
import androidx.core.view.ViewCompat
import androidx.core.view.WindowInsetsCompat
import androidx.recyclerview.widget.LinearLayoutManager
import androidx.recyclerview.widget.RecyclerView
import com.google.android.material.bottomnavigation.BottomNavigationView

class CommunityActivity : AppCompatActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()
        setContentView(R.layout.activity_community)

        ViewCompat.setOnApplyWindowInsetsListener(findViewById(R.id.rv_posts)) { v, insets ->
            val systemBars = insets.getInsets(WindowInsetsCompat.Type.systemBars())
            v.setPadding(v.paddingLeft, v.paddingTop, v.paddingRight, systemBars.bottom)
            insets
        }

        findViewById<ImageView>(R.id.iv_back).setOnClickListener {
            finish()
        }

        findViewById<ImageView>(R.id.btn_new_post).setOnClickListener {
            startActivity(Intent(this, NewPostActivity::class.java))
        }

        val bottomNav = findViewById<BottomNavigationView>(R.id.bottom_nav)
        if (bottomNav != null) {
            // Check if nav_community exists in the menu, if not, we might need to use another ID
            // For now, let's try to find what's in the menu
        }

        val recyclerView: RecyclerView = findViewById(R.id.rv_posts)
        recyclerView.layoutManager = LinearLayoutManager(this)

        val initialPosts = listOf(
            Post("1", "Lê Tiến Dương", "1 ngày trước", "Em xin bí quyết nướng thịt ạ!", R.drawable.img_category3, 200, 20, false),
            Post("2", "Nguyễn Khắc Trí", "2 ngày trước", "Chia sẻ bí quyết làm gỏi.", R.drawable.img_category3, 200, 20, false),
            Post("3", "Phạm Đức Quân", "2 ngày trước", "OK", R.drawable.img_category3, 200, 20, false)
        )

        recyclerView.adapter = PostAdapter(initialPosts) {
            startActivity(Intent(this, PostDetailActivity::class.java))
        }
    }
}
