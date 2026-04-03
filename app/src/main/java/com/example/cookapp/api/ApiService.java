package com.example.cookapp.api;

import com.example.cookapp.Recipe;
import com.example.cookapp.Review;
import com.example.cookapp.api.dto.AuthRequest;
import com.example.cookapp.api.dto.AuthResponse;
import com.example.cookapp.api.dto.CheckIngredientsRequest;
import com.example.cookapp.api.dto.FavoriteDto;
import com.example.cookapp.api.dto.GenericResponse;
import com.example.cookapp.api.dto.NotificationDto;
import com.example.cookapp.api.dto.PostDto;
import com.example.cookapp.api.dto.RegisterRequest;
import com.example.cookapp.api.dto.ReviewsResponse;
import com.example.cookapp.api.dto.ShoppingListResponse;
import com.example.cookapp.api.dto.StoreProductDto;
import com.example.cookapp.api.dto.SyncShoppingListRequest;
import com.example.cookapp.api.dto.SyncShoppingListRequest.ShoppingItem;
import com.example.cookapp.api.dto.ToggleFavoriteRequest;
import com.example.cookapp.api.dto.ToggleFavoriteResponse;
import com.example.cookapp.api.dto.UserDto;

import java.util.List;
import java.util.Map;

import retrofit2.Call;
import retrofit2.http.Body;
import retrofit2.http.DELETE;
import retrofit2.http.GET;
import retrofit2.http.PATCH;
import retrofit2.http.POST;
import retrofit2.http.Path;
import retrofit2.http.Query;

import okhttp3.RequestBody;
import okhttp3.ResponseBody;

public interface ApiService {

    // --- AUTH ---
    @POST("api/auth/login")
    Call<AuthResponse> login(@Body AuthRequest request);

    @POST("api/auth/register")
    Call<AuthResponse> register(@Body RegisterRequest request);

    @GET("api/auth/me")
    Call<UserDto> getMe();

    @PATCH("api/auth/profile")
    Call<GenericResponse> updateProfile(@Body UserDto profileUpdate);

    @GET("api/profile/stats")
    Call<com.example.cookapp.api.dto.ProfileStatsDto> getProfileStats();

    // --- RECIPES ---
    @GET("api/recipes")
    Call<List<Recipe>> getAllRecipes();

    @GET("api/recipes")
    Call<List<Recipe>> getRecipesByQuery(
        @Query("search") String search,
        @Query("category") Integer category,
        @Query("filters") String filters
    );

    @GET("api/recipes/category/{id}")
    Call<List<Recipe>> getRecipesByCategory(@Path("id") int categoryId);

    @GET("api/recipes/{id}")
    Call<Recipe> getRecipeDetail(@Path("id") int recipeId);

    @GET("api/recipes/{id}/steps")
    Call<List<com.example.cookapp.api.dto.RecipeStepDto>> getRecipeSteps(@Path("id") int recipeId);

    @GET("api/recipes/{id}/ingredients")
    Call<List<com.example.cookapp.api.dto.RecipeIngredientDto>> getRecipeIngredients(@Path("id") int recipeId);

    @GET("api/recipes/{id}/nutrition")
    Call<com.example.cookapp.api.dto.NutritionDto> getRecipeNutrition(@Path("id") int recipeId);

    @GET("api/recipes/recommendations")
    Call<List<Recipe>> getRecommendations();

    @POST("api/recipes/smart-fridge")
    Call<List<Recipe>> getSmartFridgeRecommendations(@Body com.example.cookapp.api.SmartFridgeRequest request);

    // --- REVIEWS ---
    @GET("api/recipes/{id}/reviews")
    Call<ReviewsResponse> getRecipeReviews(@Path("id") int recipeId);

    @POST("api/recipes/{id}/reviews")
    Call<Review> createReview(@Path("id") int recipeId, @Body Review newReview);

    @DELETE("api/recipes/{recipeId}/reviews/{reviewId}")
    Call<GenericResponse> deleteReview(
        @Path("recipeId")  int recipeId,
        @Path("reviewId")  int reviewId
    );

    // --- COMMUNITY ---
    @GET("api/community/posts")
    Call<List<PostDto>> getCommunityPosts();

    @GET("api/community/posts/{id}")
    Call<PostDto> getPostDetail(@Path("id") int postId);

    @POST("api/community/posts")
    Call<PostDto> createPost(@Body PostDto newPost);

    @POST("api/community/posts/{id}/comments")
    Call<PostDto.CommentDto> addComment(@Path("id") int postId, @Body PostDto.CommentDto comment);

    @POST("api/community/posts/{id}/like")
    Call<com.example.cookapp.api.dto.ToggleLikeResponse> toggleLike(@Path("id") int postId);

    @GET("api/community/posts/mine")
    Call<List<PostDto>> getMyPosts();

    @POST("api/community/posts/{id}/save")
    Call<GenericResponse> toggleSavePost(@Path("id") int postId);

    @GET("api/community/posts/saved")
    Call<List<PostDto>> getSavedPosts();

    // --- USER: FAVORITES (Requires Bearer Token) ---
    @GET("api/favorites")
    Call<List<FavoriteDto>> getFavorites();

    @GET("api/favorites/check/{recipeId}")
    Call<ToggleFavoriteResponse> checkFavorite(@Path("recipeId") int recipeId);

    @POST("api/favorites/toggle")
    Call<ToggleFavoriteResponse> toggleFavorite(@Body ToggleFavoriteRequest request);

    // --- USER: SHOPPING LIST ---
    @GET("api/shopping-list")
    Call<ShoppingListResponse> getShoppingList();

    @POST("api/shopping-list/sync")
    Call<GenericResponse> syncShoppingList(@Body SyncShoppingListRequest request);

    @POST("api/shopping-list/items")
    Call<GenericResponse> addShoppingItem(@Body ShoppingItem item);

    // --- USER: NOTIFICATIONS ---
    @GET("api/notifications")
    Call<List<NotificationDto>> getNotifications();

    @POST("api/notifications/{id}/read")
    Call<NotificationDto> markNotificationAsRead(@Path("id") int notificationId);

    // --- STORE PRODUCTS ---
    /** Tìm sản phẩm theo tên nguyên liệu và/hoặc cửa hàng */
    @GET("api/store-products")
    Call<List<StoreProductDto>> searchStoreProducts(
        @Query("q") String ingredientName,
        @Query("store") String storeName
    );

    /** Kiểm tra nhiều nguyên liệu → Map có sẵn không */
    @POST("api/store-products/check-ingredients")
    Call<Map<String, List<StoreProductDto>>> checkIngredients(@Body CheckIngredientsRequest request);

    // --- AI CHATBOT ---
    @POST("api/chat")
    Call<ResponseBody> sendChatMessage(@Body RequestBody body);
}
