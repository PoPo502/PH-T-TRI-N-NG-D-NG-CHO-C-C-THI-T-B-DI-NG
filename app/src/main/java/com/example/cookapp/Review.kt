package com.example.cookapp

data class Review(
    val id: String,
    val authorName: String,
    val rating: Int,
    val date: String,
    val content: String,
    val isCurrentUser: Boolean = false
)
