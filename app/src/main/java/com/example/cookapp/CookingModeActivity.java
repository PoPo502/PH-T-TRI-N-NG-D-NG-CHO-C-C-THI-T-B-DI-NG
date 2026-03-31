package com.example.cookapp;

import android.graphics.Color;
import android.os.Bundle;
import android.os.CountDownTimer;
import android.view.View;
import android.widget.ImageView;
import android.widget.LinearLayout;
import android.widget.TextView;
import android.widget.Toast;
import androidx.appcompat.app.AlertDialog;
import androidx.appcompat.app.AppCompatActivity;
import com.example.cookapp.data.local.AppDatabase;
import com.example.cookapp.data.local.entity.RecipeStepEntity;

import java.util.ArrayList;
import java.util.List;
import java.util.Locale;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

public class CookingModeActivity extends AppCompatActivity {

    // ── Views ────────────────────────────────────────────────────────────
    private TextView  tvStepIndicator;
    private TextView  btnPrev, btnNext;          // orange pill TextViews
    private TextView  tvTimer, tvTimerAction;
    private TextView  btnTimerReset;             // ↺ circle TextView
    private LinearLayout btnTimerToggle;
    private TextView  tvStepHeader, tvStepInstructions;

    // ── Data ─────────────────────────────────────────────────────────────
    private final List<RecipeStepEntity> steps = new ArrayList<>();
    private int currentIndex = 0;

    // ── Timer ────────────────────────────────────────────────────────────
    private CountDownTimer activeTimer;
    private int  timerSeconds    = 0;
    private int  remainingSeconds = 0;
    private boolean timerRunning = false;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        getWindow().addFlags(android.view.WindowManager.LayoutParams.FLAG_KEEP_SCREEN_ON); // Add Keep Screen On
        setContentView(R.layout.activity_cooking_mode);

        // Bind views
        tvStepIndicator    = findViewById(R.id.tv_step_indicator);
        btnPrev            = findViewById(R.id.btn_prev);
        btnNext            = findViewById(R.id.btn_next);
        tvTimer            = findViewById(R.id.tv_timer);
        tvTimerAction      = findViewById(R.id.tv_timer_action);
        btnTimerToggle     = findViewById(R.id.btn_timer_toggle);
        btnTimerReset      = findViewById(R.id.btn_timer_reset);
        tvStepHeader       = findViewById(R.id.tv_step_header);
        tvStepInstructions = findViewById(R.id.tv_step_instructions);

        // Back → exit
        ImageView ivBack = findViewById(R.id.iv_back);
        if (ivBack != null) ivBack.setOnClickListener(v -> { cancelTimer(); finish(); });

        // Header nav pills
        if (btnPrev != null) btnPrev.setOnClickListener(v -> navigate(-1));
        if (btnNext != null) btnNext.setOnClickListener(v -> navigate(+1));

        // Timer
        if (btnTimerToggle != null) btnTimerToggle.setOnClickListener(v -> toggleTimer());
        if (btnTimerReset  != null) btnTimerReset.setOnClickListener(v -> resetTimer());

        // Load steps from DB
        int recipeId = getIntent().getIntExtra("recipe_id", -1);
        if (recipeId == -1) {
            Toast.makeText(this, "Không tìm thấy công thức", Toast.LENGTH_SHORT).show();
            finish();
            return;
        }
        loadSteps(recipeId);
    }

    // ─────────────────────────────────────────────────────────────────────
    private void loadSteps(int recipeId) {
        ExecutorService ex = Executors.newSingleThreadExecutor();
        ex.execute(() -> {
            List<RecipeStepEntity> loaded =
                AppDatabase.getDatabase(this).recipeDao().getStepsByRecipeId(recipeId);
            runOnUiThread(() -> {
                if (loaded != null && !loaded.isEmpty()) {
                    // Room cache có dữ liệu — dùng ngay
                    steps.clear();
                    steps.addAll(loaded);
                    displayStep(0);
                } else {
                    // Room không có → fallback về API
                    loadStepsFromApi(recipeId);
                }
            });
        });
    }

    private void loadStepsFromApi(int recipeId) {
        com.example.cookapp.api.ApiService apiService =
            com.example.cookapp.api.RetrofitClient.getClient(this)
                .create(com.example.cookapp.api.ApiService.class);

        apiService.getRecipeSteps(recipeId).enqueue(new retrofit2.Callback<List<com.example.cookapp.api.dto.RecipeStepDto>>() {
            @Override
            public void onResponse(retrofit2.Call<List<com.example.cookapp.api.dto.RecipeStepDto>> call,
                                   retrofit2.Response<List<com.example.cookapp.api.dto.RecipeStepDto>> response) {
                if (response.isSuccessful() && response.body() != null && !response.body().isEmpty()) {
                    List<RecipeStepEntity> apiSteps = new java.util.ArrayList<>();
                    for (com.example.cookapp.api.dto.RecipeStepDto dto : response.body()) {
                        RecipeStepEntity e = new RecipeStepEntity();
                        e.recipe_id    = recipeId;
                        e.step_number  = dto.step_number;
                        e.instruction  = dto.instruction;
                        e.timer_seconds = dto.timer_seconds;
                        apiSteps.add(e);
                    }
                    runOnUiThread(() -> {
                        steps.clear();
                        steps.addAll(apiSteps);
                        displayStep(0);
                    });
                } else {
                    runOnUiThread(() -> {
                        Toast.makeText(CookingModeActivity.this,
                            "Công thức chưa có bước nấu", Toast.LENGTH_SHORT).show();
                        finish();
                    });
                }
            }
            @Override
            public void onFailure(retrofit2.Call<List<com.example.cookapp.api.dto.RecipeStepDto>> call, Throwable t) {
                runOnUiThread(() -> {
                    Toast.makeText(CookingModeActivity.this,
                        "Không tải được bước nấu: " + t.getMessage(), Toast.LENGTH_SHORT).show();
                    finish();
                });
            }
        });
    }


    // ─────────────────────────────────────────────────────────────────────
    private void navigate(int delta) {
        int next = currentIndex + delta;
        if (next < 0 || next >= steps.size()) return;
        cancelTimer();
        currentIndex = next;
        displayStep(currentIndex);
    }

    // ─────────────────────────────────────────────────────────────────────
    private void displayStep(int index) {
        RecipeStepEntity step = steps.get(index);
        int total = steps.size();

        if (tvStepIndicator != null)
            tvStepIndicator.setText("Bước " + (index + 1) + "/" + total);
        if (tvStepHeader != null)
            tvStepHeader.setText("Hướng dẫn bước " + (index + 1));
        if (tvStepInstructions != null)
            tvStepInstructions.setText(step.instruction);

        // Timer
        timerSeconds     = step.timer_seconds;
        remainingSeconds = timerSeconds;
        resetTimerDisplay();

        // Nav buttons visibility
        boolean isFirst = (index == 0);
        boolean isLast  = (index == total - 1);
        if (btnPrev != null) btnPrev.setVisibility(isFirst ? View.GONE : View.VISIBLE);
        if (btnNext != null) {
            if (isLast) {
                btnNext.setText("✓ Xong");
                btnNext.setOnClickListener(v -> {
                    cancelTimer();
                    Toast.makeText(this, "Chúc mừng! Món ăn đã hoàn thành 🎉", Toast.LENGTH_LONG).show();
                    finish();
                });
            } else {
                btnNext.setText("Sau");
                btnNext.setOnClickListener(v -> navigate(+1));
            }
        }
    }

    // ─────────────────────────────────────────────────────────────────────
    private void toggleTimer() {
        if (timerSeconds <= 0) {
            Toast.makeText(this, "Bước này không cần hẹn giờ", Toast.LENGTH_SHORT).show();
            return;
        }
        if (!timerRunning) startTimer(); else pauseTimer();
    }

    private void startTimer() {
        timerRunning = true;
        if (tvTimerAction != null) tvTimerAction.setText("Dừng");
        if (btnTimerToggle != null) btnTimerToggle.setBackgroundColor(Color.parseColor("#888888"));

        activeTimer = new CountDownTimer(remainingSeconds * 1000L, 1000) {
            @Override public void onTick(long ms) {
                remainingSeconds = (int)(ms / 1000);
                updateTimerDisplay(remainingSeconds);
            }
            @Override public void onFinish() {
                timerRunning = false;
                remainingSeconds = 0;
                updateTimerDisplay(0);
                if (tvTimerAction != null) tvTimerAction.setText("Bắt đầu");
                if (btnTimerToggle != null)
                    btnTimerToggle.setBackgroundColor(Color.parseColor("#4CAF50"));
                new AlertDialog.Builder(CookingModeActivity.this)
                    .setTitle("⏰ Hết giờ!")
                    .setMessage("Bước " + (currentIndex + 1) + " đã hoàn thành!")
                    .setPositiveButton("OK", null).show();
            }
        }.start();
    }

    private void pauseTimer() {
        timerRunning = false;
        cancelTimer();
        if (tvTimerAction != null) tvTimerAction.setText("Tiếp tục");
        if (btnTimerToggle != null)
            btnTimerToggle.setBackgroundColor(Color.parseColor("#CC0000"));
    }

    private void resetTimer() {
        cancelTimer();
        remainingSeconds = timerSeconds;
        resetTimerDisplay();
    }

    private void cancelTimer() {
        timerRunning = false;
        if (activeTimer != null) { activeTimer.cancel(); activeTimer = null; }
    }

    private void resetTimerDisplay() {
        updateTimerDisplay(timerSeconds);
        if (tvTimerAction != null) tvTimerAction.setText("Bắt đầu");
        if (btnTimerToggle != null)
            btnTimerToggle.setBackgroundColor(Color.parseColor("#CC0000"));
        if (tvTimer != null) tvTimer.setTextColor(Color.BLACK);
    }

    private void updateTimerDisplay(int seconds) {
        if (tvTimer == null) return;
        int h = seconds / 3600, m = (seconds % 3600) / 60, s = seconds % 60;
        tvTimer.setText(h > 0
            ? String.format(Locale.getDefault(), "%02d:%02d:%02d", h, m, s)
            : String.format(Locale.getDefault(), "%02d:%02d", m, s));
    }

    @Override
    protected void onDestroy() {
        super.onDestroy();
        cancelTimer();
    }
}
