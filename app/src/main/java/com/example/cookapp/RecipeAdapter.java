package com.example.cookapp;

import android.view.LayoutInflater;
import android.view.View;
import android.view.ViewGroup;
import android.widget.ImageView;
import android.widget.TextView;
import androidx.annotation.NonNull;
import androidx.recyclerview.widget.RecyclerView;
import com.example.cookapp.utils.image.GlideHelper;
import java.util.List;

/**
 * Adapter hien thi danh sach cong thuc trong RecyclerView.
 *
 * Vai tro trong chuc nang tim kiem/loc:
 * - RecipeListActivity nhan ket qua tu Repository va cap nhat displayList.
 * - RecyclerView goi Adapter de tao item view va gan du lieu Recipe len item_recipe.xml.
 * - Khi nguoi dung bam vao item, Adapter bao lai Activity qua OnRecipeClickListener.
 */
public class RecipeAdapter extends RecyclerView.Adapter<RecipeAdapter.RecipeViewHolder> {

    /**
     * Callback khi nguoi dung chon mot cong thuc.
     * Activity truyen listener vao Adapter de mo RecipeDetailActivity.
     */
    public interface OnRecipeClickListener {
        void onItemClick(Recipe recipe);
    }

    // Danh sach cong thuc dang duoc RecyclerView hien thi.
    private List<Recipe> recipes;

    // Callback xu ly su kien click item.
    private OnRecipeClickListener listener;

    // Che do compact dung cho cac danh sach ngang/ngan neu man hinh khac can.
    private boolean isCompact;

    /** Constructor mac dinh cho man hinh danh sach cong thuc. */
    public RecipeAdapter(List<Recipe> recipes, OnRecipeClickListener listener) {
        this.recipes = recipes;
        this.listener = listener;
        this.isCompact = false;
    }

    /**
     * Constructor co tuy chon compact.
     * isCompact = true se thu nho chieu rong item de dung trong carousel/list ngang.
     */
    public RecipeAdapter(List<Recipe> recipes, OnRecipeClickListener listener, boolean isCompact) {
        this.recipes = recipes;
        this.listener = listener;
        this.isCompact = isCompact;
    }

    /**
     * ViewHolder giu tham chieu cac view trong item_recipe.xml.
     * Cach cache view nay giup RecyclerView cuon muot hon vi khong findViewById lap lai qua nhieu.
     */
    public static class RecipeViewHolder extends RecyclerView.ViewHolder {
        ImageView ivRecipe;
        TextView tvTitle, tvCalories, tvTime, tvCategory, tvDifficulty, tvMatchPercentage;

        public RecipeViewHolder(View view) {
            super(view);
            ivRecipe     = view.findViewById(R.id.iv_recipe);
            tvTitle      = view.findViewById(R.id.tv_recipe_title);
            tvCalories   = view.findViewById(R.id.tv_calories);
            tvTime       = view.findViewById(R.id.tv_recipe_time);
            tvCategory   = view.findViewById(R.id.tv_category);
            tvDifficulty = view.findViewById(R.id.tv_difficulty);
            tvMatchPercentage = view.findViewById(R.id.tv_match_percentage);
        }
    }

    /**
     * Thay the toan bo du lieu hien thi khi co ket qua tim kiem moi.
     * notifyDataSetChanged() bao RecyclerView render lai cac item.
     */
    public void updateRecipes(List<Recipe> newRecipes) {
        this.recipes = newRecipes;
        notifyDataSetChanged();
    }

    @NonNull
    @Override
    public RecipeViewHolder onCreateViewHolder(@NonNull ViewGroup parent, int viewType) {
        View view = LayoutInflater.from(parent.getContext()).inflate(R.layout.item_recipe, parent, false);
        
        // Neu compact, item chi chiem 75% chieu rong man hinh va co margin ben phai.
        if (isCompact) {
            ViewGroup.LayoutParams params = view.getLayoutParams();
            if (params != null) {
                params.width = (int) (parent.getContext().getResources().getDisplayMetrics().widthPixels * 0.75);
                view.setLayoutParams(params);
            }
            if (params instanceof ViewGroup.MarginLayoutParams) {
                ((ViewGroup.MarginLayoutParams) params).setMarginEnd(32);
            }
        }
        
        return new RecipeViewHolder(view);
    }

    /**
     * Gan du lieu Recipe vao mot item card.
     *
     * Ham nay duoc RecyclerView goi moi khi item xuat hien tren man hinh.
     * Vi RecyclerView tai su dung ViewHolder, tat ca field can duoc set day du moi lan bind.
     */
    @Override
    public void onBindViewHolder(@NonNull RecipeViewHolder holder, int position) {
        Recipe recipe = recipes.get(position);

        // Ten cong thuc.
        holder.tvTitle.setText(recipe.getTitle());

        // Hiển thị % phù hợp (AI-2)
        if (holder.tvMatchPercentage != null) {
            Integer matchPct = recipe.getMatchPercentage();
            if (matchPct != null) {
                holder.tvMatchPercentage.setVisibility(View.VISIBLE);
                holder.tvMatchPercentage.setText("✨ Có sẵn " + matchPct + "% nguyên liệu");
                
                // Đổi màu tuỳ theo %
                if (matchPct >= 80) holder.tvMatchPercentage.setTextColor(android.graphics.Color.parseColor("#388E3C")); // Xanh lá đậm
                else if (matchPct >= 40) holder.tvMatchPercentage.setTextColor(android.graphics.Color.parseColor("#F57C00")); // Cam
                else holder.tvMatchPercentage.setTextColor(android.graphics.Color.parseColor("#D32F2F")); // Đỏ (ít trùng khớp)
            } else {
                holder.tvMatchPercentage.setVisibility(View.GONE);
            }
        }

        // Calories — hiển thị số + kcal
        String cal = recipe.getCalories();
        if (cal != null && !cal.isEmpty() && !cal.equals("0")) {
            try {
                int c = (int) Double.parseDouble(cal);
                holder.tvCalories.setText(c + " kcal");
            } catch (NumberFormatException e) {
                holder.tvCalories.setText(cal + " kcal");
            }
        } else {
            holder.tvCalories.setText("— kcal");
        }

        // Cook time — hiển thị số + phút
        String t = recipe.getTime();
        if (t != null && !t.isEmpty() && !t.equals("0")) {
            try {
                int min = (int) Double.parseDouble(t);
                holder.tvTime.setText("⏱ " + min + " phút");
            } catch (NumberFormatException e) {
                holder.tvTime.setText("⏱ " + t + " phút");
            }
        } else {
            holder.tvTime.setText("— phút");
        }

        // Danh mục — hiển thị tất cả, cách nhau bằng " · "
        if (holder.tvCategory != null) {
            String cat = recipe.getCategoriesString();
            holder.tvCategory.setText(cat != null && !cat.isEmpty() ? cat : "");
        }

        // Độ khó
        if (holder.tvDifficulty != null) {
            String diff = recipe.getDifficulty();
            holder.tvDifficulty.setText(diff != null && !diff.isEmpty() ? diff : "");
        }

        // Load anh tu URL/local resource bang GlideHelper.
        GlideHelper.loadRecipe(holder.itemView.getContext(), recipe.getImageUrl(), holder.ivRecipe);

        // Click item: bao ve Activity de mo man hinh chi tiet voi recipe_id.
        holder.itemView.setOnClickListener(v -> {
            if (listener != null) listener.onItemClick(recipe);
        });
    }

    /** So item RecyclerView can hien thi. */
    @Override
    public int getItemCount() {
        return recipes.size();
    }
}
