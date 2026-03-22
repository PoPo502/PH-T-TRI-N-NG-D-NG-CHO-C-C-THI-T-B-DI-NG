package com.example.cookapp

import android.content.Intent
import android.os.Bundle
import android.view.View
import android.widget.ImageView
import android.widget.LinearLayout
import android.widget.TextView
import androidx.activity.enableEdgeToEdge
import androidx.appcompat.app.AppCompatActivity
import androidx.core.view.ViewCompat
import androidx.core.view.WindowInsetsCompat
import androidx.recyclerview.widget.LinearLayoutManager
import androidx.recyclerview.widget.RecyclerView
import com.google.android.material.bottomnavigation.BottomNavigationView
import java.text.DecimalFormat

class CartActivity : AppCompatActivity() {

    private lateinit var rvCart: RecyclerView
    private lateinit var adapter: CartAdapter
    private lateinit var tvTotalPrice: TextView
    private lateinit var tvCheckoutPrice: TextView
    private lateinit var totalContainer: LinearLayout
    private lateinit var checkoutBar: LinearLayout

    private val formatter = DecimalFormat("#,###")

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()
        setContentView(R.layout.activity_cart)

        ViewCompat.setOnApplyWindowInsetsListener(findViewById(R.id.header_container)) { v, insets ->
            val systemBars = insets.getInsets(WindowInsetsCompat.Type.systemBars())
            v.setPadding(v.paddingLeft, systemBars.top, v.paddingRight, v.paddingBottom)
            insets
        }

        findViewById<ImageView>(R.id.iv_back).setOnClickListener {
            finish()
        }

        val bottomNav = findViewById<BottomNavigationView>(R.id.bottom_nav)
        if (bottomNav != null) {
            bottomNav.selectedItemId = R.id.nav_shop
        }

        rvCart = findViewById(R.id.rv_cart)
        rvCart.layoutManager = LinearLayoutManager(this)

        tvTotalPrice = findViewById(R.id.tv_total_price)
        tvCheckoutPrice = findViewById(R.id.tv_checkout_price)
        totalContainer = findViewById(R.id.total_container)
        checkoutBar = findViewById(R.id.checkout_bar)

        val initialCart = mutableListOf(
            CartItem("1", "Nguyên liệu 1", 35000, 2),
            CartItem("2", "Nguyên liệu 3", 36000, 2),
            CartItem("3", "Nguyên liệu E", 35000, 2),
            CartItem("4", "Nguyên liệu N", 250000, 2),
            CartItem("5", "Nguyên liệu A", 20000, 2)
        )

        adapter = CartAdapter(initialCart) {
            updateTotals()
        }
        rvCart.adapter = adapter

        checkoutBar.setOnClickListener {
            startActivity(Intent(this, CheckoutActivity::class.java))
        }

        updateTotals()
    }

    private fun updateTotals() {
        val items = adapter.getItems()
        val total = items.sumOf { (it.price * it.qty).toLong() }
        
        if (items.isEmpty()) {
            totalContainer.visibility = View.GONE
            checkoutBar.visibility = View.GONE
        } else {
            totalContainer.visibility = View.VISIBLE
            checkoutBar.visibility = View.VISIBLE
            
            val formatted = formatter.format(total).replace(",", ".")
            tvTotalPrice.text = formatted
            tvCheckoutPrice.text = "$formatted đ"
        }
    }
}
