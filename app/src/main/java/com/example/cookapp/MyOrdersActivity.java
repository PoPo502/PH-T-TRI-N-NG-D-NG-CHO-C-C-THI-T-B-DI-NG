package com.example.cookapp;

import android.content.Intent;
import android.graphics.Color;
import android.os.Bundle;
import android.view.LayoutInflater;
import android.view.View;
import android.view.ViewGroup;
import android.widget.ImageView;
import android.widget.TextView;
import androidx.annotation.NonNull;
import androidx.appcompat.app.AppCompatActivity;
import androidx.recyclerview.widget.LinearLayoutManager;
import androidx.recyclerview.widget.RecyclerView;
import com.example.cookapp.data.local.AppDatabase;
import com.example.cookapp.data.local.entity.OrderEntity;
import com.example.cookapp.SessionManager;
import java.text.SimpleDateFormat;
import java.util.Date;
import java.util.List;
import java.util.Locale;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

public class MyOrdersActivity extends AppCompatActivity {

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        setContentView(R.layout.activity_my_orders);

        ImageView ivBack = findViewById(R.id.iv_back);
        if (ivBack != null) ivBack.setOnClickListener(v -> finish());
    }

    @Override
    protected void onResume() {
        super.onResume();
        loadOrders();
    }

    private void loadOrders() {
        RecyclerView rv = findViewById(R.id.rv_orders);
        TextView tvEmpty = findViewById(R.id.tv_empty_orders);
        if (rv == null) return;

        SessionManager session = new SessionManager(this);
        int userId = session.getUserId();

        ExecutorService ex = Executors.newSingleThreadExecutor();
        ex.execute(() -> {
            AppDatabase db = AppDatabase.getDatabase(this);
            List<OrderEntity> orders = userId != -1
                    ? db.orderDao().getOrdersByUser(userId)
                    : db.orderDao().getAllOrders(); // fallback

            runOnUiThread(() -> {
                if (orders.isEmpty()) {
                    rv.setVisibility(View.GONE);
                    if (tvEmpty != null) tvEmpty.setVisibility(View.VISIBLE);
                } else {
                    if (tvEmpty != null) tvEmpty.setVisibility(View.GONE);
                    rv.setVisibility(View.VISIBLE);
                    rv.setLayoutManager(new LinearLayoutManager(this));
                    rv.setAdapter(new OrderAdapter(orders));
                }
            });
        });
    }

    // ── Inner Adapter ───────────────────────────────────────────────────────
    private class OrderAdapter extends RecyclerView.Adapter<OrderAdapter.VH> {
        private final List<OrderEntity> list;

        OrderAdapter(List<OrderEntity> list) {
            this.list = list;
        }

        @NonNull
        @Override
        public VH onCreateViewHolder(@NonNull ViewGroup parent, int type) {
            View v = LayoutInflater.from(parent.getContext())
                    .inflate(R.layout.item_order, parent, false);
            return new VH(v);
        }

        @Override
        public void onBindViewHolder(@NonNull VH h, int pos) {
            OrderEntity o = list.get(pos);
            h.tvOrderId.setText("Đơn #" + o.id);

            String status = o.status != null ? o.status : "Chờ xác nhận";
            h.tvStatus.setText(status);
            h.tvStatus.setBackgroundTintList(
                    android.content.res.ColorStateList.valueOf(getStatusColor(status)));

            h.tvItems.setText(o.itemsSummary != null ? o.itemsSummary : "–");
            h.tvAddress.setText(o.address != null ? o.address : "–");
            long finalTotal = o.totalPrice + o.shippingFee;
            h.tvTotal.setText(formatPrice(finalTotal));
            String dateStr = new SimpleDateFormat("dd/MM/yyyy HH:mm", Locale.getDefault())
                    .format(new Date(o.createdAt));
            h.tvDate.setText(dateStr);

            // Click → OrderDetailActivity
            h.itemView.setOnClickListener(v -> {
                Intent intent = new Intent(MyOrdersActivity.this, OrderDetailActivity.class);
                intent.putExtra("order_id", o.id);
                startActivity(intent);
            });
        }

        @Override
        public int getItemCount() {
            return list.size();
        }

        class VH extends RecyclerView.ViewHolder {
            TextView tvOrderId, tvStatus, tvItems, tvAddress, tvTotal, tvDate;

            VH(View v) {
                super(v);
                tvOrderId  = v.findViewById(R.id.tv_order_id);
                tvStatus   = v.findViewById(R.id.tv_order_status);
                tvItems    = v.findViewById(R.id.tv_order_items);
                tvAddress  = v.findViewById(R.id.tv_order_address);
                tvTotal    = v.findViewById(R.id.tv_order_total);
                tvDate     = v.findViewById(R.id.tv_order_date);
            }
        }

        private String formatPrice(long amount) {
            return String.format("%,d đ", amount).replace(',', '.');
        }

        private int getStatusColor(String status) {
            if (status == null) return Color.parseColor("#FFA726");
            switch (status) {
                case "Chờ xác nhận":   return Color.parseColor("#FFA726"); // amber
                case "Đang xử lý":    return Color.parseColor("#42A5F5"); // blue
                case "Đang giao hàng": return Color.parseColor("#FF7043"); // orange
                case "Đã giao":       return Color.parseColor("#66BB6A"); // green
                case "Đã hủy":        return Color.parseColor("#9E9E9E"); // grey
                default:              return Color.parseColor("#FFA726");
            }
        }
    }
}
