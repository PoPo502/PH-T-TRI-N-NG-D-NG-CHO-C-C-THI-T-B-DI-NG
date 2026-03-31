package com.example.cookapp;

import android.content.Intent;
import android.os.Bundle;
import android.text.TextUtils;
import android.widget.EditText;
import android.widget.ImageView;
import android.widget.LinearLayout;
import android.widget.TextView;
import android.widget.Toast;
import androidx.activity.EdgeToEdge;
import androidx.appcompat.app.AppCompatActivity;
import androidx.core.view.ViewCompat;
import androidx.core.view.WindowInsetsCompat;
import com.example.cookapp.data.local.AppDatabase;
import com.example.cookapp.data.local.entity.OrderEntity;
import java.util.List;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

public class CheckoutActivity extends AppCompatActivity {

    private static final long SHIPPING_FEE = 15_000L;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        EdgeToEdge.enable(this);
        setContentView(R.layout.activity_checkout);

        ViewCompat.setOnApplyWindowInsetsListener(findViewById(R.id.main), (v, insets) -> {
            androidx.core.graphics.Insets systemBars = insets.getInsets(WindowInsetsCompat.Type.systemBars());
            v.setPadding(v.getPaddingLeft(), systemBars.top, v.getPaddingRight(), systemBars.bottom);
            return insets;
        });

        ImageView ivBack = findViewById(R.id.iv_back);
        if (ivBack != null) ivBack.setOnClickListener(v -> finish());

        // ─── Calculate real cart totals ──────────────────────────────────
        List<CartItem> cartItems = CartManager.getInstance().getCartItems();
        long subtotal = 0;
        StringBuilder itemsSummaryBuilder = new StringBuilder();
        for (CartItem item : cartItems) {
            subtotal += (long) item.getPrice() * item.getQty();
            if (itemsSummaryBuilder.length() > 0) itemsSummaryBuilder.append(", ");
            itemsSummaryBuilder.append(item.getName()).append(" x").append(item.getQty());
        }
        long total = subtotal + SHIPPING_FEE;
        final String itemsSummary = itemsSummaryBuilder.toString();

        // ─── Bind totals to UI ───────────────────────────────────────────
        TextView tvSubtotal = findViewById(R.id.tv_subtotal);
        TextView tvTotal    = findViewById(R.id.tv_total);
        TextView tvBtnTotal = findViewById(R.id.tv_btn_total);
        if (tvSubtotal != null) tvSubtotal.setText(formatPrice(subtotal));
        if (tvTotal    != null) tvTotal.setText(formatPrice(total));
        if (tvBtnTotal != null) tvBtnTotal.setText(" \u00b7 " + formatPrice(total));

        final long finalSubtotal = subtotal;
        final long finalTotal    = total;

        // ─── Checkout button ─────────────────────────────────────────────
        LinearLayout btnConfirm = findViewById(R.id.btn_confirm);
        EditText etName    = findViewById(R.id.et_name);
        EditText etPhone   = findViewById(R.id.et_phone);
        EditText etAddress = findViewById(R.id.et_address);

        if (btnConfirm != null) {
            btnConfirm.setOnClickListener(v -> {
                String name    = etName    != null ? etName.getText().toString().trim()    : "";
                String phone   = etPhone   != null ? etPhone.getText().toString().trim()   : "";
                String address = etAddress != null ? etAddress.getText().toString().trim() : "";

                if (TextUtils.isEmpty(name)) {
                    Toast.makeText(this, "Vui lòng nhập họ tên!", Toast.LENGTH_SHORT).show();
                    return;
                }
                if (TextUtils.isEmpty(phone)) {
                    Toast.makeText(this, "Vui lòng nhập số điện thoại!", Toast.LENGTH_SHORT).show();
                    return;
                }
                if (TextUtils.isEmpty(address)) {
                    Toast.makeText(this, "Vui lòng nhập địa chỉ giao hàng!", Toast.LENGTH_SHORT).show();
                    return;
                }

                ExecutorService ex = Executors.newSingleThreadExecutor();
                ex.execute(() -> {
                    AppDatabase db = AppDatabase.getDatabase(this);
                    OrderEntity order = new OrderEntity();
                    order.user_id      = new SessionManager(this).getUserId();
                    order.customerName = name;
                    order.phone        = phone;
                    order.address      = address;
                    order.totalPrice   = finalSubtotal;
                    order.shippingFee  = SHIPPING_FEE;
                    order.itemsSummary = itemsSummary.isEmpty() ? "Không có" : itemsSummary;
                    order.status       = "Đang giao hàng";
                    order.createdAt    = System.currentTimeMillis();
                    long orderId       = db.orderDao().insertOrder(order);

                    // Clear cart after placing order
                    CartManager.getInstance().clearCart();

                    runOnUiThread(() -> {
                        Intent intent = new Intent(CheckoutActivity.this, OrderSuccessActivity.class);
                        intent.putExtra("order_id", (int) orderId);
                        intent.putExtra("order_total", finalTotal);
                        startActivity(intent);
                        finish();
                    });
                });
            });
        }
    }

    private String formatPrice(long amount) {
        return String.format("%,d đ", amount).replace(',', '.');
    }
}
