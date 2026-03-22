package com.example.cookapp;

import android.graphics.Color;
import android.os.Bundle;
import android.widget.EditText;
import android.widget.ImageView;
import android.widget.LinearLayout;
import android.widget.TextView;
import androidx.activity.EdgeToEdge;
import androidx.appcompat.app.AppCompatActivity;
import androidx.core.view.ViewCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.recyclerview.widget.LinearLayoutManager;
import androidx.recyclerview.widget.RecyclerView;
import java.text.SimpleDateFormat;
import java.util.ArrayList;
import java.util.Date;
import java.util.List;
import java.util.Locale;

public class PostDetailActivity extends AppCompatActivity {

    private RecyclerView rvComments;
    private EditText etComment;
    private CommentAdapter adapter;
    private List<Comment> commentsList = new ArrayList<>();

    private boolean isLiked = false;
    private int likesCount = 200;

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

        commentsList.add(new Comment("1", "Nguyễn Khắc Trí", "12/10/2025", "OK em", true));
        commentsList.add(new Comment("2", "Nguyễn Khắc Trí", "12/10/2025", "Chưa tày đâu", true));

        TextView tvCommentCount = findViewById(R.id.tv_comment_count);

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
                String text = etComment != null ? etComment.getText().toString().trim() : "";
                if (!text.isEmpty()) {
                    SimpleDateFormat dateFormat = new SimpleDateFormat("dd/MM/yyyy", Locale.getDefault());
                    Comment newComment = new Comment(
                        String.valueOf(System.currentTimeMillis()),
                        "Lê Tiến Dương",
                        dateFormat.format(new Date()),
                        text,
                        true
                    );
                    commentsList.add(newComment);
                    adapter.notifyItemInserted(commentsList.size() - 1);
                    if (rvComments != null) rvComments.scrollToPosition(commentsList.size() - 1);
                    if (etComment != null) etComment.getText().clear();
                    if (tvCommentCount != null) tvCommentCount.setText(String.valueOf(commentsList.size()));
                }
            });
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
}
