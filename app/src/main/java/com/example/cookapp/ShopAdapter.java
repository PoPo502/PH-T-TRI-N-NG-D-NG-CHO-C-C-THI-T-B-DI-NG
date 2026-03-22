package com.example.cookapp;

import android.view.LayoutInflater;
import android.view.View;
import android.view.ViewGroup;
import android.widget.ImageView;
import android.widget.TextView;
import androidx.annotation.NonNull;
import androidx.recyclerview.widget.RecyclerView;
import java.util.List;

public class ShopAdapter extends RecyclerView.Adapter<ShopAdapter.ShopViewHolder> {

    public interface OnProductClickListener {
        void onItemClick(Product product);
    }

    private List<Product> products;
    private OnProductClickListener listener;

    public ShopAdapter(List<Product> products, OnProductClickListener listener) {
        this.products = products;
        this.listener = listener;
    }

    public static class ShopViewHolder extends RecyclerView.ViewHolder {
        ImageView ivProduct;
        TextView tvTitle, tvUnit, tvPrice;

        public ShopViewHolder(View view) {
            super(view);
            ivProduct = view.findViewById(R.id.iv_product);
            tvTitle = view.findViewById(R.id.tv_product_title);
            tvUnit = view.findViewById(R.id.tv_product_unit);
            tvPrice = view.findViewById(R.id.tv_product_price);
        }
    }

    @NonNull
    @Override
    public ShopViewHolder onCreateViewHolder(@NonNull ViewGroup parent, int viewType) {
        View view = LayoutInflater.from(parent.getContext()).inflate(R.layout.item_shop, parent, false);
        return new ShopViewHolder(view);
    }

    @Override
    public void onBindViewHolder(@NonNull ShopViewHolder holder, int position) {
        Product product = products.get(position);
        holder.tvTitle.setText(product.getName());
        holder.tvUnit.setText(product.getUnit());
        holder.tvPrice.setText(product.getPriceText());
        holder.ivProduct.setImageResource(product.getImageResId());

        holder.itemView.setOnClickListener(v -> {
            if (listener != null) listener.onItemClick(product);
        });
    }

    @Override
    public int getItemCount() {
        return products.size();
    }
}
