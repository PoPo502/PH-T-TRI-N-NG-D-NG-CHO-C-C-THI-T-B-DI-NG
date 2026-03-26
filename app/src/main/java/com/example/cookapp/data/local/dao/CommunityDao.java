package com.example.cookapp.data.local.dao;

import androidx.room.Dao;
import androidx.room.Insert;
import androidx.room.OnConflictStrategy;
import androidx.room.Query;

import com.example.cookapp.data.local.entity.PostCommentEntity;
import com.example.cookapp.data.local.entity.PostEntity;

import java.util.List;

@Dao
public interface CommunityDao {

    @Insert(onConflict = OnConflictStrategy.REPLACE)
    long insertPost(PostEntity post);

    @Query("SELECT * FROM posts ORDER BY created_at DESC")
    List<PostEntity> getAllPosts();

    @Query("SELECT * FROM posts WHERE id = :postId")
    PostEntity getPostById(int postId);

    @Query("UPDATE posts SET likes = likes + 1 WHERE id = :postId")
    void incrementLikes(int postId);

    @Insert
    void insertComment(PostCommentEntity comment);

    @Query("SELECT * FROM post_comments WHERE post_id = :postId ORDER BY created_at ASC")
    List<PostCommentEntity> getCommentsByPost(int postId);

    @Query("DELETE FROM posts")
    void deleteAllPosts();

    @Query("DELETE FROM post_comments")
    void deleteAllComments();
}
