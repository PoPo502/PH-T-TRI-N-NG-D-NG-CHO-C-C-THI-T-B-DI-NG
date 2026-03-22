package com.example.cookapp

import android.view.LayoutInflater
import android.view.View
import android.view.ViewGroup
import android.widget.ImageView
import android.widget.TextView
import androidx.recyclerview.widget.RecyclerView

class RecipeAdapter(
    private var recipes: List<Recipe>,
    private val onItemClick: ((Recipe) -> Unit)? = null
) : RecyclerView.Adapter<RecipeAdapter.RecipeViewHolder>() {

    class RecipeViewHolder(view: View) : RecyclerView.ViewHolder(view) {
        val ivRecipe: ImageView = view.findViewById(R.id.iv_recipe)
        val tvTitle: TextView = view.findViewById(R.id.tv_recipe_title)
        val tvCalories: TextView = view.findViewById(R.id.tv_calories)
        val tvTime: TextView = view.findViewById(R.id.tv_recipe_time)
        val tvLikes: TextView = view.findViewById(R.id.tv_likes)
        val tvComments: TextView = view.findViewById(R.id.tv_comments)
    }

    fun updateRecipes(newRecipes: List<Recipe>) {
        this.recipes = newRecipes
        notifyDataSetChanged()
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
        holder.tvLikes.text = recipe.likes
        holder.tvComments.text = recipe.comments
        holder.ivRecipe.setImageResource(recipe.imageResId)

        holder.itemView.setOnClickListener {
            onItemClick?.invoke(recipe)
        }
    }

    override fun getItemCount() = recipes.size
}
