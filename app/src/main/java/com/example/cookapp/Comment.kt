package com.example.cookapp

data class Comment(
    val id: String,
    val author: String,
    val date: String,
    val text: String,
    val isOwn: Boolean
)
