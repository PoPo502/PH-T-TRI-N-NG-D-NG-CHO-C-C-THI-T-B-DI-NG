package com.example.cookapp.api;

import com.example.cookapp.Post;
import com.example.cookapp.Recipe;
import com.example.cookapp.Review;

import java.util.List;

import retrofit2.Call;
import retrofit2.http.Body;
import retrofit2.http.GET;
import retrofit2.http.POST;
import retrofit2.http.Path;

public interface ApiService {

    // 1. Lấy toàn bộ danh sách công thức
    @GET("api/recipes")
    Call<List<Recipe>> getAllRecipes();

    // 2. Lấy công thức theo danh mục
    @GET("api/recipes/category/{id}")
    Call<List<Recipe>> getRecipesByCategory(@Path("id") int categoryId);

    // 3. Lấy toàn bộ bài viết cộng đồng
    @GET("api/community/posts")
    Call<List<Post>> getCommunityPosts();

    // 4. Đăng bài viết cộng đồng
    @POST("api/community/posts")
    Call<Post> createPost(@Body Post newPost);

    // 5. Lấy danh sách đánh giá của món ăn
    @GET("api/recipes/{id}/reviews")
    Call<List<Review>> getRecipeReviews(@Path("id") int recipeId);

    // 6. Gửi đánh giá cho món ăn
    @POST("api/recipes/{id}/reviews")
    Call<Review> createReview(@Path("id") int recipeId, @Body Review newReview);
}
