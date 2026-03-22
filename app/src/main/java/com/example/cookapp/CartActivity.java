package com.example.cookapp;

import android.content.Intent;
import android.os.Bundle;
import android.view.View;
import android.widget.ImageView;
import android.widget.LinearLayout;
import android.widget.TextView;
import androidx.activity.EdgeToEdge;
import androidx.appcompat.app.AppCompatActivity;
import androidx.core.view.ViewCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.recyclerview.widget.LinearLayoutManager;
import androidx.recyclerview.widget.RecyclerView;
import com.google.android.material.bottomnavigation.BottomNavigationView;
import java.text.DecimalFormat;
import java.util.ArrayList;
import java.util.List;

public class CartActivity extends AppCompatActivity {

    private RecyclerView rvCart;
    private CartAdapter adapter;
    private TextView tvTotalPrice;
    private TextView tvCheckoutPrice;
    private LinearLayout totalContainer;
    private LinearLayout checkoutBar;

    private DecimalFormat formatter = new DecimalFormat("#,###");

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        EdgeToEdge.enable(this);
        setContentView(R.layout.activity_cart);

        ViewCompat.setOnApplyWindowInsetsListener(findViewById(R.id.header_container), (v, insets) -> {
            androidx.core.graphics.Insets systemBars = insets.getInsets(WindowInsetsCompat.Type.systemBars());
            v.setPadding(v.getPaddingLeft(), systemBars.top, v.getPaddingRight(), v.getPaddingBottom());
            return insets;
        });

        ImageView ivBack = findViewById(R.id.iv_back);
        if (ivBack != null) {
            ivBack.setOnClickListener(v -> finish());
        }

        BottomNavigationView bottomNav = findViewById(R.id.bottom_nav);
        if (bottomNav != null) {
            bottomNav.setSelectedItemId(R.id.nav_shop);
        }

        rvCart = findViewById(R.id.rv_cart);
        rvCart.setLayoutManager(new LinearLayoutManager(this));

        tvTotalPrice = findViewById(R.id.tv_total_price);
        tvCheckoutPrice = findViewById(R.id.tv_checkout_price);
        totalContainer = findViewById(R.id.total_container);
        checkoutBar = findViewById(R.id.checkout_bar);

        List<CartItem> initialCart = new ArrayList<>();
        initialCart.add(new CartItem("1", "Nguyên liệu 1", 35000, 2));
        initialCart.add(new CartItem("2", "Nguyên liệu 3", 36000, 2));
        initialCart.add(new CartItem("3", "Nguyên liệu E", 35000, 2));
        initialCart.add(new CartItem("4", "Nguyên liệu N", 250000, 2));
        initialCart.add(new CartItem("5", "Nguyên liệu A", 20000, 2));

        adapter = new CartAdapter(initialCart, this::updateTotals);
        rvCart.setAdapter(adapter);

        if (checkoutBar != null) {
            checkoutBar.setOnClickListener(v -> startActivity(new Intent(CartActivity.this, CheckoutActivity.class)));
        }

        updateTotals();
    }

    private void updateTotals() {
        if (adapter == null) return;
        List<CartItem> items = adapter.getItems();
        long total = 0;
        for (CartItem item : items) {
            total += (long) item.getPrice() * item.getQty();
        }

        if (items.isEmpty()) {
            if (totalContainer != null) totalContainer.setVisibility(View.GONE);
            if (checkoutBar != null) checkoutBar.setVisibility(View.GONE);
        } else {
            if (totalContainer != null) totalContainer.setVisibility(View.VISIBLE);
            if (checkoutBar != null) checkoutBar.setVisibility(View.VISIBLE);

            String formatted = formatter.format(total).replace(",", ".");
            if (tvTotalPrice != null) tvTotalPrice.setText(formatted);
            if (tvCheckoutPrice != null) tvCheckoutPrice.setText(formatted + " đ");
        }
    }
}
