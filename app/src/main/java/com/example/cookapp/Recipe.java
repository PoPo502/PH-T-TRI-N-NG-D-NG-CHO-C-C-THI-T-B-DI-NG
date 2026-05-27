package com.example.cookapp;

import com.google.gson.annotations.SerializedName;

/**
 * Model cong thuc nau an.
 *
 * Vai tro:
 * - Gson dung class nay de anh xa JSON backend thanh object Java.
 * - RecipeAdapter dung class nay de hien thi tung item trong RecyclerView.
 * - RecipeRepository fallback tu Room cung map RecipeEntity thanh Recipe.
 *
 * File nay nam o tang model, khong goi API va khong thao tac UI truc tiep.
 */
public class Recipe {
    // ===================== Core fields dung cho danh sach =====================

    // id dung de mo man hinh chi tiet: Intent putExtra("recipe_id", recipe.getId()).
    private int id;

    // Ten cong thuc hien thi tren card va dung de tim kiem theo search keyword.
    private String title;

    // Backend tra calories, Android luu String de format linh hoat trong Adapter.
    @SerializedName("calories")
    private String calories;

    // Backend dung ten field cook_time, Android dung time de hien thi thoi gian nau.
    @SerializedName("cook_time")
    private String time;

    // URL anh mon an, duoc GlideHelper.loadRecipe() dung de load vao ImageView.
    @SerializedName("image_url")
    private String imageUrl;

    // Category don tu backend cu, giu lai de tuong thich nguoc.
    @SerializedName("Category")
    private CategoryInfo category;

    // Danh sach category theo quan he nhieu-nhieu tu backend moi.
    @SerializedName("categories")
    private java.util.List<CategoryInfo> categories;

    /**
     * CategoryInfo la object con trong JSON response.
     * Vi du backend tra "categories": [{ "id": 1, "name": "Gia dinh" }].
     */
    public static class CategoryInfo {
        @SerializedName("name")
        public String name;

        @SerializedName("id")
        public int id;
    }

    // ===================== Detail fields dung cho man hinh chi tiet =====================

    // Mo ta cong thuc, thuong dung o man hinh chi tiet.
    private String description;

    // Do kho cua cong thuc.
    private String difficulty;

    // So khau phan.
    private int servings;

    // URL video huong dan neu cong thuc co video.
    @SerializedName("video_url")
    private String videoUrl;

    // URL thumbnail video neu backend co tra.
    @SerializedName("video_thumbnail_url")
    private String videoThumbnailUrl;

    // Ty le phu hop chi co khi goi API smart-fridge.
    // Voi man hinh tim kiem/loc binh thuong, gia tri nay thuong la null.
    @SerializedName("matchPercentage")
    private Integer matchPercentage;

    // ===================== Diet tags dung cho bo loc =====================

    // Backend tra danh sach dietTypes theo quan he Recipe <-> DietType.
    // Android dung danh sach nay de kiem tra cong thuc thuoc tag nao.
    @SerializedName("dietTypes")
    private java.util.List<DietTypeInfo> dietTypes;

    /**
     * Gan dietTypes khi Repository tao Recipe tu Room fallback.
     * Du lieu online duoc Gson gan tu dong, du lieu offline can set thu cong.
     */
    public void setDietTypes(java.util.List<DietTypeInfo> dietTypes) {
        this.dietTypes = dietTypes;
    }

    /**
     * DietTypeInfo dai dien mot tag che do an/kieng di ung.
     * id phai khop voi DietTagConstants ben Android va bang diet_types ben backend.
     */
    public static class DietTypeInfo {
        @SerializedName("name")
        public String name;

        @SerializedName("id")
        public int id;

        public DietTypeInfo(int id, String name) {
            this.id = id;
            this.name = name;
        }
    }

    /**
     * Kiem tra cong thuc co chua mot tag cu the hay khong.
     *
     * Ham nay la nen tang cho cac helper isVegetarian(), isKeto(), isGlutenFree()...
     * Neu dietTypes null hoac rong thi tra false de tranh NullPointerException.
     */
    public boolean hasTag(int tagId) {
        if (dietTypes == null || dietTypes.isEmpty()) return false;
        for (DietTypeInfo d : dietTypes) {
            if (d.id == tagId) return true;
        }
        return false;
    }

    // Cac helper dat ten theo nghiep vu, giup code UI de doc hon so voi viec so sanh id truc tiep.
    public boolean isVegetarian()  { return hasTag(com.example.cookapp.utils.DietTagConstants.VEGETARIAN); }
    public boolean isKeto()        { return hasTag(com.example.cookapp.utils.DietTagConstants.KETO); }
    public boolean isLowCarb()     { return hasTag(com.example.cookapp.utils.DietTagConstants.LOW_CARB); }
    public boolean isEatClean()    { return hasTag(com.example.cookapp.utils.DietTagConstants.EAT_CLEAN); }
    public boolean isGlutenFree()  { return hasTag(com.example.cookapp.utils.DietTagConstants.GLUTEN_FREE); }
    public boolean isDairyFree()   { return hasTag(com.example.cookapp.utils.DietTagConstants.DAIRY_FREE); }
    public boolean isSeafoodFree() { return hasTag(com.example.cookapp.utils.DietTagConstants.SEAFOOD_FREE); }
    public boolean isPeanutFree()  { return hasTag(com.example.cookapp.utils.DietTagConstants.PEANUT_FREE); }

    // ===================== Ingredients dung cho chi tiet/smart-fridge =====================

    // Danh sach nguyen lieu backend tra kem theo cong thuc.
    @SerializedName("ingredients")
    private java.util.List<IngredientInfo> ingredients;

    /**
     * IngredientInfo dai dien mot nguyen lieu cua cong thuc.
     * pivot chua du lieu cua bang trung gian RecipeIngredient.
     */
    public static class IngredientInfo {
        @SerializedName("name")
        public String name;

        @SerializedName("RecipeIngredient")
        public RecipeIngredientInfo pivot;
    }

    /**
     * Du lieu trung gian giua Recipe va Ingredient.
     * quantity/unit cho biet cong thuc can bao nhieu nguyen lieu.
     */
    public static class RecipeIngredientInfo {
        @SerializedName("quantity")
        public String quantity;

        @SerializedName("unit")
        public String unit;
    }

    // Constructor rong bat buoc cho Gson khi tao object tu JSON.
    public Recipe() {}

    /** Constructor ngan dung khi can tao Recipe don gian cho Adapter. */
    public Recipe(int id, String title, String calories, String time, String imageUrl) {
        this.id       = id;
        this.title    = title;
        this.calories = calories;
        this.time     = time;
        this.imageUrl = imageUrl;
    }

    /**
     * Constructor dung trong RecipeRepository fallback tu Room Entity.
     * Room luu id o dang int, nhung mot so code fallback truyen idStr nen can parse ve int.
     */
    public Recipe(String idStr, String title, String description, String cookTime,
                  String difficulty, int servings, String calories, String imageUrl) {
        try {
            this.id = Integer.parseInt(idStr);
        } catch (NumberFormatException ignored) {
            // Neu id local bi loi format thi giu gia tri mac dinh 0.
        }
        this.title       = title;
        this.description = description;
        this.time        = cookTime;
        this.difficulty  = difficulty;
        this.servings    = servings;
        this.calories    = calories;
        this.imageUrl    = imageUrl;
    }

    // ===================== Getters & Setters cho UI/Repository =====================

    public int getId() { return id; }
    public void setId(int id) { this.id = id; }

    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }

    public String getCalories() { return calories; }
    public void setCalories(String calories) { this.calories = calories; }

    public String getTime() { return time; }
    public void setTime(String time) { this.time = time; }

    public String getImageUrl() { return imageUrl; }
    public void setImageUrl(String imageUrl) { this.imageUrl = imageUrl; }

    /**
     * Lay ten danh muc dau tien cua cong thuc.
     * Uu tien categories theo quan he M-N, fallback ve Category cu neu backend chi tra category don.
     */
    public String getCategoryName() {
        if (categories != null && !categories.isEmpty()) {
            return categories.get(0).name;
        }
        return category != null ? category.name : null;
    }

    /**
     * Lay tat ca danh muc cua cong thuc de hien thi tren card.
     * Neu co nhieu danh muc, noi ten danh muc bang dau gach cheo de de doc.
     */
    public String getCategoriesString() {
        if (categories != null && !categories.isEmpty()) {
            StringBuilder sb = new StringBuilder();
            for (int i = 0; i < categories.size(); i++) {
                if (i > 0) sb.append(" / ");
                sb.append(categories.get(i).name);
            }
            return sb.toString();
        }
        return getCategoryName();
    }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public String getDifficulty() { return difficulty; }
    public void setDifficulty(String difficulty) { this.difficulty = difficulty; }

    public int getServings() { return servings; }
    public void setServings(int servings) { this.servings = servings; }

    public String getVideoUrl() { return videoUrl; }
    public void setVideoUrl(String videoUrl) { this.videoUrl = videoUrl; }

    public String getVideoThumbnailUrl() { return videoThumbnailUrl; }
    public void setVideoThumbnailUrl(String v) { this.videoThumbnailUrl = v; }

    public java.util.List<IngredientInfo> getIngredients() { return ingredients; }

    public Integer getMatchPercentage() { return matchPercentage; }
    public void setMatchPercentage(Integer matchPercentage) { this.matchPercentage = matchPercentage; }
}
