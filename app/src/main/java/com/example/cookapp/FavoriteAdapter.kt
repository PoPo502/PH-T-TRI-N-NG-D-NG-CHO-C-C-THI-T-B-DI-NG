package com.example.cookapp

import android.view.LayoutInflater
import android.view.View
import android.view.ViewGroup
import android.widget.ImageView
import android.widget.LinearLayout
import android.widget.TextView
import androidx.recyclerview.widget.RecyclerView

class FavoriteAdapter(
    private var recipes: MutableList<FavoriteRecipe>,
    private val onDeleteClick: (FavoriteRecipe) -> Unit,
    private val onItemClick: (FavoriteRecipe) -> Unit
) : RecyclerView.Adapter<FavoriteAdapter.FavoriteViewHolder>() {

    class FavoriteViewHolder(view: View) : RecyclerView.ViewHolder(view) {
        val ivRecipeImage: ImageView = view.findViewById(R.id.iv_recipe_img)
        val tvRecipeName: TextView = view.findViewById(R.id.tv_recipe_name)
        val btnDelete: LinearLayout = view.findViewById(R.id.btn_delete)
    }

    override fun onCreateViewHolder(parent: ViewGroup, viewType: Int): FavoriteViewHolder {
        val view = LayoutInflater.from(parent.context)
            .inflate(R.layout.item_favorite, parent, false)
        return FavoriteViewHolder(view)
    }

    override fun onBindViewHolder(holder: FavoriteViewHolder, position: Int) {
        val recipe = recipes[position]
        holder.tvRecipeName.text = recipe.name
        holder.ivRecipeImage.setImageResource(recipe.imgResId)

        holder.btnDelete.setOnClickListener {
            onDeleteClick(recipe)
        }

        holder.itemView.setOnClickListener {
            onItemClick(recipe)
        }
    }

    override fun getItemCount() = recipes.size
}
