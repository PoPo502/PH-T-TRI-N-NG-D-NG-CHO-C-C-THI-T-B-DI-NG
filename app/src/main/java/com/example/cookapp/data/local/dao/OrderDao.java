package com.example.cookapp.data.local.dao;

import androidx.room.Dao;
import androidx.room.Insert;
import androidx.room.Query;
import androidx.room.Update;

import com.example.cookapp.data.local.entity.OrderEntity;
import java.util.List;

@Dao
public interface OrderDao {
    @Insert
    long insertOrder(OrderEntity order);

    @Query("SELECT * FROM orders ORDER BY createdAt DESC")
    List<OrderEntity> getAllOrders();

    @Query("SELECT * FROM orders WHERE user_id = :userId ORDER BY createdAt DESC")
    List<OrderEntity> getOrdersByUser(int userId);

    @Query("SELECT * FROM orders WHERE id = :orderId")
    OrderEntity getOrderById(int orderId);

    @Query("UPDATE orders SET status = 'Đã hủy', cancelReason = :reason, cancelledAt = :cancelledAt WHERE id = :orderId")
    void cancelOrder(int orderId, String reason, long cancelledAt);

    @Query("UPDATE orders SET status = :status WHERE id = :orderId")
    void updateStatus(int orderId, String status);
}
