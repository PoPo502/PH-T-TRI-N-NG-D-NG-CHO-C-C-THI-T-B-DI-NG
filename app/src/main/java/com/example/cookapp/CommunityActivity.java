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
import com.example.cookapp.data.local.AppDatabase;
import com.example.cookapp.data.local.entity.PostEntity;
import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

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

            // Đọc bài viết từ Room Database
            ExecutorService executor = Executors.newSingleThreadExecutor();
            executor.execute(() -> {
                AppDatabase db = AppDatabase.getDatabase(this);
                // Lấy danh sách bài viết từ DB (dữ liệu mẫu đã được seed)
                List<com.example.cookapp.data.local.entity.PostEntity> entities = db.communityDao().getAllPosts();
                
                // Chuyển sang model Post cho Adapter
                List<Post> posts = new ArrayList<>();
                for (com.example.cookapp.data.local.entity.PostEntity e : entities) {
                    posts.add(new Post(
                        String.valueOf(e.id),
                        e.author != null ? e.author : "Tac gia",
                        "vai giay truoc",
                        (e.title != null ? e.title + "\n" : "") + (e.content != null ? e.content : ""),
                        R.drawable.img_category4,
                        e.likes,
                        0,
                        false
                    ));
                }

                runOnUiThread(() -> {
                    PostAdapter adapter = new PostAdapter(posts, new PostAdapter.OnPostClickListener() {
                        @Override
                        public void onItemClick(Post post) {
                            Intent intent = new Intent(CommunityActivity.this, PostDetailActivity.class);
                            // Truyền post_id thực tế từ DB để PostDetailActivity query
                            try {
                                intent.putExtra("post_id", Integer.parseInt(post.getId()));
                            } catch (NumberFormatException ex) {
                                intent.putExtra("post_id", -1);
                            }
                            startActivity(intent);
                        }

                        @Override
                        public void onLikeClick(Post post) {
                            // Cập nhật lượt like vào DB nếu cần
                        }
                    });
                    recyclerView.setAdapter(adapter);
                });
            });
        }
    }
}
