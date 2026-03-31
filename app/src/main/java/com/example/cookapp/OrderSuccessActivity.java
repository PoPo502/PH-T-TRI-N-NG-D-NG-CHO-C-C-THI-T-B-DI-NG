package com.example.cookapp;

import android.content.Intent;
import android.os.Bundle;
import android.widget.LinearLayout;
import androidx.activity.EdgeToEdge;
import androidx.appcompat.app.AppCompatActivity;
import androidx.core.view.ViewCompat;
import androidx.core.view.WindowInsetsCompat;

public class OrderSuccessActivity extends AppCompatActivity {
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        EdgeToEdge.enable(this);
        setContentView(R.layout.activity_order_success);

        ViewCompat.setOnApplyWindowInsetsListener(findViewById(R.id.main), (v, insets) -> {
            androidx.core.graphics.Insets systemBars = insets.getInsets(WindowInsetsCompat.Type.systemBars());
            v.setPadding(v.getPaddingLeft(), systemBars.top, v.getPaddingRight(), systemBars.bottom);
            return insets;
        });

        // Display real order id passed from CheckoutActivity
        int orderId = getIntent().getIntExtra("order_id", 0);
        long orderTotal = getIntent().getLongExtra("order_total", 0);
        android.widget.TextView tvOrderCode = findViewById(R.id.tv_order_code);
        if (tvOrderCode != null) {
            tvOrderCode.setText("Mã đơn hàng: #" + orderId);
        }

        LinearLayout btnHome = findViewById(R.id.btn_home);
        if (btnHome != null) {
            btnHome.setOnClickListener(v -> {
                Intent intent = new Intent(OrderSuccessActivity.this, MainActivity.class);
                intent.setFlags(Intent.FLAG_ACTIVITY_CLEAR_TOP | Intent.FLAG_ACTIVITY_NEW_TASK);
                startActivity(intent);
                finish();
            });
        }

        LinearLayout btnTrackOrder = findViewById(R.id.btn_track_order);
        if (btnTrackOrder != null) {
            btnTrackOrder.setOnClickListener(v ->
                startActivity(new Intent(OrderSuccessActivity.this, MyOrdersActivity.class)));
        }

        LinearLayout btnContinueShopping = findViewById(R.id.btn_continue_shopping);
        if (btnContinueShopping != null) {
            btnContinueShopping.setOnClickListener(v -> {
                Intent intent = new Intent(OrderSuccessActivity.this, ShopActivity.class);
                intent.setFlags(Intent.FLAG_ACTIVITY_CLEAR_TOP);
                startActivity(intent);
                finish();
            });
        }
    }
}
