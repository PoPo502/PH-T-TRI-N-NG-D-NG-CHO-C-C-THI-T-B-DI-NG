package com.example.cookapp;

import android.graphics.Color;
import android.os.Bundle;
import android.os.CountDownTimer;
import android.view.View;
import android.widget.ImageView;
import android.widget.LinearLayout;
import android.widget.ProgressBar;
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

    // ── Views ─────────────────────────────────────────────────────────────
    private TextView  tvStepIndicator;
    private ImageView btnPrev, btnNext;          // header circle icon buttons
    private TextView  btnBottomPrev, btnBottomNext;
    private TextView  tvTimer, tvTimerAction;
    private LinearLayout btnTimerToggle;
    private ImageView btnTimerReset;
    private TextView  tvStepHeader, tvStepInstructions;
    private ProgressBar progressBar;

    // ── Data ──────────────────────────────────────────────────────────────
    private final List<RecipeStepEntity> steps = new ArrayList<>();
    private int currentIndex = 0;

    // ── Timer ─────────────────────────────────────────────────────────────
    private CountDownTimer activeTimer;
    private int timerSeconds    = 0;
    private int remainingSeconds = 0;
    private boolean timerRunning = false;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_cooking_mode);

        // Bind views
        tvStepIndicator    = findViewById(R.id.tv_step_indicator);
        btnPrev            = findViewById(R.id.btn_prev);          // ImageView
        btnNext            = findViewById(R.id.btn_next);          // ImageView
        btnBottomPrev      = findViewById(R.id.btn_bottom_prev);
        btnBottomNext      = findViewById(R.id.btn_bottom_next);
        tvTimer            = findViewById(R.id.tv_timer);
        tvTimerAction      = findViewById(R.id.tv_timer_action);
        btnTimerToggle     = findViewById(R.id.btn_timer_toggle);
        btnTimerReset      = findViewById(R.id.btn_timer_reset);
        tvStepHeader       = findViewById(R.id.tv_step_header);
        tvStepInstructions = findViewById(R.id.tv_step_instructions);
        progressBar        = findViewById(R.id.progress_bar);

        // Header icon buttons — also serve as back on first step
        if (btnPrev != null) btnPrev.setOnClickListener(v -> {
            if (currentIndex == 0) { cancelTimer(); finish(); }
            else navigate(-1);
        });
        if (btnNext != null) btnNext.setOnClickListener(v -> navigate(+1));

        // Bottom navigation
        if (btnBottomPrev != null) btnBottomPrev.setOnClickListener(v -> navigate(-1));
        if (btnBottomNext != null) btnBottomNext.setOnClickListener(v -> navigate(+1));

        // Timer controls
        if (btnTimerToggle != null) btnTimerToggle.setOnClickListener(v -> toggleTimer());
        if (btnTimerReset  != null) btnTimerReset.setOnClickListener(v -> resetTimer());

        // Load steps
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
                if (loaded == null || loaded.isEmpty()) {
                    Toast.makeText(this, "Công thức chưa có bước nấu", Toast.LENGTH_SHORT).show();
                    finish();
                    return;
                }
                steps.clear();
                steps.addAll(loaded);
                currentIndex = 0;
                displayStep(0);
            });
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
        if (progressBar != null)
            progressBar.setProgress((index + 1) * 100 / total);

        // Timer
        timerSeconds     = step.timer_seconds;
        remainingSeconds = timerSeconds;
        resetTimerDisplay();

        updateNavButtons(index, total);
    }

    private void updateNavButtons(int index, int total) {
        boolean isFirst = (index == 0);
        boolean isLast  = (index == total - 1);

        // Header icon arrows
        // On first step: show back arrow (goes to exit); always visible
        if (btnPrev != null) {
            btnPrev.setVisibility(View.VISIBLE);
            // Show as a regular back icon on step 1, or a left-arrow for prev otherwise
            btnPrev.setAlpha(isFirst ? 0.5f : 1.0f);
        }
        if (btnNext != null)
            btnNext.setVisibility(isLast ? View.INVISIBLE : View.VISIBLE);

        // Bottom bar — prev arrow icon (compact)
        if (btnBottomPrev != null) {
            btnBottomPrev.setVisibility(isFirst ? View.GONE : View.VISIBLE);
        }
        View spacer = findViewById(R.id.btn_bottom_spacer);
        if (spacer != null) spacer.setVisibility(!isFirst ? View.VISIBLE : View.GONE);

        // Bottom next / finish button
        if (btnBottomNext != null) {
            if (isLast) {
                btnBottomNext.setText("✓  Hoàn thành");
                btnBottomNext.setOnClickListener(v -> {
                    cancelTimer();
                    Toast.makeText(this, "Chúc mừng! Món ăn đã hoàn thành 🎉", Toast.LENGTH_LONG).show();
                    finish();
                });
            } else {
                btnBottomNext.setText("Bước tiếp  →");
                btnBottomNext.setOnClickListener(v -> navigate(+1));
            }
        }
    }

    // ─────────────────────────────────────────────────────────────────────
    //  Timer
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
        if (btnTimerToggle != null) btnTimerToggle.setBackgroundColor(Color.parseColor("#757575"));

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
            btnTimerToggle.setBackgroundColor(Color.parseColor("#BF6A02"));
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
            btnTimerToggle.setBackgroundColor(Color.parseColor("#BF0502"));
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
