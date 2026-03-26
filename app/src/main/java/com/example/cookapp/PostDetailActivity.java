package com.example.cookapp;

import android.graphics.Color;
import android.os.Bundle;
import android.widget.EditText;
import android.widget.ImageView;
import android.widget.LinearLayout;
import android.widget.TextView;
import android.widget.Toast;
import androidx.activity.EdgeToEdge;
import androidx.appcompat.app.AppCompatActivity;
import androidx.core.view.ViewCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.recyclerview.widget.LinearLayoutManager;
import androidx.recyclerview.widget.RecyclerView;

import com.example.cookapp.data.local.AppDatabase;
import com.example.cookapp.data.local.entity.PostCommentEntity;
import com.example.cookapp.data.local.entity.PostEntity;

import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import java.util.Locale;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

public class PostDetailActivity extends AppCompatActivity {

    private RecyclerView rvComments;
    private EditText etComment;
    private CommentAdapter adapter;
    private List<Comment> commentsList = new ArrayList<>();

    private boolean isLiked = false;
    private int likesCount = 0;
    private int currentPostId = -1;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        EdgeToEdge.enable(this);
        setContentView(R.layout.activity_post_detail);

        ViewCompat.setOnApplyWindowInsetsListener(findViewById(R.id.main), (v, insets) -> {
            androidx.core.graphics.Insets systemBars = insets.getInsets(WindowInsetsCompat.Type.systemBars());
            v.setPadding(v.getPaddingLeft(), systemBars.top, v.getPaddingRight(), systemBars.bottom);
            return insets;
        });

        ImageView ivBack = findViewById(R.id.iv_back);
        if (ivBack != null) {
            ivBack.setOnClickListener(v -> finish());
        }

        rvComments = findViewById(R.id.rv_comments);
        etComment = findViewById(R.id.et_comment);
        
        if (rvComments != null) {
            rvComments.setLayoutManager(new LinearLayoutManager(this));
        }

        TextView tvCommentCount = findViewById(R.id.tv_comment_count);
        
        currentPostId = getIntent().getIntExtra("post_id", -1);

        adapter = new CommentAdapter(commentsList, new CommentAdapter.OnCommentAction() {
            @Override
            public void onEdit(Comment comment) {
                if (etComment != null) {
                    etComment.setText(comment.getText());
                }
            }

            @Override
            public void onDelete(String commentId) {
                for (int i = 0; i < commentsList.size(); i++) {
                    if (commentsList.get(i).getId().equals(commentId)) {
                        commentsList.remove(i);
                        break;
                    }
                }
                adapter.notifyDataSetChanged();
                if (tvCommentCount != null) {
                    tvCommentCount.setText(String.valueOf(commentsList.size()));
                }
            }
        });

        if (rvComments != null) {
            rvComments.setAdapter(adapter);
        }
        if (tvCommentCount != null) {
            tvCommentCount.setText(String.valueOf(commentsList.size()));
        }

        LinearLayout btnSendComment = findViewById(R.id.btn_send_comment);
        if (btnSendComment != null) {
            btnSendComment.setOnClickListener(v -> {
                if (currentPostId == -1) {
                    Toast.makeText(this, "Lỗi: Không tìm thấy bài viết", Toast.LENGTH_SHORT).show();
                    return;
                }
                String text = etComment != null ? etComment.getText().toString().trim() : "";
                if (!text.isEmpty()) {
                    saveCommentToDb(text);
                }
            });
        }

        // Load data in background
        if (currentPostId != -1) {
            loadPostData();
            loadComments();
        }

        LinearLayout btnLike = findViewById(R.id.btn_like);
        ImageView ivHeart = findViewById(R.id.iv_heart);
        TextView tvLikes = findViewById(R.id.tv_likes);

        if (btnLike != null) {
            btnLike.setOnClickListener(v -> {
                isLiked = !isLiked;
                if (isLiked) {
                    if (ivHeart != null) ivHeart.setColorFilter(Color.parseColor("#FF383C"));
                    likesCount++;
                } else {
                    if (ivHeart != null) ivHeart.setColorFilter(Color.parseColor("#1A1A1A"));
                    likesCount--;
                }
                if (tvLikes != null) tvLikes.setText(String.valueOf(likesCount));
            });
        }
    }

    private void loadPostData() {
        ExecutorService ex = Executors.newSingleThreadExecutor();
        ex.execute(() -> {
            AppDatabase db = AppDatabase.getDatabase(this);
            PostEntity post = db.communityDao().getPostById(currentPostId);
            if (post != null) {
                runOnUiThread(() -> {
                    TextView tvTitle = findViewById(R.id.tv_post_title);
                    TextView tvContent = findViewById(R.id.tv_post_content);
                    TextView tvAuthor = findViewById(R.id.tv_post_author);
                    TextView tvTime = findViewById(R.id.tv_post_time);
                    
                    if (tvTitle != null) tvTitle.setText(post.title);
                    if (tvContent != null) tvContent.setText(post.content);
                    if (tvAuthor != null) tvAuthor.setText(post.author != null ? post.author : "Tac gia");
                    if (tvTime != null) tvTime.setText(
                        new java.text.SimpleDateFormat("dd/MM/yyyy", java.util.Locale.getDefault())
                            .format(new java.util.Date(post.created_at))
                    );
                });
            }
        });
    }

    private void loadComments() {
        ExecutorService ex = Executors.newSingleThreadExecutor();
        ex.execute(() -> {
            AppDatabase db = AppDatabase.getDatabase(this);
            List<PostCommentEntity> entities = db.communityDao().getCommentsByPost(currentPostId);
            
            List<Comment> loaded = new ArrayList<>();
            for (PostCommentEntity e : entities) {
                String dateStr = new java.text.SimpleDateFormat("dd/MM/yyyy", java.util.Locale.getDefault())
                    .format(new java.util.Date(e.created_at));
                loaded.add(new Comment(
                    String.valueOf(e.id),
                    e.author != null ? e.author : "Nguoi dung",
                    dateStr,
                    e.content,
                    false
                ));
            }
            
            runOnUiThread(() -> {
                commentsList.clear();
                commentsList.addAll(loaded);
                adapter.notifyDataSetChanged();
                
                TextView tvCommentCount = findViewById(R.id.tv_comment_count);
                if (tvCommentCount != null) tvCommentCount.setText(String.valueOf(commentsList.size()));
            });
        });
    }

    private void saveCommentToDb(String commentText) {
        ExecutorService ex = Executors.newSingleThreadExecutor();
        ex.execute(() -> {
            AppDatabase db = AppDatabase.getDatabase(this);
            PostCommentEntity newComment = new PostCommentEntity();
            newComment.post_id = currentPostId;
            newComment.author = "Toi"; // Placeholder author
            newComment.content = commentText;
            newComment.created_at = System.currentTimeMillis();

            db.communityDao().insertComment(newComment);

            runOnUiThread(() -> {
                if (etComment != null) etComment.getText().clear();
                Toast.makeText(this, "Đã gửi bình luận!", Toast.LENGTH_SHORT).show();
                // Reload list
                loadComments();
            });
        });
    }
}
