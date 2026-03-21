package com.example.cookapp

import android.view.LayoutInflater
import android.view.View
import android.view.ViewGroup
import android.widget.ImageView
import android.widget.TextView
import androidx.recyclerview.widget.RecyclerView

class RecipeAdapter(
    private val recipes: List<Recipe>,
    private val onItemClick: ((Recipe) -> Unit)? = null
) : RecyclerView.Adapter<RecipeAdapter.RecipeViewHolder>() {

    class RecipeViewHolder(view: View) : RecyclerView.ViewHolder(view) {
        val ivRecipe: ImageView = view.findViewById(R.id.iv_recipe)
        val tvTitle: TextView = view.findViewById(R.id.tv_recipe_title)
        val tvCalories: TextView = view.findViewById(R.id.tv_recipe_calories_val)
        val tvTime: TextView = view.findViewById(R.id.tv_recipe_time)
    }

    override fun onCreateViewHolder(parent: ViewGroup, viewType: Int): RecipeViewHolder {
        val view = LayoutInflater.from(parent.context)
            .inflate(R.layout.item_recipe, parent, false)
        return RecipeViewHolder(view)
    }

    override fun onBindViewHolder(holder: RecipeViewHolder, position: Int) {
        val recipe = recipes[position]
        holder.tvTitle.text = recipe.title
        holder.tvCalories.text = recipe.calories
        holder.tvTime.text = recipe.time
        holder.ivRecipe.setImageResource(recipe.imageResId)
        
        holder.itemView.setOnClickListener {
            onItemClick?.invoke(recipe)
        }
    }

    override fun getItemCount() = recipes.size
}