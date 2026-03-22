package com.example.cookapp

import android.os.Bundle
import android.widget.EditText
import android.widget.ImageView
import android.widget.LinearLayout
import android.widget.TextView
import androidx.activity.enableEdgeToEdge
import androidx.appcompat.app.AppCompatActivity
import androidx.core.view.ViewCompat
import androidx.core.view.WindowInsetsCompat
import androidx.recyclerview.widget.LinearLayoutManager
import androidx.recyclerview.widget.RecyclerView
import java.text.SimpleDateFormat
import java.util.Date
import java.util.Locale

class PostDetailActivity : AppCompatActivity() {

    private lateinit var rvComments: RecyclerView
    private lateinit var etComment: EditText
    private lateinit var adapter: CommentAdapter
    private val commentsList = mutableListOf<Comment>()

    private var isLiked = false
    private var likesCount = 200

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()
        setContentView(R.layout.activity_post_detail)

        ViewCompat.setOnApplyWindowInsetsListener(findViewById(R.id.main)) { v, insets ->
            val systemBars = insets.getInsets(WindowInsetsCompat.Type.systemBars())
            v.setPadding(v.paddingLeft, systemBars.top, v.paddingRight, systemBars.bottom)
            insets
        }

        findViewById<ImageView>(R.id.iv_back).setOnClickListener {
            finish()
        }

        rvComments = findViewById(R.id.rv_comments)
        etComment = findViewById(R.id.et_comment)
        
        rvComments.layoutManager = LinearLayoutManager(this)

        // Mock data
        commentsList.add(Comment("1", "Nguyễn Khắc Trí", "12/10/2025", "OK em", true))
        commentsList.add(Comment("2", "Nguyễn Khắc Trí", "12/10/2025", "Chưa tày đâu", true))

        val tvCommentCount = findViewById<TextView>(R.id.tv_comment_count)

        adapter = CommentAdapter(commentsList,
            onEdit = { comment ->
                // Basic mock for editing: put text back into edit text
                etComment.setText(comment.text)
                // Need full edit mode for realism, but keeping it simple
            },
            onDelete = { id ->
                commentsList.removeAll { it.id == id }
                adapter.notifyDataSetChanged()
                tvCommentCount.text = commentsList.size.toString()
            }
        )
        rvComments.adapter = adapter
        tvCommentCount.text = commentsList.size.toString()

        findViewById<LinearLayout>(R.id.btn_send_comment).setOnClickListener {
            val text = etComment.text.toString().trim()
            if (text.isNotEmpty()) {
                val dateFormat = SimpleDateFormat("dd/MM/yyyy", Locale.getDefault())
                val newComment = Comment(
                    id = System.currentTimeMillis().toString(),
                    author = "Lê Tiến Dương",
                    date = dateFormat.format(Date()),
                    text = text,
                    isOwn = true
                )
                commentsList.add(newComment)
                adapter.notifyItemInserted(commentsList.size - 1)
                rvComments.scrollToPosition(commentsList.size - 1)
                etComment.text.clear()
                tvCommentCount.text = commentsList.size.toString()
            }
        }

        val btnLike = findViewById<LinearLayout>(R.id.btn_like)
        val ivHeart = findViewById<ImageView>(R.id.iv_heart)
        val tvLikes = findViewById<TextView>(R.id.tv_likes)

        btnLike.setOnClickListener {
            isLiked = !isLiked
            if (isLiked) {
                ivHeart.setColorFilter(android.graphics.Color.parseColor("#FF383C"))
                likesCount++
            } else {
                ivHeart.setColorFilter(android.graphics.Color.parseColor("#1A1A1A"))
                likesCount--
            }
            tvLikes.text = likesCount.toString()
        }
    }
}
