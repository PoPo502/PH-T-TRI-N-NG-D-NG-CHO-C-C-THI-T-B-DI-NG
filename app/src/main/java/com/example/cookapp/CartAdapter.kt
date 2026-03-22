package com.example.cookapp

import android.view.LayoutInflater
import android.view.View
import android.view.ViewGroup
import android.widget.FrameLayout
import android.widget.ImageView
import android.widget.TextView
import androidx.recyclerview.widget.RecyclerView
import java.text.DecimalFormat

class CartAdapter(
    private var items: MutableList<CartItem>,
    private val onTotalChanged: () -> Unit
) : RecyclerView.Adapter<CartAdapter.CartViewHolder>() {

    private val formatter = DecimalFormat("#,###")

    class CartViewHolder(view: View) : RecyclerView.ViewHolder(view) {
        val tvName: TextView = view.findViewById(R.id.tv_cart_item_name)
        val tvPrice: TextView = view.findViewById(R.id.tv_cart_item_price)
        val tvQty: TextView = view.findViewById(R.id.tv_qty)
        val btnMinus: FrameLayout = view.findViewById(R.id.btn_minus)
        val btnPlus: FrameLayout = view.findViewById(R.id.btn_plus)
        val btnTrash: ImageView = view.findViewById(R.id.btn_trash)
    }

    override fun onCreateViewHolder(parent: ViewGroup, viewType: Int): CartViewHolder {
        val view = LayoutInflater.from(parent.context)
            .inflate(R.layout.item_cart, parent, false)
        return CartViewHolder(view)
    }

    override fun onBindViewHolder(holder: CartViewHolder, position: Int) {
        val item = items[position]
        holder.tvName.text = item.name
        holder.tvPrice.text = formatter.format(item.price).replace(",", ".")
        holder.tvQty.text = item.qty.toString()

        holder.btnMinus.setOnClickListener {
            if (item.qty > 1) {
                item.qty--
                notifyItemChanged(position)
                onTotalChanged()
            }
        }

        holder.btnPlus.setOnClickListener {
            item.qty++
            notifyItemChanged(position)
            onTotalChanged()
        }

        holder.btnTrash.setOnClickListener {
            items.removeAt(holder.adapterPosition)
            notifyItemRemoved(holder.adapterPosition)
            onTotalChanged()
        }
    }

    override fun getItemCount() = items.size
    
    fun getItems(): List<CartItem> = items
}
