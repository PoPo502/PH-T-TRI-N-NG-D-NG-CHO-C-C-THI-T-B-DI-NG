package com.example.cookapp;

import android.content.Intent;
import android.graphics.Color;
import android.graphics.Typeface;
import android.os.Bundle;
import android.view.View;
import android.widget.CheckBox;
import android.widget.FrameLayout;
import android.widget.ImageView;
import android.widget.LinearLayout;
import android.widget.ScrollView;
import android.widget.TextView;
import androidx.activity.EdgeToEdge;
import androidx.appcompat.app.AppCompatActivity;
import androidx.core.view.ViewCompat;
import androidx.core.view.WindowInsetsCompat;
import com.example.cookapp.data.local.AppDatabase;
import com.example.cookapp.data.local.entity.ShoppingListItemEntity;
import com.google.android.material.bottomnavigation.BottomNavigationView;

import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;

public class ShopActivity extends AppCompatActivity {

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        EdgeToEdge.enable(this);
        setContentView(R.layout.activity_shop);

        // Dùng rv_products làm container chính (đổi sang ScrollView nếu cần)
        View rvProducts = findViewById(R.id.rv_products);
        if (rvProducts != null) {
            ViewCompat.setOnApplyWindowInsetsListener(rvProducts, (v, insets) -> {
                androidx.core.graphics.Insets sb = insets.getInsets(WindowInsetsCompat.Type.systemBars());
                v.setPadding(v.getPaddingLeft(), v.getPaddingTop(), v.getPaddingRight(), sb.bottom);
                return insets;
            });
        }

        ImageView ivBack = findViewById(R.id.iv_back);
        if (ivBack != null) ivBack.setOnClickListener(v -> finish());

        BottomNavigationView bottomNav = findViewById(R.id.bottom_nav);
        if (bottomNav != null) {
            bottomNav.setSelectedItemId(R.id.nav_shop);
            bottomNav.setOnItemSelectedListener(item -> {
                int id = item.getItemId();
                if (id == R.id.nav_recipe) {
                    startActivity(new Intent(this, MainActivity.class));
                    overridePendingTransition(0, 0); finish(); return true;
                } else if (id == R.id.nav_fav) {
                    startActivity(new Intent(this, FavoritesActivity.class));
                    overridePendingTransition(0, 0); finish(); return true;
                } else if (id == R.id.nav_settings) {
                    startActivity(new Intent(this, SettingsActivity.class));
                    overridePendingTransition(0, 0); finish(); return true;
                } else if (id == R.id.nav_shop) { return true; }
                return false;
            });
        }

        FrameLayout btnCart = findViewById(R.id.btn_cart);
        if (btnCart != null) btnCart.setOnClickListener(v ->
            startActivity(new Intent(this, CartActivity.class)));

        LinearLayout btnNearbyStores = findViewById(R.id.btn_nearby_stores);
        if (btnNearbyStores != null) btnNearbyStores.setOnClickListener(v ->
            startActivity(new Intent(this, NearbyStoresActivity.class)));

        loadShoppingList();
    }

    private void loadShoppingList() {
        ExecutorService executor = Executors.newSingleThreadExecutor();
        executor.execute(() -> {
            AppDatabase db = AppDatabase.getDatabase(this);
            List<ShoppingListItemEntity> all = db.shoppingDao().getActiveShoppingItems();

            // Tách 2 danh sách
            List<ShoppingListItemEntity> needToBuy = new ArrayList<>();
            List<ShoppingListItemEntity> alreadyBought = new ArrayList<>();
            if (all != null) {
                for (ShoppingListItemEntity item : all) {
                    if (item.checked) alreadyBought.add(item);
                    else needToBuy.add(item);
                }
            }

            runOnUiThread(() -> renderShoppingList(needToBuy, alreadyBought));
        });
    }

    private void renderShoppingList(List<ShoppingListItemEntity> needToBuy,
                                    List<ShoppingListItemEntity> alreadyBought) {
        // Dùng RecyclerView như LinearLayout container bằng cách thay bằng ScrollView+LinearLayout
        // Thay nội dung rv_products bằng layout động
        androidx.recyclerview.widget.RecyclerView rv = findViewById(R.id.rv_products);
        if (rv == null) return;

        // Tạo LinearLayout để render 2 section
        LinearLayout container = new LinearLayout(this);
        container.setOrientation(LinearLayout.VERTICAL);
        container.setPadding(32, 16, 32, 32);

        // ── Section 1: CẦN MUA ──
        addSectionHeader(container, "🛒 Cần mua (" + needToBuy.size() + " mặt hàng)", "#BF6A02");
        if (needToBuy.isEmpty()) {
            addEmptyNote(container, "Không có mặt hàng nào cần mua.");
        } else {
            for (ShoppingListItemEntity item : needToBuy) {
                addShoppingRow(container, item, false);
            }
        }

        // Khoảng cách giữa 2 section
        View spacer = new View(this);
        spacer.setLayoutParams(new LinearLayout.LayoutParams(LinearLayout.LayoutParams.MATCH_PARENT, 32));
        container.addView(spacer);

        // ── Section 2: ĐÃ MUA ──
        addSectionHeader(container, "✅ Đã mua (" + alreadyBought.size() + " mặt hàng)", "#388E3C");
        if (alreadyBought.isEmpty()) {
            addEmptyNote(container, "Chưa hoàn thành mặt hàng nào.");
        } else {
            for (ShoppingListItemEntity item : alreadyBought) {
                addShoppingRow(container, item, true);
            }
        }

        // Đặt container vào ScrollView và thay thế rv
        ScrollView sv = new ScrollView(this);
        sv.setLayoutParams(rv.getLayoutParams());
        sv.addView(container);

        // Thay thế rv trong parent
        if (rv.getParent() instanceof android.view.ViewGroup parent) {
            int index = parent.indexOfChild(rv);
            parent.removeView(rv);
            parent.addView(sv, index);
        }
    }

    private void addSectionHeader(LinearLayout parent, String title, String colorHex) {
        TextView tv = new TextView(this);
        tv.setText(title);
        tv.setTextSize(16f);
        tv.setTypeface(null, Typeface.BOLD);
        tv.setTextColor(Color.parseColor(colorHex));
        LinearLayout.LayoutParams lp = new LinearLayout.LayoutParams(
            LinearLayout.LayoutParams.MATCH_PARENT, LinearLayout.LayoutParams.WRAP_CONTENT);
        lp.setMargins(0, 16, 0, 12);
        tv.setLayoutParams(lp);
        parent.addView(tv);

        // Đường kẻ dưới tiêu đề
        View line = new View(this);
        line.setBackgroundColor(Color.parseColor(colorHex));
        line.setAlpha(0.3f);
        line.setLayoutParams(new LinearLayout.LayoutParams(LinearLayout.LayoutParams.MATCH_PARENT, 2));
        parent.addView(line);
    }

    private void addShoppingRow(LinearLayout parent, ShoppingListItemEntity item, boolean isDone) {
        LinearLayout row = new LinearLayout(this);
        row.setOrientation(LinearLayout.HORIZONTAL);
        row.setPadding(16, 14, 16, 14);
        row.setBackgroundColor(isDone ? Color.parseColor("#F5F5F5") : Color.WHITE);

        // Tên nguyên liệu
        TextView tvName = new TextView(this);
        String qty = (item.quantity == (int) item.quantity)
            ? (int) item.quantity + " " + item.unit
            : item.quantity + " " + item.unit;
        tvName.setText(item.ingredient_name);
        tvName.setTextSize(15f);
        tvName.setTextColor(isDone ? Color.parseColor("#9E9E9E") : Color.BLACK);
        if (isDone) tvName.setPaintFlags(tvName.getPaintFlags() | android.graphics.Paint.STRIKE_THRU_TEXT_FLAG);
        tvName.setTypeface(null, isDone ? Typeface.NORMAL : Typeface.BOLD);
        tvName.setLayoutParams(new LinearLayout.LayoutParams(0, LinearLayout.LayoutParams.WRAP_CONTENT, 1f));

        // Số lượng
        TextView tvQty = new TextView(this);
        tvQty.setText(qty);
        tvQty.setTextSize(14f);
        tvQty.setTextColor(Color.parseColor(isDone ? "#BDBDBD" : "#BF6A02"));

        row.addView(tvName);
        row.addView(tvQty);
        parent.addView(row);

        // Divider
        View div = new View(this);
        div.setBackgroundColor(Color.parseColor("#F0F0F0"));
        div.setLayoutParams(new LinearLayout.LayoutParams(LinearLayout.LayoutParams.MATCH_PARENT, 1));
        parent.addView(div);
    }

    private void addEmptyNote(LinearLayout parent, String msg) {
        TextView tv = new TextView(this);
        tv.setText(msg);
        tv.setTextSize(14f);
        tv.setTextColor(Color.parseColor("#9E9E9E"));
        tv.setPadding(8, 8, 8, 8);
        parent.addView(tv);
    }
}
