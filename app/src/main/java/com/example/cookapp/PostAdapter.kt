package com.example.cookapp

import android.graphics.Color
import android.view.LayoutInflater
import android.view.View
import android.view.ViewGroup
import android.widget.ImageView
import android.widget.LinearLayout
import android.widget.TextView
import androidx.recyclerview.widget.RecyclerView

class PostAdapter(
    private val posts: List<Post>,
    private val onItemClick: ((Post) -> Unit)? = null,
    private val onLikeClick: ((Post) -> Unit)? = null
) : RecyclerView.Adapter<PostAdapter.PostViewHolder>() {

    class PostViewHolder(view: View) : RecyclerView.ViewHolder(view) {
        val tvAuthor: TextView = view.findViewById(R.id.tv_author_name)
        val tvTimeAgo: TextView = view.findViewById(R.id.tv_time_ago)
        val tvContent: TextView = view.findViewById(R.id.tv_post_content)
        val ivPostImage: ImageView = view.findViewById(R.id.iv_post_image)
        val tvLikeCount: TextView = view.findViewById(R.id.tv_like_count)
        val tvCommentCount: TextView = view.findViewById(R.id.tv_comment_count)
        val ivLikeIcon: ImageView = view.findViewById(R.id.iv_like_icon)
        val btnLike: LinearLayout = view.findViewById(R.id.btn_like)
    }

    override fun onCreateViewHolder(parent: ViewGroup, viewType: Int): PostViewHolder {
        val view = LayoutInflater.from(parent.context)
            .inflate(R.layout.item_post, parent, false)
        return PostViewHolder(view)
    }

    override fun onBindViewHolder(holder: PostViewHolder, position: Int) {
        val post = posts[position]
        holder.tvAuthor.text = post.author
        holder.tvTimeAgo.text = post.timeAgo
        holder.tvContent.text = post.content
        holder.ivPostImage.setImageResource(post.imgResId)
        holder.tvLikeCount.text = post.likes.toString()
        holder.tvCommentCount.text = post.comments.toString()

        if (post.liked) {
            holder.ivLikeIcon.setColorFilter(Color.parseColor("#FF383C"))
        } else {
            holder.ivLikeIcon.setColorFilter(Color.parseColor("#1C1B1F"))
        }

        holder.btnLike.setOnClickListener {
            post.liked = !post.liked
            post.likes = if (post.liked) post.likes + 1 else post.likes - 1
            notifyItemChanged(position)
            onLikeClick?.invoke(post)
        }

        holder.itemView.setOnClickListener {
            onItemClick?.invoke(post)
        }
    }

    override fun getItemCount() = posts.size
}
