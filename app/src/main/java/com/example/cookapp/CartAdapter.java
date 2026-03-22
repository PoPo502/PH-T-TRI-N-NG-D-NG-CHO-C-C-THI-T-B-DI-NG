package com.example.cookapp;

import android.view.LayoutInflater;
import android.view.View;
import android.view.ViewGroup;
import android.widget.FrameLayout;
import android.widget.ImageView;
import android.widget.TextView;
import androidx.annotation.NonNull;
import androidx.recyclerview.widget.RecyclerView;
import java.text.DecimalFormat;
import java.util.List;

public class CartAdapter extends RecyclerView.Adapter<CartAdapter.CartViewHolder> {

    private List<CartItem> items;
    private Runnable onTotalChanged;
    private DecimalFormat formatter = new DecimalFormat("#,###");

    public CartAdapter(List<CartItem> items, Runnable onTotalChanged) {
        this.items = items;
        this.onTotalChanged = onTotalChanged;
    }

    public static class CartViewHolder extends RecyclerView.ViewHolder {
        TextView tvName, tvPrice, tvQty;
        FrameLayout btnMinus, btnPlus;
        ImageView btnTrash;

        public CartViewHolder(View view) {
            super(view);
            tvName = view.findViewById(R.id.tv_cart_item_name);
            tvPrice = view.findViewById(R.id.tv_cart_item_price);
            tvQty = view.findViewById(R.id.tv_qty);
            btnMinus = view.findViewById(R.id.btn_minus);
            btnPlus = view.findViewById(R.id.btn_plus);
            btnTrash = view.findViewById(R.id.btn_trash);
        }
    }

    @NonNull
    @Override
    public CartViewHolder onCreateViewHolder(@NonNull ViewGroup parent, int viewType) {
        View view = LayoutInflater.from(parent.getContext()).inflate(R.layout.item_cart, parent, false);
        return new CartViewHolder(view);
    }

    @Override
    public void onBindViewHolder(@NonNull CartViewHolder holder, int position) {
        CartItem item = items.get(position);
        holder.tvName.setText(item.getName());
        holder.tvPrice.setText(formatter.format(item.getPrice()).replace(",", "."));
        holder.tvQty.setText(String.valueOf(item.getQty()));

        holder.btnMinus.setOnClickListener(v -> {
            if (item.getQty() > 1) {
                item.setQty(item.getQty() - 1);
                notifyItemChanged(position);
                if (onTotalChanged != null) onTotalChanged.run();
            }
        });

        holder.btnPlus.setOnClickListener(v -> {
            item.setQty(item.getQty() + 1);
            notifyItemChanged(position);
            if (onTotalChanged != null) onTotalChanged.run();
        });

        holder.btnTrash.setOnClickListener(v -> {
            items.remove(holder.getAdapterPosition());
            notifyItemRemoved(holder.getAdapterPosition());
            if (onTotalChanged != null) onTotalChanged.run();
        });
    }

    @Override
    public int getItemCount() {
        return items.size();
    }

    public List<CartItem> getItems() {
        return items;
    }
}
