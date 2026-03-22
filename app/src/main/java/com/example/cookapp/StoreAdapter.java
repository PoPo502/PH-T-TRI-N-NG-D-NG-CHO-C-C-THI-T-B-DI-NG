package com.example.cookapp;

import android.graphics.Color;
import android.view.LayoutInflater;
import android.view.View;
import android.view.ViewGroup;
import android.widget.FrameLayout;
import android.widget.LinearLayout;
import android.widget.TextView;
import androidx.annotation.NonNull;
import androidx.cardview.widget.CardView;
import androidx.recyclerview.widget.RecyclerView;
import java.util.List;

public class StoreAdapter extends RecyclerView.Adapter<StoreAdapter.StoreViewHolder> {

    private List<Store> stores;
    private int selectedPosition = -1;

    public StoreAdapter(List<Store> stores) {
        this.stores = stores;
    }

    public static class StoreViewHolder extends RecyclerView.ViewHolder {
        CardView rootCard;
        TextView tvName, tvTypeIcon, tvStatus, tvType, tvDistance, tvAddress, tvStars, tvRating;
        FrameLayout flTypeIconBg;
        LinearLayout llActions;

        public StoreViewHolder(View view) {
            super(view);
            rootCard = (CardView) view;
            tvName = view.findViewById(R.id.tv_store_name);
            tvTypeIcon = view.findViewById(R.id.tv_type_icon);
            tvStatus = view.findViewById(R.id.tv_status);
            tvType = view.findViewById(R.id.tv_store_type);
            tvDistance = view.findViewById(R.id.tv_distance);
            tvAddress = view.findViewById(R.id.tv_address);
            tvStars = view.findViewById(R.id.tv_stars);
            tvRating = view.findViewById(R.id.tv_rating);
            flTypeIconBg = view.findViewById(R.id.fl_type_icon_bg);
            llActions = view.findViewById(R.id.ll_actions);
        }
    }

    @NonNull
    @Override
    public StoreViewHolder onCreateViewHolder(@NonNull ViewGroup parent, int viewType) {
        View view = LayoutInflater.from(parent.getContext()).inflate(R.layout.item_store, parent, false);
        return new StoreViewHolder(view);
    }

    @Override
    public void onBindViewHolder(@NonNull StoreViewHolder holder, int position) {
        Store store = stores.get(position);
        holder.tvName.setText(store.getName());
        holder.tvDistance.setText(store.getDistance());
        holder.tvAddress.setText(store.getAddress());
        holder.tvType.setText(store.getType());
        holder.tvRating.setText("(" + store.getRating() + ")");

        if (store.isOpen()) {
            holder.tvStatus.setText("Mở cửa");
            holder.tvStatus.setTextColor(Color.parseColor("#14AE5C"));
        } else {
            holder.tvStatus.setText("Đóng cửa");
            holder.tvStatus.setTextColor(Color.parseColor("#FF383C"));
        }

        int full = (int) store.getRating();
        boolean half = (store.getRating() % 1) >= 0.5;
        
        StringBuilder starsStr = new StringBuilder();
        for (int i = 0; i < full; i++) starsStr.append("★");
        if (half) starsStr.append("½");
        int empty = 5 - full - (half ? 1 : 0);
        for (int i = 0; i < empty; i++) starsStr.append("☆");
        
        holder.tvStars.setText(starsStr.toString());

        boolean isSelected = (position == selectedPosition);
        holder.llActions.setVisibility(isSelected ? View.VISIBLE : View.GONE);
        
        if (isSelected) {
            holder.rootCard.setCardBackgroundColor(Color.parseColor("#FFF0F0"));
        } else {
            holder.rootCard.setCardBackgroundColor(Color.parseColor("#F9F9F9"));
        }

        holder.rootCard.setOnClickListener(v -> {
            int previous = selectedPosition;
            selectedPosition = isSelected ? -1 : position; // Use holder.getAdapterPosition() if lists change, but here position is fine given strict final mapping
            // But better:
            // selectedPosition = (selectedPosition == holder.getAdapterPosition()) ? -1 : holder.getAdapterPosition();
            notifyItemChanged(previous);
            notifyItemChanged(selectedPosition);
        });
    }

    @Override
    public int getItemCount() {
        return stores.size();
    }
}
