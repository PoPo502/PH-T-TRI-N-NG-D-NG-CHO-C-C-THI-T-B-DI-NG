package com.example.cookapp;

import android.content.Intent;
import android.os.Bundle;
import android.widget.ImageView;
import androidx.activity.EdgeToEdge;
import androidx.appcompat.app.AppCompatActivity;
import androidx.core.view.ViewCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.recyclerview.widget.LinearLayoutManager;
import androidx.recyclerview.widget.RecyclerView;
import java.util.Arrays;
import java.util.List;

public class CommunityActivity extends AppCompatActivity {
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        EdgeToEdge.enable(this);
        setContentView(R.layout.activity_community);

        ViewCompat.setOnApplyWindowInsetsListener(findViewById(R.id.rv_posts), (v, insets) -> {
            androidx.core.graphics.Insets systemBars = insets.getInsets(WindowInsetsCompat.Type.systemBars());
            v.setPadding(v.getPaddingLeft(), v.getPaddingTop(), v.getPaddingRight(), systemBars.bottom);
            return insets;
        });

        ImageView ivBack = findViewById(R.id.iv_back);
        if (ivBack != null) {
            ivBack.setOnClickListener(v -> finish());
        }

        ImageView btnNewPost = findViewById(R.id.btn_new_post);
        if (btnNewPost != null) {
            btnNewPost.setOnClickListener(v -> startActivity(new Intent(CommunityActivity.this, NewPostActivity.class)));
        }

        RecyclerView recyclerView = findViewById(R.id.rv_posts);
        if (recyclerView != null) {
            recyclerView.setLayoutManager(new LinearLayoutManager(this));

            List<Post> initialPosts = Arrays.asList(
                new Post("1", "Lê Tiến Dương", "1 ngày trước", "Em xin bí quyết nướng thịt ạ!", R.drawable.img_category3, 200, 20, false),
                new Post("2", "Nguyễn Khắc Trí", "2 ngày trước", "Chia sẻ bí quyết làm gỏi.", R.drawable.img_category3, 200, 20, false),
                new Post("3", "Phạm Đức Quân", "2 ngày trước", "OK", R.drawable.img_category3, 200, 20, false)
            );

            recyclerView.setAdapter(new PostAdapter(initialPosts, new PostAdapter.OnPostClickListener() {
                @Override
                public void onItemClick(Post post) {
                    startActivity(new Intent(CommunityActivity.this, PostDetailActivity.class));
                }

                @Override
                public void onLikeClick(Post post) {
                    // Logic is handled in adapter
                }
            }));
        }
    }
}
