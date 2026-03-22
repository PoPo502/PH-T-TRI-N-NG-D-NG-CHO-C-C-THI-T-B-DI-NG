package com.example.cookapp

data class CartItem(
    val id: String,
    val name: String,
    val price: Int,
    var qty: Int
)
