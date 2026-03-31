package com.example.cookapp;

import android.view.LayoutInflater;
import android.view.View;
import android.view.ViewGroup;
import android.widget.LinearLayout;
import android.widget.TextView;
import androidx.annotation.NonNull;
import androidx.recyclerview.widget.RecyclerView;
import java.util.List;

public class ReviewAdapter extends RecyclerView.Adapter<ReviewAdapter.ViewHolder> {

    private List<Review> reviews;
    private OnReviewAction listener;

    public interface OnReviewAction {
        void onDeleteClick(Review review);
    }

    public ReviewAdapter(List<Review> reviews, OnReviewAction listener) {
        this.reviews = reviews;
        this.listener = listener;
    }

    public static class ViewHolder extends RecyclerView.ViewHolder {
        TextView tvName, tvStars, tvDate, tvContent, tvEdit, tvDelete;
        LinearLayout llActions;

        public ViewHolder(View view) {
            super(view);
            tvName = view.findViewById(R.id.tv_name);
            tvStars = view.findViewById(R.id.tv_stars);
            tvDate = view.findViewById(R.id.tv_date);
            tvContent = view.findViewById(R.id.tv_content);
            llActions = view.findViewById(R.id.ll_actions);
            tvEdit = view.findViewById(R.id.tv_edit);
            tvDelete = view.findViewById(R.id.tv_delete);
        }
    }

    @NonNull
    @Override
    public ViewHolder onCreateViewHolder(@NonNull ViewGroup parent, int viewType) {
        View view = LayoutInflater.from(parent.getContext()).inflate(R.layout.item_review, parent, false);
        return new ViewHolder(view);
    }

    @Override
    public void onBindViewHolder(@NonNull ViewHolder holder, int position) {
        Review review = reviews.get(position);
        holder.tvName.setText(review.getAuthorName());
        
        StringBuilder stars = new StringBuilder();
        for (int i = 0; i < review.getRating(); i++) {
            stars.append("⭐");
        }
        holder.tvStars.setText(stars.toString());
        
        holder.tvDate.setText(review.getDate());
        holder.tvContent.setText(review.getContent());

        if (review.isCurrentUser()) {
            holder.llActions.setVisibility(View.VISIBLE);
            if (holder.tvDelete != null) {
                holder.tvDelete.setOnClickListener(v -> {
                    if (listener != null) listener.onDeleteClick(review);
                });
            }
        } else {
            holder.llActions.setVisibility(View.GONE);
        }
    }

    @Override
    public int getItemCount() {
        return reviews.size();
    }
}
