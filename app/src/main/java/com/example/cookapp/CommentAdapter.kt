package com.example.cookapp

import android.view.LayoutInflater
import android.view.View
import android.view.ViewGroup
import android.widget.LinearLayout
import android.widget.TextView
import androidx.recyclerview.widget.RecyclerView

class CommentAdapter(
    private var comments: List<Comment>,
    private val onEdit: (Comment) -> Unit,
    private val onDelete: (String) -> Unit
) : RecyclerView.Adapter<CommentAdapter.CommentViewHolder>() {

    class CommentViewHolder(view: View) : RecyclerView.ViewHolder(view) {
        val tvAuthor: TextView = view.findViewById(R.id.tv_author)
        val tvDate: TextView = view.findViewById(R.id.tv_date)
        val tvText: TextView = view.findViewById(R.id.tv_text)
        val llActions: LinearLayout = view.findViewById(R.id.ll_actions)
        val btnEdit: TextView = view.findViewById(R.id.btn_edit)
        val btnDelete: TextView = view.findViewById(R.id.btn_delete)
    }

    override fun onCreateViewHolder(parent: ViewGroup, viewType: Int): CommentViewHolder {
        val view = LayoutInflater.from(parent.context)
            .inflate(R.layout.item_comment, parent, false)
        return CommentViewHolder(view)
    }

    override fun onBindViewHolder(holder: CommentViewHolder, position: Int) {
        val comment = comments[position]
        holder.tvAuthor.text = comment.author
        holder.tvDate.text = comment.date
        holder.tvText.text = comment.text

        if (comment.isOwn) {
            holder.llActions.visibility = View.VISIBLE
            holder.btnEdit.setOnClickListener { onEdit(comment) }
            holder.btnDelete.setOnClickListener { onDelete(comment.id) }
        } else {
            holder.llActions.visibility = View.GONE
        }
    }

    override fun getItemCount() = comments.size

    fun updateComments(newComments: List<Comment>) {
        comments = newComments
        notifyDataSetChanged()
    }
}
