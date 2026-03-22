package com.example.cookapp

data class Post(
    val id: String,
    val author: String,
    val timeAgo: String,
    val content: String,
    val imgResId: Int,
    var likes: Int,
    var comments: Int,
    var liked: Boolean
)
