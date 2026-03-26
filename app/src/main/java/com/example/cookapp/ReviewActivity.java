package com.example.cookapp;

import android.os.Bundle;
import android.widget.Button;
import android.widget.EditText;
import android.widget.ImageView;
import android.widget.Toast;
import androidx.appcompat.app.AppCompatActivity;
import androidx.recyclerview.widget.LinearLayoutManager;
import androidx.recyclerview.widget.RecyclerView;
import com.example.cookapp.data.local.AppDatabase;
import com.example.cookapp.data.local.entity.ReviewEntity;

import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

public class ReviewActivity extends AppCompatActivity {
    private int currentRecipeId = -1;
    private ReviewAdapter adapter;
    private List<Review> reviewList = new ArrayList<>();

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_review);

        currentRecipeId = getIntent().getIntExtra("recipe_id", -1);

        ImageView ivBack = findViewById(R.id.iv_back);
        if (ivBack != null) {
            ivBack.setOnClickListener(v -> finish());
        }

        RecyclerView recyclerReview = findViewById(R.id.rv_reviews);
        if (recyclerReview != null) {
            recyclerReview.setLayoutManager(new LinearLayoutManager(this));
            adapter = new ReviewAdapter(reviewList);
            recyclerReview.setAdapter(adapter);
        }

        Button btnSubmit = findViewById(R.id.btn_submit);
        EditText etReview = findViewById(R.id.et_review);

        if (btnSubmit != null && etReview != null) {
            btnSubmit.setOnClickListener(v -> {
                if (currentRecipeId == -1) {
                    Toast.makeText(this, "Loi: Khong tim thay mon an!", Toast.LENGTH_SHORT).show();
                    return;
                }
                String comment = etReview.getText().toString().trim();
                if (comment.isEmpty()) {
                    Toast.makeText(this, "Vui long nhap nhan xet", Toast.LENGTH_SHORT).show();
                    return;
                }
                saveReviewToDb(currentRecipeId, 5, comment);
            });
        }

        if (currentRecipeId != -1) {
            loadReviewsFromDb();
        }
    }

    private void loadReviewsFromDb() {
        ExecutorService ex = Executors.newSingleThreadExecutor();
        ex.execute(() -> {
            AppDatabase db = AppDatabase.getDatabase(this);
            List<ReviewEntity> entities = db.favoriteReviewDao().getReviewsByRecipe(currentRecipeId);
            List<Review> loaded = new ArrayList<>();
            for (int i = entities.size() - 1; i >= 0; i--) {
                ReviewEntity e = entities.get(i);
                // ReviewEntity fields: id, recipe_id, rating, comment
                loaded.add(new Review(
                    String.valueOf(e.id),
                    "Nguoi dung",
                    e.rating,
                    "",             // no date field in entity
                    e.comment       // use 'comment' field (not 'content')
                ));
            }

            runOnUiThread(() -> {
                reviewList.clear();
                reviewList.addAll(loaded);
                if (adapter != null) adapter.notifyDataSetChanged();
            });
        });
    }

    private void saveReviewToDb(int recipeId, int rating, String comment) {
        ExecutorService ex = Executors.newSingleThreadExecutor();
        ex.execute(() -> {
            AppDatabase db = AppDatabase.getDatabase(this);
            ReviewEntity newReview = new ReviewEntity();
            newReview.recipe_id = recipeId;
            newReview.rating = rating;
            newReview.comment = comment;   // use 'comment' field

            db.favoriteReviewDao().insertReview(newReview);

            runOnUiThread(() -> {
                EditText etReview = findViewById(R.id.et_review);
                if (etReview != null) etReview.setText("");
                Toast.makeText(this, "Cam on ban da danh gia!", Toast.LENGTH_SHORT).show();
                loadReviewsFromDb();
            });
        });
    }
}
