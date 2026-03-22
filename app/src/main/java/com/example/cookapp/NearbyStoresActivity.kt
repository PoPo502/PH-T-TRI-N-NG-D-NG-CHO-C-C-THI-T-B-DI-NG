package com.example.cookapp

import android.os.Bundle
import android.widget.ImageView
import androidx.activity.enableEdgeToEdge
import androidx.appcompat.app.AppCompatActivity
import androidx.core.view.ViewCompat
import androidx.core.view.WindowInsetsCompat
import androidx.recyclerview.widget.LinearLayoutManager
import androidx.recyclerview.widget.RecyclerView

class NearbyStoresActivity : AppCompatActivity() {

    private lateinit var rvStores: RecyclerView
    private lateinit var adapter: StoreAdapter

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()
        setContentView(R.layout.activity_nearby_stores)

        ViewCompat.setOnApplyWindowInsetsListener(findViewById(R.id.main)) { v, insets ->
            val systemBars = insets.getInsets(WindowInsetsCompat.Type.systemBars())
            v.setPadding(v.paddingLeft, systemBars.top, v.paddingRight, systemBars.bottom)
            insets
        }

        findViewById<ImageView>(R.id.iv_back).setOnClickListener {
            finish()
        }

        rvStores = findViewById(R.id.rv_stores)
        rvStores.layoutManager = LinearLayoutManager(this)

        val stores = listOf(
            Store("1", "Siêu thị Go! Hà Nội", "Siêu thị", "0.4 km", "Số 5 Lê Duẩn, Hai Bà Trưng, Hà Nội", true, 4.5),
            Store("2", "Co.opmart Lý Thường Kiệt", "Siêu thị", "0.8 km", "62 Lý Thường Kiệt, Hoàn Kiếm, Hà Nội", true, 4.3),
            Store("3", "Chợ Hôm - Đức Viên", "Chợ truyền thống", "1.1 km", "Phố Huế, Hai Bà Trưng, Hà Nội", true, 4.1),
            Store("4", "WinMart+ Trần Hưng Đạo", "Cửa hàng tiện lợi", "1.4 km", "83 Trần Hưng Đạo, Hoàn Kiếm, Hà Nội", false, 3.9),
            Store("5", "Bách Hóa Xanh Bạch Mai", "Cửa hàng tiện lợi", "1.7 km", "128 Bạch Mai, Hai Bà Trưng, Hà Nội", true, 4.2)
        )

        adapter = StoreAdapter(stores)
        rvStores.adapter = adapter
    }
}
