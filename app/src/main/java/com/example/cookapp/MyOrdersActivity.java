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

        com.example.cookapp.api.ApiService api = com.example.cookapp.api.RetrofitClient.getClient(this).create(com.example.cookapp.api.ApiService.class);
        api.getOrders().enqueue(new retrofit2.Callback<List<com.example.cookapp.api.dto.OrderDto>>() {
            @Override
            public void onResponse(retrofit2.Call<List<com.example.cookapp.api.dto.OrderDto>> call, retrofit2.Response<List<com.example.cookapp.api.dto.OrderDto>> response) {
                if (response.isSuccessful() && response.body() != null) {
                    List<com.example.cookapp.api.dto.OrderDto> orders = response.body();
                    if (orders.isEmpty()) {
                        rv.setVisibility(View.GONE);
                        if (tvEmpty != null) {
                            tvEmpty.setText("Chưa có đơn hàng nào.");
                            tvEmpty.setVisibility(View.VISIBLE);
                        }
                    } else {
                        if (tvEmpty != null) tvEmpty.setVisibility(View.GONE);
                        rv.setVisibility(View.VISIBLE);
                        rv.setLayoutManager(new LinearLayoutManager(MyOrdersActivity.this));
                        rv.setAdapter(new OrderAdapter(orders));
                    }
                } else {
                    showError(rv, tvEmpty);
                }
            }
            @Override
            public void onFailure(retrofit2.Call<List<com.example.cookapp.api.dto.OrderDto>> call, Throwable t) {
                showError(rv, tvEmpty);
            }
        });
    }

    private void showError(RecyclerView rv, TextView tvEmpty) {
        if (rv != null) rv.setVisibility(View.GONE);
        if (tvEmpty != null) {
            tvEmpty.setText("Không thể tải đơn hàng. Vui lòng kiểm tra kết nối mạng.");
            tvEmpty.setVisibility(View.VISIBLE);
        }
    }

    // ── Remote Adapter ───────────────────────────────────────────────────────
    private class OrderAdapter extends RecyclerView.Adapter<OrderAdapter.VH> {
        private final List<com.example.cookapp.api.dto.OrderDto> list;

        OrderAdapter(List<com.example.cookapp.api.dto.OrderDto> list) {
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
            com.example.cookapp.api.dto.OrderDto o = list.get(pos);
            h.tvOrderId.setText("Đơn #" + o.id);

            String status = o.status != null ? o.status : "Chờ xác nhận";
            h.tvStatus.setText(status);
            h.tvStatus.setBackgroundTintList(
                    android.content.res.ColorStateList.valueOf(getStatusColor(status)));

            h.tvItems.setText(o.itemsSummary != null ? o.itemsSummary : "–");
            h.tvAddress.setText(o.address != null ? o.address : "–");
            long finalTotal = o.totalPrice + o.shippingFee;
            h.tvTotal.setText(formatPrice(finalTotal));
            
            String dateStr;
            try {
                SimpleDateFormat in = new SimpleDateFormat("yyyy-MM-dd'T'HH:mm:ss", Locale.US);
                Date d = in.parse(o.createdAt.replace(".000Z", ""));
                dateStr = new SimpleDateFormat("dd/MM/yyyy HH:mm", Locale.getDefault()).format(d);
            } catch (Exception e) {
                dateStr = o.createdAt;
            }
            h.tvDate.setText(dateStr);

            h.itemView.setOnClickListener(v -> {
                Intent intent = new Intent(MyOrdersActivity.this, OrderDetailActivity.class);
                intent.putExtra("order_id", o.id);
                intent.putExtra("is_remote", true);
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
                case "Đang giao":      return Color.parseColor("#42A5F5"); // blue
                case "Đang giao hàng": return Color.parseColor("#FF7043"); // orange
                case "Đã giao":        return Color.parseColor("#66BB6A"); // green
                case "Hoàn thành":     return Color.parseColor("#66BB6A"); // green
                case "Đã hủy":         return Color.parseColor("#EF5350"); // grey
                default:               return Color.parseColor("#FFA726");
            }
        }
    }
}
