package com.example.cookapp

import android.os.Bundle
import android.widget.ImageView
import androidx.appcompat.app.AppCompatActivity
import androidx.recyclerview.widget.LinearLayoutManager
import androidx.recyclerview.widget.RecyclerView

class ReviewActivity : AppCompatActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        setContentView(R.layout.activity_review)

        findViewById<ImageView>(R.id.iv_back).setOnClickListener {
            finish()
        }

        val rv = findViewById<RecyclerView>(R.id.rv_reviews)
        rv.layoutManager = LinearLayoutManager(this)
        
        val mockData = listOf(
            Review("1", "Lê Tiến Dương", 5, "12/10/2025", "Công thức rất tốt", true),
            Review("2", "Nguyễn Khắc Trí", 5, "12/10/2025", "Công thức rất tốt", false),
            Review("3", "Phạm Minh Tâm", 5, "12/10/2025", "Oke", false),
            Review("4", "Phạm Đức Quân", 5, "12/10/2025", "Công thức tệ", false)
        )
        rv.adapter = ReviewAdapter(mockData)

        findViewById<android.widget.Button>(R.id.btn_submit).setOnClickListener {
            android.widget.Toast.makeText(this, "Đã gửi đánh giá!", android.widget.Toast.LENGTH_SHORT).show()
        }
    }
}
