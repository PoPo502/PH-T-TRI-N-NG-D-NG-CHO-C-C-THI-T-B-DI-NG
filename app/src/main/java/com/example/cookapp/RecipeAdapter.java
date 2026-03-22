package com.example.cookapp;

import android.view.LayoutInflater;
import android.view.View;
import android.view.ViewGroup;
import android.widget.ImageView;
import android.widget.TextView;
import androidx.annotation.NonNull;
import androidx.recyclerview.widget.RecyclerView;
import java.util.List;

public class RecipeAdapter extends RecyclerView.Adapter<RecipeAdapter.RecipeViewHolder> {

    public interface OnRecipeClickListener {
        void onItemClick(Recipe recipe);
    }

    private List<Recipe> recipes;
    private OnRecipeClickListener listener;

    public RecipeAdapter(List<Recipe> recipes, OnRecipeClickListener listener) {
        this.recipes = recipes;
        this.listener = listener;
    }

    public static class RecipeViewHolder extends RecyclerView.ViewHolder {
        ImageView ivRecipe;
        TextView tvTitle, tvCalories, tvTime, tvLikes, tvComments;

        public RecipeViewHolder(View view) {
            super(view);
            ivRecipe = view.findViewById(R.id.iv_recipe);
            tvTitle = view.findViewById(R.id.tv_recipe_title);
            tvCalories = view.findViewById(R.id.tv_calories);
            tvTime = view.findViewById(R.id.tv_recipe_time);
            tvLikes = view.findViewById(R.id.tv_likes);
            tvComments = view.findViewById(R.id.tv_comments);
        }
    }

    public void updateRecipes(List<Recipe> newRecipes) {
        this.recipes = newRecipes;
        notifyDataSetChanged();
    }

    @NonNull
    @Override
    public RecipeViewHolder onCreateViewHolder(@NonNull ViewGroup parent, int viewType) {
        View view = LayoutInflater.from(parent.getContext()).inflate(R.layout.item_recipe, parent, false);
        return new RecipeViewHolder(view);
    }

    @Override
    public void onBindViewHolder(@NonNull RecipeViewHolder holder, int position) {
        Recipe recipe = recipes.get(position);
        holder.tvTitle.setText(recipe.getTitle());
        holder.tvCalories.setText(recipe.getCalories());
        holder.tvTime.setText(recipe.getTime());
        holder.tvLikes.setText(recipe.getLikes());
        holder.tvComments.setText(recipe.getComments());
        holder.ivRecipe.setImageResource(recipe.getImageResId());

        holder.itemView.setOnClickListener(v -> {
            if (listener != null) listener.onItemClick(recipe);
        });
    }

    @Override
    public int getItemCount() {
        return recipes.size();
    }
}
