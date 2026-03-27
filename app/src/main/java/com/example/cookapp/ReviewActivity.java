package com.example.cookapp;

import android.os.Bundle;
import android.widget.Button;
import android.widget.EditText;
import android.widget.ImageView;
import android.widget.RatingBar;
import android.widget.TextView;
import android.widget.Toast;
import androidx.appcompat.app.AppCompatActivity;
import androidx.recyclerview.widget.LinearLayoutManager;
import androidx.recyclerview.widget.RecyclerView;
import com.example.cookapp.data.local.AppDatabase;
import com.example.cookapp.data.local.entity.ReviewEntity;

import java.util.ArrayList;
import java.util.List;
import java.util.Locale;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

public class ReviewActivity extends AppCompatActivity {
    private int currentRecipeId = -1;
    private ReviewAdapter adapter;
    private List<Review> reviewList = new ArrayList<>();
    private RatingBar ratingBar;
    private TextView tvAvgRating;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_review);

        currentRecipeId = getIntent().getIntExtra("recipe_id", -1);

        ImageView ivBack = findViewById(R.id.iv_back);
        if (ivBack != null) ivBack.setOnClickListener(v -> finish());

        ratingBar    = findViewById(R.id.rating_bar);
        tvAvgRating  = findViewById(R.id.tv_avg_rating);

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
                    Toast.makeText(this, "Lỗi: Không tìm thấy món ăn!", Toast.LENGTH_SHORT).show();
                    return;
                }
                String comment = etReview.getText().toString().trim();
                if (comment.isEmpty()) {
                    Toast.makeText(this, "Vui lòng nhập nhận xét", Toast.LENGTH_SHORT).show();
                    return;
                }
                // Read actual star rating from RatingBar
                int chosenRating = (ratingBar != null) ? (int) ratingBar.getRating() : 5;
                saveReviewToDb(currentRecipeId, chosenRating, comment);
                etReview.setText("");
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
            float avg = db.favoriteReviewDao().getAverageRating(currentRecipeId);

            List<Review> loaded = new ArrayList<>();
            for (int i = entities.size() - 1; i >= 0; i--) {
                ReviewEntity e = entities.get(i);
                loaded.add(new Review(
                    String.valueOf(e.id),
                    "Người dùng",
                    e.rating,
                    "",
                    e.comment
                ));
            }

            runOnUiThread(() -> {
                reviewList.clear();
                reviewList.addAll(loaded);
                if (adapter != null) adapter.notifyDataSetChanged();

                // Show average rating
                if (tvAvgRating != null) {
                    if (entities.isEmpty()) {
                        tvAvgRating.setText("–");
                    } else {
                        tvAvgRating.setText(String.format(Locale.getDefault(), "%.1f ⭐ (%d đánh giá)", avg, entities.size()));
                    }
                }
            });
        });
    }

    private void saveReviewToDb(int recipeId, int rating, String comment) {
        ExecutorService ex = Executors.newSingleThreadExecutor();
        ex.execute(() -> {
            AppDatabase db = AppDatabase.getDatabase(this);
            ReviewEntity newReview = new ReviewEntity();
            newReview.recipe_id = recipeId;
            newReview.rating    = rating;
            newReview.comment   = comment;
            db.favoriteReviewDao().insertReview(newReview);

            runOnUiThread(() -> {
                Toast.makeText(this, "Cảm ơn bạn đã đánh giá! (" + rating + "⭐)", Toast.LENGTH_SHORT).show();
                loadReviewsFromDb();
            });
        });
    }
}
