package com.example.cookapp

import android.view.LayoutInflater
import android.view.View
import android.view.ViewGroup
import android.widget.LinearLayout
import android.widget.TextView
import androidx.recyclerview.widget.RecyclerView

class ReviewAdapter(private val reviews: List<Review>) : RecyclerView.Adapter<ReviewAdapter.ViewHolder>() {
    inner class ViewHolder(view: View) : RecyclerView.ViewHolder(view) {
        val tvName: TextView = view.findViewById(R.id.tv_name)
        val tvStars: TextView = view.findViewById(R.id.tv_stars)
        val tvDate: TextView = view.findViewById(R.id.tv_date)
        val tvContent: TextView = view.findViewById(R.id.tv_content)
        val llActions: LinearLayout = view.findViewById(R.id.ll_actions)
    }

    override fun onCreateViewHolder(parent: ViewGroup, viewType: Int): ViewHolder {
        val view = LayoutInflater.from(parent.context).inflate(R.layout.item_review, parent, false)
        return ViewHolder(view)
    }

    override fun onBindViewHolder(holder: ViewHolder, position: Int) {
        val review = reviews[position]
        holder.tvName.text = review.authorName
        holder.tvStars.text = "⭐".repeat(review.rating)
        holder.tvDate.text = review.date
        holder.tvContent.text = review.content
        holder.llActions.visibility = if (review.isCurrentUser) View.VISIBLE else View.GONE
    }

    override fun getItemCount() = reviews.size
}
