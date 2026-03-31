package com.example.cookapp;

import java.util.ArrayList;
import java.util.List;

public class CartManager {
    private static CartManager instance;
    private final List<CartItem> cartItems;

    private CartManager() {
        cartItems = new ArrayList<>();
    }

    public static synchronized CartManager getInstance() {
        if (instance == null) {
            instance = new CartManager();
        }
        return instance;
    }

    public List<CartItem> getCartItems() {
        return cartItems;
    }

    public void addOrUpdateItem(String id, String name, int price, int qtyChange) {
        addOrUpdateItem(id, name, "", price, qtyChange);
    }

    public void addOrUpdateItem(String id, String name, String unit, int price, int qtyChange) {
        for (CartItem item : cartItems) {
            if (item.getId().equals(id)) {
                int newQty = item.getQty() + qtyChange;
                if (newQty <= 0) {
                    cartItems.remove(item);
                } else {
                    item.setQty(newQty);
                }
                return;
            }
        }

        // Chưa có → thêm mới nếu qty > 0
        if (qtyChange > 0) {
            cartItems.add(new CartItem(id, name, unit, price, qtyChange));
        }
    }

    public void removeItem(String id) {
        cartItems.removeIf(item -> item.getId().equals(id));
    }

    public void clearCart() {
        cartItems.clear();
    }
}
