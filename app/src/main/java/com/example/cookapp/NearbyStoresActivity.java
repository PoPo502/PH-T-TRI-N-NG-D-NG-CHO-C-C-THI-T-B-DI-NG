package com.example.cookapp;

import android.os.Bundle;
import android.widget.ImageView;
import androidx.activity.EdgeToEdge;
import androidx.appcompat.app.AppCompatActivity;
import androidx.core.view.ViewCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.recyclerview.widget.LinearLayoutManager;
import androidx.recyclerview.widget.RecyclerView;
import java.util.Arrays;
import java.util.List;

public class NearbyStoresActivity extends AppCompatActivity {

    private RecyclerView rvStores;
    private StoreAdapter adapter;

    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        EdgeToEdge.enable(this);
        setContentView(R.layout.activity_nearby_stores);

        ViewCompat.setOnApplyWindowInsetsListener(findViewById(R.id.main), (v, insets) -> {
            androidx.core.graphics.Insets systemBars = insets.getInsets(WindowInsetsCompat.Type.systemBars());
            v.setPadding(v.getPaddingLeft(), systemBars.top, v.getPaddingRight(), systemBars.bottom);
            return insets;
        });

        ImageView ivBack = findViewById(R.id.iv_back);
        if (ivBack != null) {
            ivBack.setOnClickListener(v -> finish());
        }

        rvStores = findViewById(R.id.rv_stores);
        rvStores.setLayoutManager(new LinearLayoutManager(this));

        List<Store> stores = Arrays.asList(
            new Store("1", "Siêu thị Go! Hà Nội", "Siêu thị", "0.4 km", "Số 5 Lê Duẩn, Hai Bà Trưng, Hà Nội", true, 4.5),
            new Store("2", "Co.opmart Lý Thường Kiệt", "Siêu thị", "0.8 km", "62 Lý Thường Kiệt, Hoàn Kiếm, Hà Nội", true, 4.3),
            new Store("3", "Chợ Hôm - Đức Viên", "Chợ truyền thống", "1.1 km", "Phố Huế, Hai Bà Trưng, Hà Nội", true, 4.1),
            new Store("4", "WinMart+ Trần Hưng Đạo", "Cửa hàng tiện lợi", "1.4 km", "83 Trần Hưng Đạo, Hoàn Kiếm, Hà Nội", false, 3.9),
            new Store("5", "Bách Hóa Xanh Bạch Mai", "Cửa hàng tiện lợi", "1.7 km", "128 Bạch Mai, Hai Bà Trưng, Hà Nội", true, 4.2)
        );

        adapter = new StoreAdapter(stores);
        rvStores.setAdapter(adapter);
    }
}
