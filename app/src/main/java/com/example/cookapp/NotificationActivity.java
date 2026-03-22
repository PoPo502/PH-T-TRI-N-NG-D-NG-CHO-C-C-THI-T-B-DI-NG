package com.example.cookapp;

import android.os.Bundle;
import android.widget.ImageView;
import androidx.activity.EdgeToEdge;
import androidx.appcompat.app.AppCompatActivity;
import androidx.core.view.ViewCompat;
import androidx.core.view.WindowInsetsCompat;
import androidx.recyclerview.widget.LinearLayoutManager;
import androidx.recyclerview.widget.RecyclerView;
import java.util.ArrayList;
import java.util.List;

public class NotificationActivity extends AppCompatActivity {
    @Override
    protected void onCreate(Bundle savedInstanceState) {
        super.onCreate(savedInstanceState);
        EdgeToEdge.enable(this);
        setContentView(R.layout.activity_notification);

        ViewCompat.setOnApplyWindowInsetsListener(findViewById(R.id.bg_header), (v, insets) -> {
            androidx.core.graphics.Insets systemBars = insets.getInsets(WindowInsetsCompat.Type.systemBars());
            v.setPadding(0, systemBars.top, 0, 0);
            return insets;
        });

        ImageView ivBack = findViewById(R.id.iv_back);
        if (ivBack != null) {
            ivBack.setOnClickListener(v -> finish());
        }

        List<NotificationModel> notifications = new ArrayList<>();
        notifications.add(new NotificationModel("1", "1 ngày trước", "Lê Tiến Dương đã thích bài viết của bạn", false, "like"));
        notifications.add(new NotificationModel("2", "1 giờ trước", "Lê Tiến Dương đã bình luận bài viết của bạn", false, "comment"));
        notifications.add(new NotificationModel("3", "2 giờ trước", "Phạm Đức Quân đã thích bài viết của bạn", true, "like"));
        notifications.add(new NotificationModel("4", "1 ngày trước", "Nguyễn Khắc Trí đã bình luận bài viết của bạn", true, "comment"));
        notifications.add(new NotificationModel("5", "2 ngày trước", "Lê Tiến Dương đã thích công thức Gỏi cuốn của bạn", true, "like"));
        notifications.add(new NotificationModel("6", "3 ngày trước", "Hệ thống: Chào mừng bạn đến với CookApp!", true, "system"));

        RecyclerView rv = findViewById(R.id.rv_notifications);
        if (rv != null) {
            rv.setLayoutManager(new LinearLayoutManager(this));
            NotificationAdapter adapter = new NotificationAdapter(notifications, notif -> {
                notif.setRead(true);
                if (rv.getAdapter() != null) {
                    rv.getAdapter().notifyDataSetChanged();
                }
            });
            rv.setAdapter(adapter);
        }
    }
}
