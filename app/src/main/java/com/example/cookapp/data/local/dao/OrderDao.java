package com.example.cookapp.data.local.dao;

import androidx.room.Dao;
import androidx.room.Insert;
import androidx.room.Query;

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
}
