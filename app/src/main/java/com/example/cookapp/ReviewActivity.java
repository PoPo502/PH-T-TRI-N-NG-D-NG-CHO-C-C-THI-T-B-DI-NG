package com.example.cookapp;

import android.os.Bundle;
import android.widget.Button;
import android.widget.ImageView;
import android.widget.Toast;
import androidx.appcompat.app.AppCompatActivity;
import androidx.recyclerview.widget.LinearLayoutManager;
import androidx.recyclerview.widget.RecyclerView;
import java.util.Arrays;
import java.util.List;

public class ReviewActivity extends AppCompatActivity {
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_review);

        ImageView ivBack = findViewById(R.id.iv_back);
        if (ivBack != null) {
            ivBack.setOnClickListener(v -> finish());
        }

        RecyclerView rv = findViewById(R.id.rv_reviews);
        if (rv != null) {
            rv.setLayoutManager(new LinearLayoutManager(this));
            
            List<Review> mockData = Arrays.asList(
                new Review("1", "Lê Tiến Dương", 5, "12/10/2025", "Công thức rất tốt", true),
                new Review("2", "Nguyễn Khắc Trí", 5, "12/10/2025", "Công thức rất tốt", false),
                new Review("3", "Phạm Minh Tâm", 5, "12/10/2025", "Oke", false),
                new Review("4", "Phạm Đức Quân", 5, "12/10/2025", "Công thức tệ", false)
            );
            rv.setAdapter(new ReviewAdapter(mockData));
        }

        Button btnSubmit = findViewById(R.id.btn_submit);
        if (btnSubmit != null) {
            btnSubmit.setOnClickListener(v -> 
                Toast.makeText(ReviewActivity.this, "Đã gửi đánh giá!", Toast.LENGTH_SHORT).show()
            );
        }
    }
}
