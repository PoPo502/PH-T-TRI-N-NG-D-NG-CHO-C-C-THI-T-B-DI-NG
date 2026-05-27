package com.example.cookapp.utils;

/**
 * Ma dinh danh cac tag che do an va kieng/di ung.
 *
 * Cac gia tri nay phai khop voi bang diet_types tren backend.
 * RecipeListActivity dung cac hang so nay de tao chuoi diet_or/diet_and,
 * backend routes/recipes.js dung cac id tu query de loc bang RecipeDietType.
 */
public final class DietTagConstants {
    // Nhom diet_or: cong thuc chi can thoa mot trong cac tag nay.
    public static final int VEGETARIAN  = 1;
    public static final int KETO        = 2;
    public static final int LOW_CARB    = 3;
    public static final int EAT_CLEAN   = 4;

    // Nhom diet_and: cong thuc phai dong thoi thoa cac dieu kien duoc chon.
    public static final int GLUTEN_FREE = 5;
    public static final int DAIRY_FREE  = 6;
    public static final int SEAFOOD_FREE = 7;
    public static final int PEANUT_FREE = 8;

    private DietTagConstants() {}
}
