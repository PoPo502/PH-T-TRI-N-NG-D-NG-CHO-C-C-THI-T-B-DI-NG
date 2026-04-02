package com.example.cookapp.data.local.entity;

import androidx.room.Entity;
import androidx.room.PrimaryKey;

@Entity(tableName = "orders")
public class OrderEntity {
    @PrimaryKey(autoGenerate = true)
    public int id;

    public int user_id;
    public String customerName;
    public String phone;
    public String address;
    public long totalPrice;       // tổng tiền (đơn vị: đồng)
    public long shippingFee;      // phí giao hàng
    public String itemsSummary;   // Tên các món VD: "Thịt lợn x2, Thịt bò x1"
    public String status;         // "Chờ xác nhận" | "Đang xử lý" | "Đang giao hàng" | "Đã giao" | "Đã hủy"
    public long createdAt;        // Timestamp
    public String paymentMethod;  // "COD" | "Chuyển khoản"
    public String note;           // Ghi chú đơn hàng (tuỳ chọn)
    public String cancelReason;   // Lý do hủy đơn (nullable)
    public long cancelledAt;      // Thời gian hủy đơn (0 = chưa hủy)
}
