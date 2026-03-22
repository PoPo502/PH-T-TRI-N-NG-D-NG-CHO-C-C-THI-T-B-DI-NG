package com.example.cookapp

data class Store(
    val id: String,
    val name: String,
    val type: String,
    val distance: String,
    val address: String,
    val isOpen: Boolean,
    val rating: Double
)
