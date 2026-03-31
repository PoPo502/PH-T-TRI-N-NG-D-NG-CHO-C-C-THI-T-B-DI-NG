package com.example.cookapp;

import android.os.Bundle;
import android.widget.ImageView;
import android.widget.LinearLayout;
import androidx.activity.EdgeToEdge;
import androidx.appcompat.app.AppCompatActivity;
import androidx.core.view.ViewCompat;
import androidx.core.view.WindowInsetsCompat;

import android.content.Intent;
import android.net.Uri;
import android.view.View;
import android.widget.EditText;
import android.widget.TextView;
import android.widget.Toast;
import androidx.activity.result.ActivityResultLauncher;
import androidx.activity.result.contract.ActivityResultContracts;
import com.example.cookapp.api.Resource;
import com.example.cookapp.api.dto.PostDto;
import com.example.cookapp.repository.CommunityRepository;

public class NewPostActivity extends AppCompatActivity {
    private ImageView ivPreview;
    private String selectedImageUri = null;
    private CommunityRepository communityRepo;

    private final ActivityResultLauncher<Intent> imagePickerLauncher = registerForActivityResult(
        new ActivityResultContracts.StartActivityForResult(),
        result -> {
            if (result.getResultCode() == RESULT_OK && result.getData() != null) {
                Uri imageUri = result.getData().getData();
                if (imageUri != null) {
                    selectedImageUri = imageUri.toString();
                    ivPreview.setImageURI(imageUri);
                    ivPreview.setVisibility(View.VISIBLE);
                }
            }
        });

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        EdgeToEdge.enable(this);
        setContentView(R.layout.activity_new_post);

        ViewCompat.setOnApplyWindowInsetsListener(findViewById(R.id.main), (v, insets) -> {
            androidx.core.graphics.Insets systemBars = insets.getInsets(WindowInsetsCompat.Type.systemBars());
            v.setPadding(v.getPaddingLeft(), systemBars.top, v.getPaddingRight(), systemBars.bottom);
            return insets;
        });

        communityRepo = new CommunityRepository(this);

        ImageView ivBack = findViewById(R.id.iv_back);
        if (ivBack != null) ivBack.setOnClickListener(v -> finish());

        ivPreview = findViewById(R.id.iv_preview);

        // Hiển thị tên người dùng từ cache
        TextView tvAuthorName = findViewById(R.id.tv_author_name);
        SessionManager session = new SessionManager(this);
        if (tvAuthorName != null) {
            String cached = session.getCachedUserName();
            if (cached != null && !cached.isEmpty()) {
                tvAuthorName.setText(cached);
            }
        }

        ImageView ivPickImage = findViewById(R.id.iv_pick_image);
        if (ivPickImage != null) {
            ivPickImage.setOnClickListener(v -> {
                Intent intent = new Intent(Intent.ACTION_PICK);
                intent.setType("image/*");
                imagePickerLauncher.launch(intent);
            });
        }

        EditText etContent   = findViewById(R.id.et_content);
        LinearLayout btnPost = findViewById(R.id.btn_post);
        if (btnPost != null && etContent != null) {
            btnPost.setOnClickListener(v -> {
                if (!session.isLoggedIn()) {
                    Toast.makeText(this, "Vui lòng đăng nhập để đăng bài!", Toast.LENGTH_SHORT).show();
                    return;
                }
                String content = etContent.getText().toString().trim();
                if (content.isEmpty() && selectedImageUri == null) {
                    Toast.makeText(this, "Vui lòng nhập nội dung hoặc chọn ảnh!", Toast.LENGTH_SHORT).show();
                    return;
                }

                String rawTitle = (content.length() > 20) ? content.substring(0, 20) + "..." : content;
                if (rawTitle.isEmpty()) rawTitle = "Một hình ảnh mới";

                PostDto newPost  = new PostDto();
                newPost.title    = rawTitle;
                newPost.content  = content;
                newPost.author   = session.getCachedUserName();
                newPost.image_url = selectedImageUri;

                btnPost.setEnabled(false);
                communityRepo.createPost(newPost, result -> {
                    if (result.status == Resource.Status.SUCCESS) {
                        runOnUiThread(() -> {
                            Toast.makeText(this, "Đã đăng bài viết!", Toast.LENGTH_SHORT).show();
                            finish();
                        });
                    } else if (result.status == Resource.Status.ERROR) {
                        runOnUiThread(() -> {
                            btnPost.setEnabled(true);
                            Toast.makeText(this, "Lỗi đăng bài: " + result.message, Toast.LENGTH_LONG).show();
                        });
                    }
                });
            });
        }
    }
}
