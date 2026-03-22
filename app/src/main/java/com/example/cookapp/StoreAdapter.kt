package com.example.cookapp

import android.graphics.Color
import android.view.LayoutInflater
import android.view.View
import android.view.ViewGroup
import android.widget.FrameLayout
import android.widget.LinearLayout
import android.widget.TextView
import androidx.recyclerview.widget.RecyclerView
import androidx.cardview.widget.CardView

class StoreAdapter(private val stores: List<Store>) : RecyclerView.Adapter<StoreAdapter.StoreViewHolder>() {

    private var selectedPosition = -1

    class StoreViewHolder(view: View) : RecyclerView.ViewHolder(view) {
        val rootCard: CardView = view as CardView
        val tvName: TextView = view.findViewById(R.id.tv_store_name)
        val tvTypeIcon: TextView = view.findViewById(R.id.tv_type_icon)
        val tvStatus: TextView = view.findViewById(R.id.tv_status)
        val tvType: TextView = view.findViewById(R.id.tv_store_type)
        val tvDistance: TextView = view.findViewById(R.id.tv_distance)
        val tvAddress: TextView = view.findViewById(R.id.tv_address)
        val tvStars: TextView = view.findViewById(R.id.tv_stars)
        val tvRating: TextView = view.findViewById(R.id.tv_rating)
        val flTypeIconBg: FrameLayout = view.findViewById(R.id.fl_type_icon_bg)
        val llActions: LinearLayout = view.findViewById(R.id.ll_actions)
    }

    override fun onCreateViewHolder(parent: ViewGroup, viewType: Int): StoreViewHolder {
        val view = LayoutInflater.from(parent.context)
            .inflate(R.layout.item_store, parent, false)
        return StoreViewHolder(view)
    }

    override fun onBindViewHolder(holder: StoreViewHolder, position: Int) {
        val store = stores[position]
        holder.tvName.text = store.name
        holder.tvDistance.text = store.distance
        holder.tvAddress.text = store.address
        holder.tvType.text = store.type
        holder.tvRating.text = "(${store.rating})"

        // Open status
        if (store.isOpen) {
            holder.tvStatus.text = "Mở cửa"
            holder.tvStatus.setTextColor(Color.parseColor("#14AE5C"))
            // We use static tint in XML for simplicity, but could dynamically alter it.
        } else {
            holder.tvStatus.text = "Đóng cửa"
            holder.tvStatus.setTextColor(Color.parseColor("#FF383C"))
        }

        // Ratings star mock
        val full = store.rating.toInt()
        val half = store.rating % 1 >= 0.5
        val starsStr = "★".repeat(full) + (if (half) "½" else "") + "☆".repeat(5 - full - (if (half) 1 else 0))
        holder.tvStars.text = starsStr

        // Selection
        val isSelected = position == selectedPosition
        holder.llActions.visibility = if (isSelected) View.VISIBLE else View.GONE
        
        if (isSelected) {
            holder.rootCard.setCardBackgroundColor(Color.parseColor("#FFF0F0"))
        } else {
            holder.rootCard.setCardBackgroundColor(Color.parseColor("#F9F9F9"))
        }

        holder.rootCard.setOnClickListener {
            val previous = selectedPosition
            selectedPosition = if (isSelected) -1 else position
            notifyItemChanged(previous)
            notifyItemChanged(selectedPosition)
        }
    }

    override fun getItemCount() = stores.size
}
