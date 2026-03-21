package com.example.cookapp

data class Recipe(
    val title: String,
    val calories: String,
    val time: String,
    val imageResId: Int,
    val likes: String = "200",
    val comments: String = "20"
)