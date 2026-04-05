package com.example.cookapp;

import android.content.Intent;
import android.os.Bundle;
import android.os.CountDownTimer;
import android.view.View;
import android.widget.ImageView;
import android.widget.LinearLayout;
import android.widget.ProgressBar;
import android.widget.TextView;
import android.widget.Toast;

import androidx.appcompat.app.AppCompatActivity;
import androidx.core.view.ViewCompat;
import androidx.core.view.WindowInsetsCompat;

import com.bumptech.glide.Glide;
// Removed OrderEntity

/**
 * Trang thanh toán chuyển khoản với đếm ngược 10 phút.
 * - Nếu user bấm "Đã thanh toán" trong 10 phút → lưu đơn → OrderSuccessActivity
 * - Nếu hết 10 phút → tự động hủy, hiện overlay "Hết thời gian"
 * - Nếu user bấm "Hủy thanh toán" → quay lại Checkout
 */
public class BankPaymentActivity extends AppCompatActivity {

    private static final long TOTAL_TIME_MS = 10 * 60 * 1000L; // 10 minutes
    private static final int  TOTAL_SECONDS = 600;

    private CountDownTimer countDownTimer;
    private boolean isPaid = false;

    // Order data passed from CheckoutActivity
    private int    userId;
    private String customerName, phone, address, note, itemsSummary;
    private long   subtotal, shippingFee;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_bank_payment);

        ViewCompat.setOnApplyWindowInsetsListener(findViewById(R.id.main), (v, insets) -> {
            androidx.core.graphics.Insets sys = insets.getInsets(WindowInsetsCompat.Type.systemBars());
            v.setPadding(v.getPaddingLeft(), sys.top, v.getPaddingRight(), sys.bottom);
            return insets;
        });

        // ── Receive order data ────────────────────────────────────────────
        userId       = getIntent().getIntExtra("user_id", -1);
        customerName = getIntent().getStringExtra("customer_name");
        phone        = getIntent().getStringExtra("phone");
        address      = getIntent().getStringExtra("address");
        note         = getIntent().getStringExtra("note");
        itemsSummary = getIntent().getStringExtra("items_summary");
        subtotal     = getIntent().getLongExtra("subtotal", 0);
        shippingFee  = getIntent().getLongExtra("shipping_fee", 25000);

        long totalAmount = subtotal + shippingFee;

        // ── Bind UI ───────────────────────────────────────────────────────
        ImageView ivBack = findViewById(R.id.iv_back);
        if (ivBack != null) ivBack.setOnClickListener(v -> onCancelPayment());

        TextView tvAmount = findViewById(R.id.tv_amount);
        if (tvAmount != null) tvAmount.setText(formatPrice(totalAmount));

        // Load VietQR image
        ImageView ivQr = findViewById(R.id.iv_qr_code);
        if (ivQr != null) {
            String url = "https://img.vietqr.io/image/970422-033999999-compact2.png?amount="
                    + totalAmount + "&addInfo=Thanh+toan+don+hang&accountName=NGUYEN+KHAC+TRI";
            Glide.with(this).load(url).into(ivQr);
        }

        // ── Buttons ───────────────────────────────────────────────────────
        LinearLayout btnConfirm = findViewById(R.id.btn_confirmed_paid);
        if (btnConfirm != null) {
            btnConfirm.setOnClickListener(v -> onConfirmPaid());
        }

        LinearLayout btnCancel = findViewById(R.id.btn_cancel_payment);
        if (btnCancel != null) {
            btnCancel.setOnClickListener(v -> onCancelPayment());
        }

        LinearLayout btnExpiredBack = findViewById(R.id.btn_expired_back);
        if (btnExpiredBack != null) {
            btnExpiredBack.setOnClickListener(v -> {
                finish();
            });
        }

        // ── Start countdown ──────────────────────────────────────────────
        startCountdown();
    }

    // ── Countdown timer ──────────────────────────────────────────────────
    private void startCountdown() {
        TextView tvCountdown = findViewById(R.id.tv_countdown);
        ProgressBar progressTimer = findViewById(R.id.progress_timer);

        countDownTimer = new CountDownTimer(TOTAL_TIME_MS, 1000) {
            @Override
            public void onTick(long millisUntilFinished) {
                int secondsLeft = (int) (millisUntilFinished / 1000);
                int minutes = secondsLeft / 60;
                int seconds = secondsLeft % 60;

                if (tvCountdown != null) {
                    tvCountdown.setText(String.format("%02d:%02d", minutes, seconds));

                    // Change color when < 2 minutes
                    if (secondsLeft <= 120) {
                        tvCountdown.setTextColor(0xFFFF0000); // pure red
                    }
                }

                if (progressTimer != null) {
                    progressTimer.setProgress(secondsLeft);

                    // Change progress color when < 2 minutes
                    if (secondsLeft <= 120) {
                        progressTimer.setProgressTintList(
                                android.content.res.ColorStateList.valueOf(0xFFFF0000));
                    }
                }
            }

            @Override
            public void onFinish() {
                if (!isPaid) {
                    onTimerExpired();
                }
            }
        };
        countDownTimer.start();
    }

    // ── User confirms payment ────────────────────────────────────────────
    private void onConfirmPaid() {
        isPaid = true;
        if (countDownTimer != null) countDownTimer.cancel();

        new Thread(() -> {

            // Sync đơn hàng lên backend
            long finalOrderId = 0;
            boolean isRemote = false;
            try {
                com.example.cookapp.api.dto.CreateOrderRequest apiOrder =
                    new com.example.cookapp.api.dto.CreateOrderRequest(
                        customerName, phone, address,
                        subtotal, shippingFee,
                        (itemsSummary == null || itemsSummary.isEmpty()) ? "Không có" : itemsSummary,
                        "Chuyển khoản",
                        (note == null || note.isEmpty()) ? null : note
                    );
                retrofit2.Response<com.example.cookapp.api.dto.OrderDto> response = com.example.cookapp.api.RetrofitClient.getClient(this)
                    .create(com.example.cookapp.api.ApiService.class)
                    .createOrder(apiOrder)
                    .execute();
                    
                if (response.isSuccessful() && response.body() != null) {
                    finalOrderId = response.body().id;
                    isRemote = true;
                }
            } catch (Exception ignored) {
                // fallback to local ID
            }

            final long passedOrderId = finalOrderId;
            final boolean passedIsRemote = isRemote;

            // Clear cart
            CartManager.getInstance(this).clearCart();

            runOnUiThread(() -> {
                if (!passedIsRemote) {
                    Toast.makeText(BankPaymentActivity.this, "Không thể kết nối máy chủ. Vui lòng thử lại sau.", Toast.LENGTH_LONG).show();
                    return;
                }
                long totalAmount = subtotal + shippingFee;
                Intent intent = new Intent(BankPaymentActivity.this, OrderSuccessActivity.class);
                intent.putExtra("order_id",       (int) passedOrderId);
                intent.putExtra("is_remote",      passedIsRemote);
                intent.putExtra("order_total",    totalAmount);
                intent.putExtra("payment_method", "Chuyển khoản");
                intent.putExtra("customer_name",  customerName);
                intent.putExtra("address",        address);
                intent.putExtra("items_summary",  itemsSummary);
                startActivity(intent);
                finish();
            });
        }).start();
    }

    // ── Timer expired ────────────────────────────────────────────────────
    private void onTimerExpired() {
        TextView tvCountdown = findViewById(R.id.tv_countdown);
        if (tvCountdown != null) tvCountdown.setText("00:00");

        ProgressBar progressTimer = findViewById(R.id.progress_timer);
        if (progressTimer != null) progressTimer.setProgress(0);

        // Show expired overlay
        LinearLayout overlay = findViewById(R.id.overlay_expired);
        if (overlay != null) {
            overlay.setVisibility(View.VISIBLE);
        }
    }

    // ── Cancel payment ───────────────────────────────────────────────────
    private void onCancelPayment() {
        if (countDownTimer != null) countDownTimer.cancel();
        Toast.makeText(this, "Đã hủy thanh toán", Toast.LENGTH_SHORT).show();
        finish();
    }

    @Override
    public void onBackPressed() {
        onCancelPayment();
    }

    @Override
    protected void onDestroy() {
        super.onDestroy();
        if (countDownTimer != null) countDownTimer.cancel();
    }

    private String formatPrice(long amount) {
        return String.format("%,d đ", amount).replace(',', '.');
    }
}
