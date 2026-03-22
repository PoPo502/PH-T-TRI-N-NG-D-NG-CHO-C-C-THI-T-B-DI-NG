package com.example.cookapp

import android.graphics.Color
import android.os.Bundle
import android.view.LayoutInflater
import android.view.View
import android.view.ViewGroup
import android.widget.FrameLayout
import android.widget.ImageView
import android.widget.LinearLayout
import android.widget.TextView
import androidx.activity.enableEdgeToEdge
import androidx.appcompat.app.AppCompatActivity
import androidx.core.view.ViewCompat
import androidx.core.view.WindowInsetsCompat
import androidx.recyclerview.widget.LinearLayoutManager
import androidx.recyclerview.widget.RecyclerView

data class NotificationModel(
    val id: String,
    val timeAgo: String,
    val message: String,
    var read: Boolean,
    val type: String // "like", "comment", "system"
)

class NotificationAdapter(
    private val notifications: List<NotificationModel>,
    private val onClick: (NotificationModel) -> Unit
) : RecyclerView.Adapter<NotificationAdapter.ViewHolder>() {

    class ViewHolder(view: View) : RecyclerView.ViewHolder(view) {
        val container: LinearLayout = view.findViewById(R.id.ll_container)
        val flIconBg: FrameLayout = view.findViewById(R.id.fl_icon_bg)
        val tvIconEmoji: TextView = view.findViewById(R.id.tv_icon_emoji)
        val tvMessage: TextView = view.findViewById(R.id.tv_message)
        val tvTime: TextView = view.findViewById(R.id.tv_time)
        val vUnreadDot: View = view.findViewById(R.id.v_unread_dot)
    }

    override fun onCreateViewHolder(parent: ViewGroup, viewType: Int): ViewHolder {
        val view = LayoutInflater.from(parent.context)
            .inflate(R.layout.item_notification, parent, false)
        return ViewHolder(view)
    }

    override fun onBindViewHolder(holder: ViewHolder, position: Int) {
        val notif = notifications[position]

        holder.tvMessage.text = notif.message
        holder.tvMessage.setTypeface(null, if (notif.read) android.graphics.Typeface.NORMAL else android.graphics.Typeface.BOLD)

        holder.tvTime.text = notif.timeAgo

        // Colors
        holder.container.setBackgroundColor(if (notif.read) Color.TRANSPARENT else Color.parseColor("#E8F5FD"))
        holder.vUnreadDot.visibility = if (notif.read) View.GONE else View.VISIBLE

        when (notif.type) {
            "like" -> {
                holder.tvIconEmoji.text = "❤️"
                holder.flIconBg.setBackgroundColor(Color.parseColor("#FFE4E4"))
            }
            "comment" -> {
                holder.tvIconEmoji.text = "💬"
                holder.flIconBg.setBackgroundColor(Color.parseColor("#E4F0FF"))
            }
            else -> {
                holder.tvIconEmoji.text = "🔔"
                holder.flIconBg.setBackgroundColor(Color.parseColor("#E4F7E4"))
            }
        }

        holder.itemView.setOnClickListener {
            onClick(notif)
        }
    }

    override fun getItemCount() = notifications.size
}

class NotificationActivity : AppCompatActivity() {
    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        enableEdgeToEdge()
        setContentView(R.layout.activity_notification)

        ViewCompat.setOnApplyWindowInsetsListener(findViewById(R.id.bg_header)) { v, insets ->
            val systemBars = insets.getInsets(WindowInsetsCompat.Type.systemBars())
            v.setPadding(0, systemBars.top, 0, 0)
            insets
        }

        findViewById<ImageView>(R.id.iv_back).setOnClickListener {
            finish()
        }

        val notifications = mutableListOf(
            NotificationModel("1", "1 ngày trước", "Lê Tiến Dương đã thích bài viết của bạn", false, "like"),
            NotificationModel("2", "1 giờ trước", "Lê Tiến Dương đã bình luận bài viết của bạn", false, "comment"),
            NotificationModel("3", "2 giờ trước", "Phạm Đức Quân đã thích bài viết của bạn", true, "like"),
            NotificationModel("4", "1 ngày trước", "Nguyễn Khắc Trí đã bình luận bài viết của bạn", true, "comment"),
            NotificationModel("5", "2 ngày trước", "Lê Tiến Dương đã thích công thức Gỏi cuốn của bạn", true, "like"),
            NotificationModel("6", "3 ngày trước", "Hệ thống: Chào mừng bạn đến với CookApp!", true, "system")
        )

        val rv = findViewById<RecyclerView>(R.id.rv_notifications)
        rv.layoutManager = LinearLayoutManager(this)
        rv.adapter = NotificationAdapter(notifications) { notif ->
            // Mark as read when clicked
            notif.read = true
            rv.adapter?.notifyDataSetChanged()
        }
    }
}
