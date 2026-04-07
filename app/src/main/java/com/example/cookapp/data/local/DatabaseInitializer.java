package com.example.cookapp.data.local;

import android.os.AsyncTask;

import com.example.cookapp.data.local.entity.*;

import java.util.Arrays;
import java.util.List;

/**
 * Nạp toàn bộ dữ liệu mẫu vào Room Database.
 * populateSync() được gọi từ RecipeListActivity background thread.
 */
public class DatabaseInitializer {

    public static void populateAsync(final AppDatabase db) {
        new AsyncTask<Void, Void, Void>() {
            @Override
            protected Void doInBackground(Void... voids) {
                populateDB(db);
                return null;
            }
        }.execute();
    }

    /** Gọi trực tiếp từ background thread — KHÔNG gọi trên Main Thread */
    public static void populateSync(final AppDatabase db) {
        populateDB(db);
    }

    private static void populateDB(final AppDatabase db) {
        synchronized (AppDatabase.class) {
            // Seed lại khi DB trống hoặc thiếu dữ liệu (version bump sẽ xóa toàn bộ)
            if (db.recipeDao().countRecipes() >= 30)
                return;

        // Xóa sạch toàn bộ dữ liệu cũ ở TẤT CẢ bảng trước khi seed lại
        db.recipeDao().deleteAllRecipes();
        db.recipeDao().deleteAllSteps();
        db.recipeDao().deleteAllRecipeIngredients();
        db.nutritionDao().deleteAll();
        db.favoriteReviewDao().deleteAllFavorites();
        db.favoriteReviewDao().deleteAllReviews();
        db.communityDao().deleteAllPosts();
        db.communityDao().deleteAllComments();
        db.communityDao().deleteAllLikes();
        db.shoppingDao().deleteAll();
        // Since we bumped version destructively, we don't need to deleteAllUsers/Orders
        // explicitly.

        db.runInTransaction(() -> {

            // ================================================================
            // 0. USERS (Seed Data)
            // ================================================================
            UserEntity u1 = new UserEntity();
            u1.email = "demo@cookapp.com";
            u1.password = "123456";
            u1.fullName = "Phạm Minh Tâm";
            u1.address = "02 Phan Châu Trinh, Hưng Yên";
            u1.phoneNumber = "0391234567";
            u1.createdAt = System.currentTimeMillis();
            db.userDao().insertUser(u1);

            UserEntity u2 = new UserEntity();
            u2.email = "test@cookapp.com";
            u2.password = "123456";
            u2.fullName = "Khắc Trí";
            u2.address = "Đà Nẵng";
            u2.phoneNumber = "0987654321";
            u2.createdAt = System.currentTimeMillis();
            db.userDao().insertUser(u2);
            // 1. CATEGORIES
            // ================================================================
            insertCat(db, 1, "Gia đình",    SERVER_BASE + "/images/categories/gia_dinh.jpg");
            insertCat(db, 2, "Lành mạnh",   SERVER_BASE + "/images/categories/lanh_manh.jpg");
            insertCat(db, 3, "Tráng miệng", SERVER_BASE + "/images/categories/trangmieng.jpg");
            insertCat(db, 4, "Bánh",        SERVER_BASE + "/images/categories/banh.jpg");
            insertCat(db, 5, "Nhanh & dễ",  SERVER_BASE + "/images/categories/nhanh_va_de.jpg");
            insertCat(db, 6, "Đặc sản",     SERVER_BASE + "/images/categories/dac_san_vung_mien.jpg");
            insertCat(db, 7, "Chay",        SERVER_BASE + "/images/categories/chay.jpg");
            insertCat(db, 8, "Món nướng",   SERVER_BASE + "/images/categories/nuong.jpg");


            // ================================================================
            // 2. DIET TYPES
            // ================================================================
            insertDiet(db, 1, "Thông thường");
            insertDiet(db, 2, "Ăn chay");
            insertDiet(db, 3, "Keto");
            insertDiet(db, 4, "Low-carb");
            insertDiet(db, 5, "Gluten-free");

            // ================================================================
            // 3. INGREDIENTS (60 nguyên liệu – ảnh + đơn vị + giá)
            // ================================================================
            insertIng(db, 1,  "Thịt gà",     "https://dochienxienque.com/wp-content/uploads/2021/02/Dui-Ga-Chien-Xu-1536x1081.jpg", "500g",  45000);
            insertIng(db, 2,  "Sả",           "https://posapp.vn/wp-content/uploads/2022/06/menu-nha-hang-HCN.jpg", "100g",   8000);
            insertIng(db, 3,  "Ớt",           "https://posapp.vn/wp-content/uploads/2022/06/menu-nha-hang-HCN.jpg", "100g",   5000);
            insertIng(db, 4,  "Đậu phụ",      "https://posapp.vn/wp-content/uploads/2022/06/menu-nha-hang-HCN.jpg", "300g",  12000);
            insertIng(db, 5,  "Cà chua",      "https://tunaucom123.com.vn/wp-content/uploads/2022/12/do-chua-an-com-tam-1.jpg", "500g",  15000);
            insertIng(db, 6,  "Hành tây",     "https://posapp.vn/wp-content/uploads/2022/06/menu-nha-hang-HCN.jpg", "1 củ",   5000);
            insertIng(db, 7,  "Trứng gà",     "https://posapp.vn/wp-content/uploads/2022/06/menu-nha-hang-HCN.jpg", "10 quả", 30000);
            insertIng(db, 8,  "Thịt bò",      "https://thuthuatnhanh.com/wp-content/uploads/2022/09/hinh-nen-powerpoint-chu-de-mon-an-dep-don-gian.jpeg", "500g",  120000);
            insertIng(db, 9,  "Bánh phở",     "https://posapp.vn/wp-content/uploads/2022/06/menu-nha-hang-HCN.jpg", "500g",  18000);
            insertIng(db, 10, "Nước mắm",     "https://posapp.vn/wp-content/uploads/2022/06/menu-nha-hang-HCN.jpg", "1 chai", 25000);
            insertIng(db, 11, "Đường",        "https://posapp.vn/wp-content/uploads/2022/06/menu-nha-hang-HCN.jpg", "1kg",    22000);
            insertIng(db, 12, "Tiêu",         "https://posapp.vn/wp-content/uploads/2022/06/menu-nha-hang-HCN.jpg", "50g",    15000);
            insertIng(db, 13, "Tỏi",          "https://posapp.vn/wp-content/uploads/2022/06/menu-nha-hang-HCN.jpg", "100g",   8000);
            insertIng(db, 14, "Gừng",         "https://posapp.vn/wp-content/uploads/2022/06/menu-nha-hang-HCN.jpg", "100g",   7000);
            insertIng(db, 15, "Bột chiên",    "https://didongviet.vn/dchannel/wp-content/uploads/2022/12/mon-an-ngay-tet-didongviet.jpg", "500g",  18000);
            insertIng(db, 16, "Sữa tươi",     "https://posapp.vn/wp-content/uploads/2022/06/menu-nha-hang-HCN.jpg", "1L",     32000);
            insertIng(db, 17, "Thịt heo",     "http://pvhttnt.vn/wp-content/uploads/2022/11/banh-trang-cuon-thit-heo-da-nang-ivivu-5.jpg", "500g",  75000);
            insertIng(db, 18, "Rau cải",      "https://noipho.vn/wp-content/uploads/2022/09/nhung-loai-rau-an-pho-nhat-dinh-phai-co-7.jpg", "300g",  12000);
            insertIng(db, 19, "Nước dừa",     "https://posapp.vn/wp-content/uploads/2022/06/menu-nha-hang-HCN.jpg", "1 trái", 15000);
            insertIng(db, 20, "Bánh mì",      "https://png.pngtree.com/background/20250205/original/pngtree-cheese-burger-background-hd-images-food-photography-picture-image_15312195.jpg", "1 ổ",   6000);
            insertIng(db, 21, "Khoai tây",    "https://product.hstatic.net/200000582249/product/khoai_tay_chien_9572ca98e77744ae9d608e7350096be2_master.jpg", "500g",  18000);
            insertIng(db, 22, "Cà rốt",       "https://posapp.vn/wp-content/uploads/2022/06/menu-nha-hang-HCN.jpg", "500g",  12000);
            insertIng(db, 23, "Nấm hương",    "https://thuthuatnhanh.com/wp-content/uploads/2022/09/hinh-nen-powerpoint-chu-de-mon-an-dep-don-gian.jpeg", "200g",  25000);
            insertIng(db, 24, "Tôm sú",       "https://mekongreststop.com/images/stories/virtuemart/product/37---tom-su-ram-man.jpg", "500g",  150000);
            insertIng(db, 25, "Cua biển",     "https://cdn2.fptshop.com.vn/unsafe/Uploads/images/tin-tuc/164296/Originals/hap-cua-bao-nhieu-phut-2.JPG", "1 con",  90000);
            insertIng(db, 26, "Bún tươi",     "https://posapp.vn/wp-content/uploads/2022/06/menu-nha-hang-HCN.jpg", "500g",  15000);
            insertIng(db, 27, "Gạo tẻ",       "https://posapp.vn/wp-content/uploads/2022/06/menu-nha-hang-HCN.jpg", "1kg",   25000);
            insertIng(db, 28, "Dầu hào",      "https://posapp.vn/wp-content/uploads/2022/06/menu-nha-hang-HCN.jpg", "200ml", 20000);
            insertIng(db, 29, "Hành lá",      "https://posapp.vn/wp-content/uploads/2022/06/menu-nha-hang-HCN.jpg", "100g",   5000);
            insertIng(db, 30, "Rau muống",    "https://rauxanh.net/wp-content/uploads/2019/05/rau-muong.png", "500g",  10000);
            insertIng(db, 31, "Cá hồi",       "https://posapp.vn/wp-content/uploads/2022/06/menu-nha-hang-HCN.jpg", "500g",  200000);
            insertIng(db, 32, "Cá lóc",       "https://posapp.vn/wp-content/uploads/2022/06/menu-nha-hang-HCN.jpg", "1 con",  55000);
            insertIng(db, 33, "Mực ống",      "https://posapp.vn/wp-content/uploads/2022/06/menu-nha-hang-HCN.jpg", "500g",   90000);
            insertIng(db, 34, "Bơ lạt",       "https://posapp.vn/wp-content/uploads/2022/06/menu-nha-hang-HCN.jpg", "250g",   45000);
            insertIng(db, 35, "Kem tươi",     "https://mixuediemdien.com/wp-content/uploads/2023/07/menu-mixue.jpg", "200ml",  35000);
            insertIng(db, 36, "Phô mai",      "https://hinhnen4k.com/wp-content/uploads/2023/03/pho-mai-que-cute-1.jpg", "200g",   55000);
            insertIng(db, 37, "Thịt bò băm",  "https://cdn.pixabay.com/photo/2020/05/28/08/49/soup-5230475_1280.jpg", "500g",  110000);
            insertIng(db, 38, "Gân bò",       "http://learningvietnamese.edu.vn/wp-content/uploads/2022/10/vietnamese-food-vocabulary-bun-bo-1.jpg", "500g",   70000);
            insertIng(db, 39, "Sườn non",     "https://i.ytimg.com/vi/cJu6tFJe_Gc/maxresdefault.jpg", "500g",   95000);
            insertIng(db, 40, "Dưa hấu",      "https://png.pngtree.com/background/20220723/original/pngtree-watermelon-fruit-hd-photography-material-picture-image_1736617.jpg", "1 trái",45000);
            insertIng(db, 41, "Hạt sen",      "https://posapp.vn/wp-content/uploads/2022/06/menu-nha-hang-HCN.jpg", "200g",  40000);
            insertIng(db, 42, "Đậu xanh",     "https://tiki.vn/blog/wp-content/uploads/2023/04/cach-nau-xoi-dau-xanh.jpg", "500g",  25000);
            insertIng(db, 43, "Đậu đỏ",       "https://posapp.vn/wp-content/uploads/2022/06/menu-nha-hang-HCN.jpg", "500g",  28000);
            insertIng(db, 44, "Gạo nếp",      "https://posapp.vn/wp-content/uploads/2022/06/menu-nha-hang-HCN.jpg", "1kg",   32000);
            insertIng(db, 45, "Lá dứa",       "https://posapp.vn/wp-content/uploads/2022/06/menu-nha-hang-HCN.jpg", "100g",    5000);
            insertIng(db, 46, "Nước cốt dừa", "https://posapp.vn/wp-content/uploads/2022/06/menu-nha-hang-HCN.jpg", "400ml", 20000);
            insertIng(db, 47, "Lá chanh",     "https://chanhthai.vn/wp-content/uploads/2023/08/mon-an-tu-la-chanh-say-kho.png", "50g",    5000);
            insertIng(db, 48, "Bơ sáp",       "https://posapp.vn/wp-content/uploads/2022/06/menu-nha-hang-HCN.jpg", "2 trái", 30000);
            insertIng(db, 49, "Chuối",        "https://posapp.vn/wp-content/uploads/2022/06/menu-nha-hang-HCN.jpg", "1 nải",  20000);
            insertIng(db, 50, "Cà phê đen",   "https://posapp.vn/wp-content/uploads/2022/06/menu-nha-hang-HCN.jpg", "100g",  50000);
            insertIng(db, 51, "Rượu vang đỏ", "https://thekeywine.vn/wp-content/uploads/2022/08/do-nguoi-uong-ruou-vang.jpg", "1 chai",120000);
            insertIng(db, 52, "Mật ong",      "https://www.huongnghiepaau.com/wp-content/uploads/2018/06/ga-nuong-mat-ong.jpg", "500ml",  95000);
            insertIng(db, 53, "Mayonnaise",   "https://png.pngtree.com/png-vector/20240818/ourlarge/pngtree-delicious-mayonnaise-perfecting-your-sandwiches-and-salads-png-image_13533638.png", "250ml",  35000);
            insertIng(db, 54, "Mù tạt",       "https://didongviet.vn/dchannel/wp-content/uploads/2022/12/mon-an-ngay-tet-didongviet.jpg", "100ml",  22000);
            insertIng(db, 55, "Bột mì",       "https://thuthuatnhanh.com/wp-content/uploads/2022/09/hinh-nen-powerpoint-chu-de-mon-an-dep-don-gian.jpeg", "1kg",    18000);
            insertIng(db, 56, "Bột năng",     "https://posapp.vn/wp-content/uploads/2022/06/menu-nha-hang-HCN.jpg", "500g",   15000);
            insertIng(db, 57, "Thịt vịt",     "https://thuthuatnhanh.com/wp-content/uploads/2022/09/hinh-nen-powerpoint-chu-de-mon-an-dep-don-gian.jpeg", "1 con",  120000);
            insertIng(db, 58, "Cá chép",      "https://posapp.vn/wp-content/uploads/2022/06/menu-nha-hang-HCN.jpg", "1 con",   60000);
            insertIng(db, 59, "Mộc nhĩ",      "https://posapp.vn/wp-content/uploads/2022/06/menu-nha-hang-HCN.jpg", "100g",   12000);
            insertIng(db, 60, "Bột nghệ",     "https://posapp.vn/wp-content/uploads/2022/06/menu-nha-hang-HCN.jpg", "100g",   15000);



            // ================================================================
            // 4. RECIPES (12 công thức)
            // ================================================================
            insertRecipe(db, 1, "Gà xào sả ớt",
                    "Món ăn đưa cơm thơm ngon đậm vị sả và ớt, phù hợp cả nhà.",
                    "https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?q=80&w=800&auto=format&fit=crop",
                    30, "Dễ", 4, 350, 1, 1,
                    "https://i.vietgiaitri.com/2020/10/9/nhung-mon-an-dat-do-o-viet-nam-a96-5284176.jpg");
            insertRecipe(db, 2, "Đậu phụ sốt cà chua",
                    "Món chay thanh đạm, giàu protein, phù hợp chế độ ăn chay.",
                    "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=800&auto=format&fit=crop",
                    20, "Rất dễ", 2, 180, 7, 2, null);
            insertRecipe(db, 3, "Bún bò Huế",
                    "Đặc sản xứ Huế với nước dùng đậm đà, thịt bò mềm tan và vị cay đặc trưng.",
                    "https://images.unsplash.com/photo-1555126634-323283e090fa?q=80&w=800&auto=format&fit=crop",
                    90, "Trung bình", 4, 480, 6, 1,
                    "http://bunbohueanhoa.vn/thumb/1366x698/1/upload/hinhanh/197386080631555.jpg");
            insertRecipe(db, 4, "Phở Bò truyền thống",
                    "Phở bò Hà Nội với nước dùng trong, ngọt tự nhiên từ xương bò hầm kỹ.",
                    "https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?q=80&w=800&auto=format&fit=crop",
                    120, "Khó", 4, 420, 6, 1, null);
            insertRecipe(db, 5, "Bánh mì trứng ốp la",
                    "Bữa sáng nhanh gọn 10 phút, đủ năng lượng cho cả ngày làm việc.",
                    "https://images.unsplash.com/photo-1509722747041-616f39b57569?q=80&w=800&auto=format&fit=crop",
                    10, "Rất dễ", 1, 320, 5, 1, null);
            insertRecipe(db, 6, "Canh rau cải nấu thịt heo",
                    "Canh thanh mát giải nhiệt, bổ dưỡng và dễ nấu cho bữa cơm gia đình.",
                    "https://images.unsplash.com/photo-1548943487-a2e4142f5bf2?q=80&w=800&auto=format&fit=crop",
                    20, "Dễ", 3, 150, 1, 1, null);
            insertRecipe(db, 7, "Cơm rang dưa bò",
                    "Cơm rang thơm ngon từ thịt bò và dưa cải muối, nhanh gọn cho bữa trưa.",
                    "https://images.unsplash.com/photo-1512058564366-18510be0b201?q=80&w=800&auto=format&fit=crop",
                    15, "Dễ", 2, 400, 5, 1, null);
            insertRecipe(db, 8, "Tôm xào bông cải",
                    "Tôm tươi xào với bông cải xanh giòn ngọt, ít dầu mỡ và giàu dinh dưỡng.",
                    "https://images.unsplash.com/photo-1625943555419-56a2cb596640?q=80&w=800&auto=format&fit=crop",
                    20, "Dễ", 3, 220, 2, 1, null);
            insertRecipe(db, 9, "Súp bí đỏ kem",
                    "Súp bí đỏ mịn mượt, béo nhẹ từ kem tươi, thích hợp mùa đông.",
                    "https://images.unsplash.com/photo-1574484284002-952d92456975?q=80&w=800&auto=format&fit=crop",
                    30, "Dễ", 4, 160, 2, 1, null);
            insertRecipe(db, 10, "Gỏi cuốn tôm thịt",
                    "Gỏi cuốn Việt Nam truyền thống với tôm, thịt, rau sống và tương hoisin.",
                    "https://images.unsplash.com/photo-1623184663110-891d4d3cc8cd?q=80&w=800&auto=format&fit=crop",
                    40, "Trung bình", 4, 180, 6, 1,
                    "https://phi.emartmall.com.vn/image/cache/catalog/products/2312820000000/2312820000000-600x600.jpg");
            insertRecipe(db, 11, "Chả giò (Nem rán)",
                    "Chả giò giòn rụm với nhân thịt và rau củ đậm đà, kèm nước chấm chua ngọt.",
                    "https://images.unsplash.com/photo-1596797038530-2c107229654b?q=80&w=800&auto=format&fit=crop",
                    60, "Trung bình", 6, 280, 6, 1, null);
            insertRecipe(db, 12, "Bánh flan caramel",
                    "Bánh flan mềm mịn như lụa, thơm béo với lớp caramel đắng nhẹ đẹp mắt.",
                    "https://images.unsplash.com/photo-1495147466023-ac5c588e2e94?q=80&w=800&auto=format&fit=crop",
                    50, "Trung bình", 6, 190, 3, 1, null);
            insertRecipe(db, 13, "Gà kho gừng",
                    "Đậm đà hương vị truyền thống, thịt gà săn chắc thấm đều gia vị và gừng đập dập thơm lừng.",
                    "https://daotaobeptruong.vn/wp-content/uploads/2021/01/ga-kho-gung.jpg",
                    40, "Dễ", 4, 380, 1, 1, null);
            insertRecipe(db, 14, "Cà ri gà nước cốt dừa",
                    "Cà ri vàng óng thơm nức mũi, thịt gà mềm tan thấm đẫm vị béo của sữa dừa tươi.",
                    "https://monngonmoingay.com/wp-content/uploads/2008/04/ca-ri-ga-880.jpg",
                    50, "Trung bình", 5, 520, 1, 1, null);
            insertRecipe(db, 15, "Mì Ý Bolognese Dễ Làm",
                    "Phiên bản mì Ý sốt thịt bò bằm chuẩn vị Âu, nhanh gọn và cực kỳ hấp dẫn cho gia đình.",
                    "https://img-global.cpcdn.com/recipes/8c1d026c7fa6d252/680x482cq70/mỳ-y-sốt-bolognese-spaghetti-bolognese-phien-bản-bơi-trong-pho-mai-recipe-main-photo.jpg",
                    35, "Dễ", 3, 610, 6, 1, null);
            insertRecipe(db, 16, "Salad Cá Hồi Áp Chảo",
                    "Cá hồi Nauy áp chảo da giòn, rưới xốt mù tạt mật ong ăn kèm xà lách tươi xanh tươi không bị ngán.",
                    "http://sushiworld.com.vn/wp-content/uploads/2023/06/salad-ca-hoi-xong-khoi.png",
                    25, "Trung bình", 2, 340, 2, 2, null);
            insertRecipe(db, 17, "Bánh xèo miền Tây",
                    "Bánh xèo viền mỏng giòn rụm màu nghệ, nhân tôm sú, thịt ba rọi và đậu xanh cuốn bánh tráng.",
                    "https://toplist.vn/images/800px/banh-xeo-690281.jpg",
                    60, "Khó", 4, 390, 6, 1, null);
            insertRecipe(db, 18, "Lẩu Thái chua cay",
                    "Nước dùng Tomyum chua cay, ngập tràn hải sản tôm mực và rau nấm thanh mát.",
                    "https://amthucchaytue.com/wp-content/uploads/2023/06/Lau-Thai-Chua-Cay-e1686045923626.png",
                    40, "Dễ", 6, 280, 1, 1, null);
            insertRecipe(db, 19, "Vịt Nấu Chao",
                    "Thịt vịt được ninh nhừ trong nước cốt dừa và chao đỏ đặc trưng miền Tây Nam Bộ cực đưa cơm.",
                    "https://statics.didau.com/image/2022/12/27/bba31a60b20e4218b0860bbf24677110.jpg",
                    70, "Trung bình", 4, 580, 1, 1, null);
            insertRecipe(db, 20, "Cháo gà đậu xanh",
                    "Cực kỳ phù hợp cho bữa sáng dinh dưỡng hoặc bữa ăn dặm bồi bổ cơ thể, tốt cho tiêu hóa.",
                    "https://www.hoidaubepaau.com/wp-content/uploads/2019/08/chao-ga-dau-xanh.jpg",
                    90, "Rất dễ", 4, 270, 1, 1, null);
            insertRecipe(db, 21, "Xôi lá dứa cốt dừa",
                    "Hạt nếp dẻo thơm ngấm đều màu xanh lá dứa, kẹp đậu xanh giã nhuyễn mộc mạc thơm lừng.",
                    "https://i.ytimg.com/vi/YD3RS8Hd-z4/maxresdefault.jpg",
                    60, "Trung bình", 4, 350, 6, 1, null);
            insertRecipe(db, 22, "Chè bưởi sầu riêng",
                    "Mùi sầu riêng nức mũi, múi bưởi giòn sần sật và nước cốt dừa trắng muốt ngọt dịu.",
                    "https://media.vov.vn/sites/default/files/styles/large/public/2023-02/sau-rieng-2-1324.jpg",
                    90, "Khó", 5, 210, 3, 1, null);
            insertRecipe(db, 23, "Cơm chiên Dương Châu",
                    "Cơm nguội chiên trên lửa cực lớn để hạt cơm nhảy múa bung xốp, ngập tràn lạp xưởng và tôm khô.",
                    "https://didongviet.vn/dchannel/wp-content/uploads/2022/12/mon-an-ngay-tet-didongviet.jpg",
                    20, "Dễ", 3, 430, 5, 1, null);
            insertRecipe(db, 24, "Thịt heo kho trứng cuốc",
                    "Hương vị đậm đà không thể thiếu trong ngày tết Việt, kho nhừ với nước dừa tươi đỏ au.",
                    "https://i.ytimg.com/vi/1dygfn3TQSs/maxresdefault.jpg",
                    120, "Trung bình", 6, 620, 1, 1, null);
            insertRecipe(db, 25, "Sườn heo nướng mật ong",
                    "Sườn non ướp mật ong, sa tế và dầu mè qua đêm. Lên lò nướng lửa nhỏ cháy xém sực sực.",
                    "https://vuongquocruou.vn/wp-content/uploads/2024/12/suon-heo-nuong-mat-ong.png",
                    60, "Trung bình", 4, 480, 8, 1, null);
            insertRecipe(db, 26, "Rau câu cốt dừa",
                    "Món tráng miệng giòn dai thanh mát dễ làm, tạo lớp đẹp mắt từ nước dừa tươi 100%.",
                    "https://daylambanh.edu.vn/wp-content/uploads/2019/12/rau-cau-dua-trang-mieng-600x400.jpg",
                    20, "Rất dễ", 4, 120, 3, 1, null);
            insertRecipe(db, 27, "Sinh tố Bơ truyền thống",
                    "Bơ sáp béo ngậy xay nhuyễn cùng sữa đặc và đá xay tạo thành hỗn hợp mát lạnh bổ dưỡng.",
                    "http://img.handmadev.com/photos/2024/06/cong-thuc-sinh-to-bo-chuoi-1.jpg",
                    10, "Rất dễ", 2, 280, 3, 1, null);
            insertRecipe(db, 28, "Trà sữa trân châu đường đen",
                    "Cách làm ly trà sữa trân châu không kém cạnh thương hiệu lớn, đường đen The Alley chuẩn xịn.",
                    "https://sala.emartmall.com.vn/image/cache/catalog/products/8936024247331/8936024247331-600x600.jpg",
                    40, "Dễ", 2, 320, 3, 1, null);
            insertRecipe(db, 29, "Bò lúc lắc chảo gang",
                    "Bò cắt quân cờ xào lắc tay liên tục với ớt chuông, bò cháy cạnh nhưng mọng máu thơm phức.",
                    "https://i.ytimg.com/vi/MRH4fXRAACA/maxresdefault.jpg",
                    25, "Trung bình", 3, 420, 1, 1, null);
            insertRecipe(db, 30, "Miến Măng Gà Rừng",
                    "Thịt gà ta chạy bộ giòn sần sật nấu với măng khô và miến dong ngon ngọt tinh hoa đất trời.",
                    "https://i.ytimg.com/vi/uSiP-EQVhDo/maxresdefault.jpg",
                    40, "Dễ", 4, 230, 6, 1, null);

            // ================================================================
            // 5. RECIPE STEPS
            // ================================================================
            // R1: Gà xào sả ớt - NEW DATA
            insertStepFull(db, 1, 1, "Sơ chế và chần thịt gà", "Thịt gà (khoảng 700g đã lọc xương) đem rửa sạch.\n\nChần thịt gà qua nước sôi trong khoảng 20 giây để định hình miếng da gà, giúp việc thái sau đó dễ dàng và đẹp mắt hơn.", 20, 37);
            insertStepFull(db, 1, 2, "Thái thịt gà", "Thái thịt gà thành từng miếng mỏng vừa ăn.", 0, 53);
            insertStepFull(db, 1, 3, "Ướp gia vị", "Ướp thịt gà trong khoảng 10 - 15 phút với các gia vị sau:\n- 1 thìa canh nước mắm.\n- 1 thìa canh dầu hào.\n- 1/2 thìa đường.\n- Một chút hạt tiêu xay.\n- 1 thìa canh dầu ăn (để thịt không bị khô).", 900, 63);
            insertStepFull(db, 1, 4, "Sơ chế các nguyên liệu phụ", "Sả: Phần gốc đập dập, băm nhỏ; phần giữa thái lát mỏng.\n\nTỏi & Ớt cay: Băm nhỏ (lượng ớt tùy thuộc độ ăn cay của bạn).\n\nỚt xanh & Ớt đỏ: Thái sợi mỏng để tạo màu sắc và độ tươi.", 0, 98);
            insertStepFull(db, 1, 5, "Xào săn thịt gà", "Cho một ít dầu ăn vào chảo, để dầu nóng rồi cho thịt gà vào xào.\n\nĐể thịt gà ra nước tự nhiên và săn lại. Tiếp tục đảo cho đến khi phần nước cạn và thịt gà cháy cạnh vàng đều, phần da tiết ra mỡ. Sau đó trút thịt ra đĩa riêng.", 0, 126);
            insertStepFull(db, 1, 6, "Phi thơm gia vị", "Sử dụng chính phần mỡ gà vừa tiết ra (chừa lại một lượng vừa đủ), cho hỗn hợp sả băm, tỏi và ớt băm vào phi thơm trong khoảng 30 giây.\n\nThêm một chút bột ngũ vị hương (chỉ một ít để không bị nồng) và phần sả thái lát vào đảo đều.", 30, 169);
            insertStepFull(db, 1, 7, "Kết hợp và hoàn thiện", "Cho thịt gà đã xào vào lại chảo, đảo nhanh tay trên lửa lớn trong khoảng 1 phút. Bạn có thể nêm nếm lại cho vừa miệng.\n\nCuối cùng, cho ớt thái sợi vào đảo thêm khoảng 15 giây rồi tắt bếp.", 60, 199);

            // R2: Đậu phụ sốt cà chua
            insertStepFull(db, 2, 1, "Sơ chế đậu phụ", "Sử dụng khoảng 5 miếng đậu phụ trắng (600g).\n\nCắt mỗi miếng làm 4 phần đều nhau.\n\nKhứa sâu khoảng 1/2 độ dày miếng đậu theo hình chữ X để khi kho đậu sẽ bừng đẹp và thấm vị.", 0, 9);
            insertStepFull(db, 2, 2, "Chuẩn bị rau củ và gia vị", "Cà chua (4 trái, 300g): Xắt nhỏ. Nên chọn cà chua chín đỏ để món ăn có màu đẹp.\n\nHành lá, ngò rí, ớt: Xắt nhỏ.\n\nHành tím, tỏi: Mỗi loại khoảng 10g, đem xay hoặc băm nhỏ.", 0, 25);
            insertStepFull(db, 2, 3, "Chiên đậu phụ", "Làm nóng chảo và cho dầu vào đun sôi.\n\nChiên đậu ở lửa vừa cho đến khi vàng đều các mặt. Sau đó vớt ra để ráo dầu.", 300, 54);
            insertStepFull(db, 2, 4, "Làm nước sốt cà chua", "Chắt bớt dầu trong chảo, chỉ chừa lại khoảng 3 muỗng canh.\n\nPhi thơm hành tím và tỏi băm.\n\nCho cà chua vào xào đều. Nêm gia vị:\n- 2 muỗng canh nước tương.\n- 1 muỗng canh dầu hào.\n- 1/2 muỗng canh hạt nêm chay.\n- 1 muỗng canh đường.\n- 2 muỗng canh tương ớt.\n- Có thể thêm một chút dầu màu điều nếu thích màu đỏ sậm hơn.", 60, 87);
            insertStepFull(db, 2, 5, "Rim đậu phụ với sốt", "Cho đậu phụ đã chiên vào chảo sốt.\n\nThêm một chút nước nhỏ ngập 1/2 đậu để đậu thấm gia vị mà không bị khô.\n\nĐậy nắp và rim (kho) ở lửa vừa trong khoảng 10 phút.", 600, 135);
            insertStepFull(db, 2, 6, "Hoàn thiện món ăn", "Khi nước sốt đã sệt lại, cho hành lá, ngò rí, tiêu và một vài lát ớt vào.\n\nMùi thơm của rau thơm hòa quyện với vị chua ngọt hài hòa, ăn cùng cơm nóng là tuyệt nhất.", 0, 177);

            // R3: Bún bò Huế
            insertStepFull(db, 3, 1, "Sơ chế và trụng xương, thịt", "Rửa sạch xương bò và các loại thịt (nạm, bắp).\n\nCho vào nồi nước sôi có gừng và muối để trụng sơ, loại bỏ hết bọt bẩn và mùi hôi. Sau đó vớt ra, rửa lại với nước lạnh cho thật sạch.", 120, 0);
            insertStepFull(db, 3, 2, "Nấu nước dùng (hầm xương & thịt)", "Cho xương và thịt đã sạch vào nồi nước mới.\n\nThêm sả đập dập, hành tây và gừng (đã nướng thơm) vào nồi để tạo mùi hương đặc trưng cho bún bò Huế. Hầm ở lửa vừa để thịt chín mềm và xương tiết ra vị ngọt.", 3000, 201);
            insertStepFull(db, 3, 3, "Làm sa tế ớt", "Băm nhỏ sả, tỏi và ớt.\n\nPhi thơm hành tím, tỏi, sả trên chảo dầu, sau đó cho thêm ớt bột và dầu màu điều vào để tạo nên lớp váng dầu đỏ rực, cay nồng cho nồi nước lèo.", 300, 426);
            insertStepFull(db, 3, 4, "Nêm mắm ruốc và hoàn thiện nước dùng", "Hòa mắm ruốc với nước lạnh, đun sôi rồi lọc lấy phần nước trong.\n\nCho nước mắm ruốc đã lọc và phần sa tế vào nồi nước dùng. Nêm nếm thêm muối, đường phèn, hạt nêm cho vừa vị đậm đà kiểu Huế.", 180, 556);
            insertStepFull(db, 3, 5, "Trình bày và thưởng thức", "Thịt bắp và nạm sau khi chín mềm thì vớt ra, để nguội rồi thái lát mỏng.\n\nSắp bún vào tô, xếp thịt, chả, hành ngò lên trên rồi chan nước lèo nóng hổi. Ăn kèm rau sống, bắp chuối và giá đỗ.", 0, 706);

            // R4: Phở Bò
            insertStep(db, 4, 1, "Nướng gừng và hành tím trong lửa hoặc trên bếp gas đến khi thơm.", 0);
            insertStep(db, 4, 2, "Hầm xương bò với nước lạnh, vớt bọt trong 30 phút đầu.", 1800);
            insertStep(db, 4, 3, "Hầm thêm 1.5 tiếng với gừng nướng, hành, quế, hoa hồi.", 5400);
            insertStep(db, 4, 4, "Nêm nước mắm, đường, muối vừa miệng và lọc nước dùng.", 0);
            insertStep(db, 4, 5, "Thái thịt bò sống thành lát mỏng.", 0);
            insertStep(db, 4, 6, "Trần bánh phở, xếp thịt bò tái lên, chan nước dùng sôi già và thêm hành lá.", 0);

            // R5: Bánh mì trứng ốp la
            insertStep(db, 5, 1, "Đun nóng chảo chống dính với 1 thìa cà phê dầu ăn.", 30);
            insertStep(db, 5, 2, "Đập 2 quả trứng vào chảo, rán lửa vừa đến khi lòng trắng đông lại.", 120);
            insertStep(db, 5, 3, "Lật nhẹ và rán thêm 30 giây, hoặc giữ nguyên kiểu lòng đào.", 30);
            insertStep(db, 5, 4, "Rắc muối tiêu lên trứng.", 0);
            insertStep(db, 5, 5, "Kẹp trứng vào bánh mì cùng rau sống, dưa leo, cà rốt bào và tương ớt.", 0);

            // R6: Canh rau cải
            insertStep(db, 6, 1, "Thái thịt heo lát mỏng, ướp muối tiêu 5 phút.", 0);
            insertStep(db, 6, 2, "Rửa và cắt rau cải thành khúc 4-5cm.", 0);
            insertStep(db, 6, 3, "Phi hành tím cho thơm, cho thịt heo vào xào chín.", 120);
            insertStep(db, 6, 4, "Đổ 500ml nước vào, đun sôi, nêm nước mắm và đường.", 300);
            insertStep(db, 6, 5, "Cho rau cải vào, đun thêm 2 phút rồi tắt bếp để giữ màu xanh.", 120);

            // R7: Cơm rang dưa bò
            insertStep(db, 7, 1, "Thái bò thành sợi mỏng, ướp tỏi băm và nước mắm.", 0);
            insertStep(db, 7, 2, "Phi tỏi thơm, xào bò lửa lớn đến khi chín.", 90);
            insertStep(db, 7, 3, "Vớt bò ra, cho dưa cải vắt ráo vào xào.", 90);
            insertStep(db, 7, 4, "Cho cơm nguội vào đảo đều với bò và dưa.", 180);
            insertStep(db, 7, 5, "Nêm gia vị, thêm trứng đánh tan vào và đảo tiếp.", 60);

            // R8: Tôm xào bông cải
            insertStep(db, 8, 1, "Bóc vỏ tôm, bỏ đầu và chỉ đen, thấm khô.", 0);
            insertStep(db, 8, 2, "Cắt bông cải thành miếng vừa, trần qua nước sôi 2 phút.", 120);
            insertStep(db, 8, 3, "Xào tỏi thơm, thêm tôm vào xào lửa lớn đến khi tôm đỏ hồng.", 120);
            insertStep(db, 8, 4, "Cho bông cải vào, nêm dầu hào, muối tiêu và đảo đều.", 120);
            insertStep(db, 8, 5, "Tắt bếp, rắc hành lá và bày ra đĩa.", 0);

            // R9: Súp bí đỏ kem
            insertStep(db, 9, 1, "Gọt vỏ bí đỏ, cắt hạt lựu, hấp chín trong 15 phút.", 900);
            insertStep(db, 9, 2, "Xào hành tây thái hạt lựu với bơ đến khi mềm.", 180);
            insertStep(db, 9, 3, "Cho bí đỏ và hành vào máy xay nhuyễn cùng nước hầm.", 0);
            insertStep(db, 9, 4, "Đun hỗn hợp sôi, thêm kem tươi và nêm muối tiêu.", 300);
            insertStep(db, 9, 5, "Bày vào tô, trang trí với hạt bí nướng và mùi tây.", 0);

            // R10: Gỏi cuốn
            insertStep(db, 10, 1, "Luộc tôm, bóc vỏ và chẻ đôi dọc theo sống lưng.", 300);
            insertStep(db, 10, 2, "Luộc thịt heo thái mỏng.", 300);
            insertStep(db, 10, 3, "Nhúng bánh tráng vào nước ấm cho mềm, đặt lên thớt.", 0);
            insertStep(db, 10, 4, "Xếp rau sống, bún, thịt, tôm vào giữa bánh tráng.", 0);
            insertStep(db, 10, 5, "Cuộn chặt tay, bày ra đĩa kèm nước chấm hoisin.", 0);

            // R11: Chả giò
            insertStep(db, 11, 1, "Trộn thịt heo băm, miến, nấm mèo, cà rốt và gia vị thành nhân.", 0);
            insertStep(db, 11, 2, "Trải bánh tráng, cho nhân vào cuộn chặt, dán mép bằng lòng trắng trứng.", 0);
            insertStep(db, 11, 3, "Chiên chả giò trong dầu vừa nóng ở lửa vừa phải.", 600);
            insertStep(db, 11, 4, "Lật đều cho vàng giòn đều hai mặt.", 300);
            insertStep(db, 11, 5, "Vớt ra giấy thấm dầu, dùng kèm rau sống và nước mắm chua ngọt.", 0);

            // R12: Bánh flan
            insertStep(db, 12, 1, "Nấu caramel: đun 50g đường với 2 muỗng nước đến khi vàng cánh gián.", 300);
            insertStep(db, 12, 2, "Đổ caramel vào khuôn, ngiêng khuôn cho đều đáy.", 0);
            insertStep(db, 12, 3, "Đánh 3 trứng với 50g đường đến khi tan.", 0);
            insertStep(db, 12, 4, "Thêm 300ml sữa tươi và 1 muỗng vani, lọc qua rây mịn.", 0);
            insertStep(db, 12, 5, "Đổ hỗn hợp vào khuôn caramel, hấp cách thủy 30 phút.", 1800);
            insertStep(db, 12, 6, "Để nguội rồi lật ngược khuôn ra đĩa. Có thể để lạnh 2 tiếng trước khi dùng.", 0);

            // ================================================================
            // 6. RECIPE INGREDIENTS
            // ================================================================
            insertRI(db, 1, 1, 500, "gram");
            insertRI(db, 1, 2, 3, "cây");
            insertRI(db, 1, 3, 2, "quả");
            insertRI(db, 1, 13, 4, "tép");
            insertRI(db, 1, 10, 2, "muỗng");
            insertRI(db, 1, 11, 1, "muỗng");

            insertRI(db, 2, 4, 2, "bìa");
            insertRI(db, 2, 5, 2, "quả");
            insertRI(db, 2, 6, 1, "củ");
            insertRI(db, 2, 10, 1, "muỗng");
            insertRI(db, 2, 29, 2, "nhánh");

            insertRI(db, 3, 8, 300, "gram");
            insertRI(db, 3, 17, 200, "gram");
            insertRI(db, 3, 2, 5, "cây");
            insertRI(db, 3, 14, 2, "nhánh");
            insertRI(db, 3, 10, 3, "muỗng");
            insertRI(db, 3, 26, 400, "gram");

            insertRI(db, 4, 8, 400, "gram");
            insertRI(db, 4, 9, 400, "gram");
            insertRI(db, 4, 14, 1, "củ");
            insertRI(db, 4, 10, 2, "muỗng");
            insertRI(db, 4, 11, 1, "muỗng");
            insertRI(db, 4, 6, 1, "củ");

            insertRI(db, 5, 7, 2, "quả");
            insertRI(db, 5, 20, 1, "ổ");
            insertRI(db, 5, 12, 1, "nhúm");
            insertRI(db, 5, 10, 1, "muỗng");

            insertRI(db, 6, 18, 300, "gram");
            insertRI(db, 6, 17, 200, "gram");
            insertRI(db, 6, 12, 1, "nhúm");
            insertRI(db, 6, 10, 1, "muỗng");

            insertRI(db, 7, 8, 200, "gram");
            insertRI(db, 7, 27, 300, "gram");
            insertRI(db, 7, 7, 1, "quả");
            insertRI(db, 7, 13, 3, "tép");

            insertRI(db, 8, 24, 300, "gram");
            insertRI(db, 8, 13, 3, "tép");
            insertRI(db, 8, 28, 1, "muỗng");
            insertRI(db, 8, 29, 2, "nhánh");

            insertRI(db, 9, 21, 400, "gram");
            insertRI(db, 9, 6, 1, "củ");
            insertRI(db, 9, 16, 100, "ml");
            insertRI(db, 9, 17, 10, "gram");

            insertRI(db, 10, 24, 200, "gram");
            insertRI(db, 10, 17, 150, "gram");
            insertRI(db, 10, 26, 100, "gram");
            insertRI(db, 10, 18, 1, "bó");

            insertRI(db, 11, 17, 300, "gram");
            insertRI(db, 11, 22, 1, "củ");
            insertRI(db, 11, 23, 3, "tai");
            insertRI(db, 11, 7, 1, "quả");

            insertRI(db, 12, 7, 3, "quả");
            insertRI(db, 12, 16, 300, "ml");
            insertRI(db, 12, 11, 80, "gram");
            insertRI(db, 12, 15, 1, "muỗng");

            // Recipes 13-30 ingredients
            insertRI(db, 13, 1, 600, "gram"); insertRI(db, 13, 14, 3, "lát"); insertRI(db, 13, 13, 4, "tép");
            insertRI(db, 13, 10, 2, "muỗng"); insertRI(db, 13, 11, 1, "muỗng"); insertRI(db, 13, 29, 2, "nhánh");

            insertRI(db, 14, 1, 700, "gram"); insertRI(db, 14, 19, 400, "ml"); insertRI(db, 14, 21, 2, "củ");
            insertRI(db, 14, 22, 1, "củ"); insertRI(db, 14, 6, 1, "củ"); insertRI(db, 14, 13, 3, "tép");

            insertRI(db, 15, 8, 400, "gram"); insertRI(db, 15, 37, 300, "gram"); insertRI(db, 15, 5, 3, "quả");
            insertRI(db, 15, 6, 1, "củ"); insertRI(db, 15, 36, 50, "gram");

            insertRI(db, 16, 31, 250, "gram"); insertRI(db, 16, 18, 1, "bó"); insertRI(db, 16, 5, 10, "quả");
            insertRI(db, 16, 52, 1, "muỗng"); insertRI(db, 16, 54, 2, "muỗng");

            insertRI(db, 17, 15, 200, "gram"); insertRI(db, 17, 24, 200, "gram"); insertRI(db, 17, 17, 150, "gram");
            insertRI(db, 17, 60, 100, "gram"); insertRI(db, 17, 19, 100, "ml");

            insertRI(db, 18, 24, 300, "gram"); insertRI(db, 18, 33, 200, "gram"); insertRI(db, 18, 23, 5, "tai");
            insertRI(db, 18, 2, 3, "cây"); insertRI(db, 18, 47, 2, "quả");

            insertRI(db, 19, 57, 1, "con"); insertRI(db, 19, 2, 3, "cây"); insertRI(db, 19, 14, 2, "nhánh");
            insertRI(db, 19, 46, 1, "trái"); insertRI(db, 19, 10, 2, "muỗng");

            insertRI(db, 20, 1, 400, "gram"); insertRI(db, 20, 42, 100, "gram"); insertRI(db, 20, 27, 200, "gram");
            insertRI(db, 20, 14, 2, "lát"); insertRI(db, 20, 29, 3, "nhánh");

            insertRI(db, 21, 44, 400, "gram"); insertRI(db, 21, 42, 100, "gram"); insertRI(db, 21, 45, 10, "lá");
            insertRI(db, 21, 46, 50, "gram"); insertRI(db, 21, 11, 50, "gram");

            insertRI(db, 22, 46, 200, "ml"); insertRI(db, 22, 11, 80, "gram"); insertRI(db, 22, 45, 5, "lá");

            insertRI(db, 23, 24, 200, "gram"); insertRI(db, 23, 7, 3, "quả"); insertRI(db, 23, 27, 400, "gram");
            insertRI(db, 23, 22, 1, "củ"); insertRI(db, 23, 13, 3, "tép");

            insertRI(db, 24, 17, 600, "gram"); insertRI(db, 24, 7, 5, "quả"); insertRI(db, 24, 19, 400, "ml");
            insertRI(db, 24, 10, 3, "muỗng"); insertRI(db, 24, 11, 2, "muỗng");

            insertRI(db, 25, 17, 500, "gram"); insertRI(db, 25, 52, 3, "muỗng"); insertRI(db, 25, 13, 4, "tép");
            insertRI(db, 25, 28, 2, "muỗng");

            insertRI(db, 26, 46, 400, "ml"); insertRI(db, 26, 45, 8, "lá"); insertRI(db, 26, 11, 100, "gram");

            insertRI(db, 27, 48, 2, "trái"); insertRI(db, 27, 16, 150, "ml"); insertRI(db, 27, 52, 2, "muỗng");

            insertRI(db, 28, 16, 200, "ml"); insertRI(db, 28, 35, 50, "ml"); insertRI(db, 28, 11, 50, "gram");

            insertRI(db, 29, 8, 400, "gram"); insertRI(db, 29, 34, 30, "gram"); insertRI(db, 29, 13, 4, "tép");
            insertRI(db, 29, 6, 1, "củ"); insertRI(db, 29, 28, 2, "muỗng");

            insertRI(db, 30, 1, 500, "gram"); insertRI(db, 30, 59, 200, "gram"); insertRI(db, 30, 23, 3, "tai");
            insertRI(db, 30, 14, 2, "lát"); insertRI(db, 30, 10, 2, "muỗng");

            // ================================================================
            // 7. NUTRITION FACTS
            // ================================================================
            insertNut(db, 1, 350, 28.5f, 15.0f, 8.0f, 1.0f, 2.5f, 820f);
            insertNut(db, 2, 180, 12.0f, 9.5f, 11.0f, 2.5f, 4.0f, 550f);
            insertNut(db, 3, 480, 32.0f, 18.0f, 42.0f, 2.0f, 3.0f, 1200f);
            insertNut(db, 4, 420, 30.0f, 14.0f, 45.0f, 1.5f, 2.0f, 1100f);
            insertNut(db, 5, 320, 14.0f, 16.0f, 30.0f, 1.0f, 2.0f, 600f);
            insertNut(db, 6, 150, 12.0f, 5.5f, 8.0f, 3.0f, 1.5f, 400f);
            insertNut(db, 7, 400, 22.0f, 12.0f, 50.0f, 2.0f, 3.0f, 900f);
            insertNut(db, 8, 220, 25.0f, 7.0f, 12.0f, 4.0f, 3.0f, 700f);
            insertNut(db, 9, 160, 4.0f, 9.0f, 18.0f, 3.5f, 8.0f, 500f);
            insertNut(db, 10, 180, 16.0f, 4.0f, 20.0f, 2.0f, 2.0f, 650f);
            insertNut(db, 11, 280, 18.0f, 14.0f, 22.0f, 1.5f, 2.0f, 750f);
            insertNut(db, 12, 190, 6.0f, 7.0f, 26.0f, 0.5f, 22.0f, 120f);
            // Recipes 13-30 nutrition
            insertNut(db, 13, 380, 32.0f, 18.0f, 10.0f, 0.5f, 4.0f, 880f);
            insertNut(db, 14, 520, 35.0f, 28.0f, 22.0f, 3.0f, 6.0f, 1050f);
            insertNut(db, 15, 610, 38.0f, 22.0f, 62.0f, 4.0f, 8.0f, 980f);
            insertNut(db, 16, 340, 34.0f, 18.0f, 8.0f, 3.5f, 4.0f, 560f);
            insertNut(db, 17, 390, 22.0f, 16.0f, 38.0f, 2.0f, 3.0f, 820f);
            insertNut(db, 18, 280, 28.0f, 10.0f, 18.0f, 2.5f, 5.0f, 1100f);
            insertNut(db, 19, 580, 40.0f, 32.0f, 12.0f, 1.0f, 4.0f, 1200f);
            insertNut(db, 20, 270, 22.0f, 6.0f, 32.0f, 4.0f, 2.0f, 680f);
            insertNut(db, 21, 350, 8.0f, 6.0f, 65.0f, 3.5f, 12.0f, 180f);
            insertNut(db, 22, 210, 3.0f, 8.0f, 34.0f, 2.0f, 28.0f, 90f);
            insertNut(db, 23, 430, 20.0f, 14.0f, 55.0f, 2.0f, 4.0f, 960f);
            insertNut(db, 24, 620, 36.0f, 40.0f, 18.0f, 0.5f, 12.0f, 1350f);
            insertNut(db, 25, 480, 34.0f, 26.0f, 20.0f, 0.5f, 14.0f, 1100f);
            insertNut(db, 26, 120, 2.0f, 5.0f, 18.0f, 0.5f, 15.0f, 60f);
            insertNut(db, 27, 280, 3.0f, 22.0f, 20.0f, 7.0f, 10.0f, 80f);
            insertNut(db, 28, 320, 5.0f, 8.0f, 58.0f, 0.5f, 45.0f, 150f);
            insertNut(db, 29, 420, 36.0f, 24.0f, 10.0f, 1.0f, 4.0f, 820f);
            insertNut(db, 30, 230, 20.0f, 5.0f, 28.0f, 2.0f, 2.0f, 720f);

            // ================================================================
            // 8. REVIEWS (nhiều đánh giá)
            // ================================================================
            insertRev(db, 1, 5, "Ngon tuyệt! Gia đình mình ai cũng khen. Sẽ nấu lại lần nữa.");
            insertRev(db, 1, 4,
                    "Vị sả ớt rất thơm, nước mắm vừa không bị mặn. Chuẩn bị nguyên liệu mất chút thời gian nhưng rất đáng.");
            insertRev(db, 1, 5, "Làm theo đúng từng bước là ra ngon như nhà hàng!");
            insertRev(db, 2, 5, "Đơn giản mà ngon, mình ăn chay hàng tuần cũng không thấy chán.");
            insertRev(db, 2, 4, "Cà chua phải chín đỏ thì mới ngon, lần sau mình để chín hơn.");
            insertRev(db, 3, 5, "Cay vừa phải, nước dùng đậm đà y chang ngoài Huế! Mình người Huế xác nhận luôn.");
            insertRev(db, 3, 4, "Khó hơn tưởng nhưng công thức rất chi tiết dễ làm theo.");
            insertRev(db, 3, 3, "Nước dùng của mình chưa đủ đậm, chắc phải hầm lâu hơn.");
            insertRev(db, 4, 5, "Nước phở trong và ngọt tự nhiên, không cần bột ngọt. Tuyệt vời!");
            insertRev(db, 4, 4, "Mất công thật nhưng xứng đáng. Cả nhà ai cũng khen.");
            insertRev(db, 5, 5, "Siêu nhanh! 10 phút là xong bữa sáng rồi, hoàn hảo cho ngày bận.");
            insertRev(db, 5, 4, "Thêm phô mai vào thì ngon hơn nữa. Mình hay ăn như vậy.");
            insertRev(db, 6, 4, "Canh ngọt thanh, con nhỏ nhà mình ăn được ngay.");
            insertRev(db, 6, 5, "Nấu 20 phút mà ngon bất ngờ. Rau vẫn xanh và giòn.");
            insertRev(db, 7, 4, "Cơm rang thơm và không bị khô. Bí quyết là để cơm nguội trước.");
            insertRev(db, 8, 5, "Tôm tươi xào giòn, bông cải còn xanh và ngọt. Rất lành mạnh.");
            insertRev(db, 9, 5, "Súp mịn mượt, béo nhẹ. Làm đãi bạn bè ai cũng ngạc nhiên.");
            insertRev(db, 10, 4, "Gỏi cuốn tươi ngon, cuộn hơi khó một chút nhưng quen là được.");
            insertRev(db, 11, 5, "Chả giò giòn rụm, không bị nổ khi chiên. Nhân đầy đặn và thơm.");
            insertRev(db, 12, 5, "Bánh flan mịn mượt như ngoài tiệm. Lớp caramel đắng đắng rất ngon!");
            // Reviews for recipes 13-30
            insertRev(db, 13, 5, "Gà kho gừng thơm lừng, nước kho sệt ngọt đưa cơm cực! Cả nhà ăn hết nồi cơm.");
            insertRev(db, 13, 4, "Đơn giản nhưng lại ngon lạ, gừng làm ấm bụng và khử tanh rất hay.");
            insertRev(db, 14, 5, "Cà ri gà dừa thơm béo siêu ngon! Mình ăn với bánh mì nướng là đỉnh của đỉnh.");
            insertRev(db, 14, 4, "Nước cốt dừa làm vị béo mà không ngấy, con nhỏ nhà mình mê cực.");
            insertRev(db, 15, 5, "Mì Bolognese hầm lâu thật sự khác hẳn. Sốt đậm đà bám mì ngon như nhà hàng Ý.");
            insertRev(db, 15, 4, "Lần đầu làm nhưng thành công! Thêm lá oregano vào thì thơm hơn nữa.");
            insertRev(db, 16, 5, "Salad nhẹ mà đủ chất, cá hồi áp chảo vàng giòn bên ngoài mà trong còn hồng mềm.");
            insertRev(db, 16, 4, "Sốt mù tạt mật ong chua ngọt hài hòa, rất phù hợp ăn kiêng.");
            insertRev(db, 17, 5, "Bánh xèo giòn rụm lâu hơn thường thấy, nhờ thêm bia vào bột! Siêu xịn.");
            insertRev(db, 17, 3, "Cần kiên nhẫn lật bánh không bị vỡ, lần đầu làm hơi khó nhưng quen là ok.");
            insertRev(db, 18, 5, "Lẩu thái nước dùng chua cay thơm nồng, chuẩn vị Thái Lan. Phải có riềng và lá chanh!");
            insertRev(db, 18, 4, "Nguyên liệu hải sản phải thật tươi. Mực và tôm lẩu xong vẫn ngọt giòn.");
            insertRev(db, 19, 5, "Vịt nấu chao đậm đà, thịt mềm mà không bị bở. Chao tạo vị rất đặc trưng.");
            insertRev(db, 20, 5, "Cháo gà đậu xanh bổ dưỡng, ăn nhẹ mà no lâu. Mình nấu cho bé ốm ăn liền.");
            insertRev(db, 21, 4, "Xôi màu xanh đẹp mắt, mùi lá dứa thơm dịu. Nhân đậu xanh bùi vừa.");
            insertRev(db, 22, 5, "Chè bưởi mát lạnh ngày hè! Múi bưởi dai dẻo, nước cốt dừa sánh béo ngon.");
            insertRev(db, 23, 5, "Cơm chiên Dương Châu màu sắc đẹp, hạt cơm tơi không dính. Tôm tươi ngọt.");
            insertRev(db, 24, 5, "Thịt kho tàu kho nước dừa màu đẹp, vị đậm đà, trứng thấm nước kho rất ngon.");
            insertRev(db, 24, 4, "Hầm đủ 75 phút thịt mới mềm tan, cứ kho non là thịt còn dai.");
            insertRev(db, 25, 5, "Sườn nướng mật ong bóng đẹp thơm lừng, ngọt mặn hài hòa. Khách khứa hỏi xin công thức liền!");
            insertRev(db, 26, 4, "Rau câu 3 màu đẹp như ngoài tiệm, vị dừa béo mà nhẹ. Làm tiệc ai cũng thích.");
            insertRev(db, 27, 5, "Sinh tố bơ sữa đặc béo ngậy thơm lừng, uống như cream tươi. Cực phẩm!");
            insertRev(db, 28, 5, "Trà sữa ngon hơn ngoài tiệm nhiều. Trân châu đường đen dẻo và nghiện.");
            insertRev(db, 29, 5, "Bò lúc lắc chảo gang cực ngon, thịt juicy mà bên ngoài có lớp vàng thơm.");
            insertRev(db, 29, 4, "Phải để chảo thật nóng và không đảo nhiều là bò sẽ không bị ra nước.");
            insertRev(db, 30, 5, "Miến gà thanh nhẹ mà đậm đà, nước dùng trong vắt. Ăn sáng hay tối đều hợp.");

            // ================================================================
            // 9. FAVORITES
            // ================================================================
            insertFav(db, 1,  1);
            insertFav(db, 4,  1);
            insertFav(db, 10, 1);
            insertFav(db, 12, 1);
            insertFav(db, 14, 1);
            insertFav(db, 24, 1);
            insertFav(db, 29, 1);

            // ================================================================
            // 10. SHOPPING LIST + ITEMS
            // ================================================================
            ShoppingListEntity sl = new ShoppingListEntity();
            sl.created_at = System.currentTimeMillis();
            long listId = db.shoppingDao().createShoppingList(sl);

            db.shoppingDao().insertShoppingItems(Arrays.asList(
                    makeShopItem((int) listId, "Thịt gà", 500, "gram", false),
                    makeShopItem((int) listId, "Thịt bò", 300, "gram", false),
                    makeShopItem((int) listId, "Tôm sú", 300, "gram", false),
                    makeShopItem((int) listId, "Đậu phụ", 2, "bìa", false),
                    makeShopItem((int) listId, "Rau cải", 300, "gram", false),
                    makeShopItem((int) listId, "Cà chua", 3, "quả", false),
                    makeShopItem((int) listId, "Trứng gà", 6, "quả", false),
                    makeShopItem((int) listId, "Sả", 4, "cây", false),
                    makeShopItem((int) listId, "Nước mắm", 1, "chai", false),
                    makeShopItem((int) listId, "Bánh mì", 2, "ổ", false),
                    makeShopItem((int) listId, "Bún tươi", 400, "gram", false),
                    makeShopItem((int) listId, "Sữa tươi", 500, "ml", false),
                    makeShopItem((int) listId, "Bơ lạt", 50, "gram", false),
                    makeShopItem((int) listId, "Khoai tây", 2, "củ", false),
                    makeShopItem((int) listId, "Cà rốt", 2, "củ", true)));

            // ================================================================
            // 11. POSTS + COMMENTS
            // ================================================================
            long t1 = System.currentTimeMillis();
            long hour = 3600 * 1000L;
            long day = 24 * hour;

            long p1 = insertPost(db, "Chia sẻ cách nấu Gà xào sả ớt siêu ngon!",
                    "Mình vừa thử nấu theo công thức trên app, gia đình khen hết lời! Bí quyết là ướp gà ít nhất 15 phút và xào lửa thật to.",
                    "Minh Tâm", 0, 24,
                    "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?q=80&w=800&auto=format&fit=crop",
                    10 * 60000L); // 10 mins
            long p2 = insertPost(db, "Mẹo luộc ngô ngọt xỉu",
                    "Mua ngô về các bạn khoan lột vỏ ngay. Hãy chừa lại 2-3 lớp vỏ mỏng sát hạt ngô rồi luộc. Nước ngô luộc ra siêu ngọt và hạt ngô mọng mọng thơm lắm luôn!",
                    "Hoàng Dương", 0, 153,
                    "https://images.unsplash.com/photo-1551754655-cd27e38d2076?q=80&w=800&auto=format&fit=crop",
                    2 * hour);
            long p3 = insertPost(db, "Lần đầu tự nấu Phở Bò tại nhà — thành công!",
                    "Mất 2 tiếng nhưng nước dùng trong và ngọt tự nhiên, không thua gì ngoài hàng. Cảm ơn app CookApp đã có hướng dẫn chi tiết!",
                    "Đức Quân", 0, 31,
                    "https://images.unsplash.com/photo-1582878826629-29b7ad1cdc43?q=80&w=800&auto=format&fit=crop",
                    5 * hour);
            long p4 = insertPost(db, "Làm dĩa Steak cuối tuần 🥩",
                    "Mình mua thăn lõi vai bò Mỹ, áp chảo mỗi mặt 2 phút rưỡi. Rưới bơ tỏi và lá hương thảo. Bò chín Medium Rare mọng nước, ăn kèm măng tây luộc. Quá đã!",
                    "Minh Tú", 0, 480,
                    "https://images.unsplash.com/photo-1600891964092-4316c288032e?q=80&w=800&auto=format&fit=crop",
                    10 * hour);
            long p5 = insertPost(db, "Khoai tây chiên bằng nồi chiên không dầu",
                    "Có ai thích khoai tây chiên mà ngại ngập dầu không? Cắt khoai, ngâm muối 15p, thấm khô rồi xóc với 1 thìa bơ chảy. Chiên 180 độ 15 phút là giòn rụm!",
                    "Thảo Vi", 0, 219,
                    "https://images.unsplash.com/photo-1630409346824-4f0e7b080087?q=80&w=800&auto=format&fit=crop",
                    22 * hour);
            long p6 = insertPost(db, "Thực đơn bữa sáng lành mạnh tuần này",
                    "Sáng nay mình chuẩn bị bún gạo lứt, trứng luộc, cà chua bi và bơ. Nhanh gọn nhẹ nhàng bụng mà đủ năng lượng dồi dào cho đến trưa.",
                    "Lê Dương", 0, 68,
                    "https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=800&auto=format&fit=crop",
                    1 * day + 2 * hour);
            long p7 = insertPost(db, "Bún bò Vĩ Dạ — Nấu theo mẹo CookApp",
                    "Xương bò hầm càng lâu càng ngon! Mình bỏ thêm sả cây đập dập và dứa (thơm) vào nồi nước hầm, vị ngọt thanh cực kì ưng ý.",
                    "Ngọc Anh", 0, 112,
                    "https://images.unsplash.com/photo-1555126634-323283e090fa?q=80&w=800&auto=format&fit=crop",
                    1 * day + 15 * hour);
            long p8 = insertPost(db, "Gỏi cuốn tôm thịt thanh mát giải nhiệt",
                    "Cuối tuần không muốn ăn cơm thì gỏi cuốn là chân ái! Cứ luộc tôm, luộc thịt ba chỉ thái mỏng. Cuốn kèm lá hẹ, xà lách, chấm rau muống xào tỏi hoặc mắm nêm.",
                    "Khắc Trí", 0, 89,
                    "https://images.unsplash.com/photo-1623184663110-891d4d3cc8cd?q=80&w=800&auto=format&fit=crop",
                    2 * day + 3 * hour);
            long p9 = insertPost(db, "Bữa chay tịnh tâm ngày Rằm",
                    "Nấm đùi gà xào sả ớt, canh đậu hũ rong biển và nấm bào ngư lăn bột chiên giòn. Đồ chay làm đúng cách còn đưa cơm hơn đồ mặn nhé!",
                    "Diệu Hiền", 0, 55,
                    "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=800&auto=format&fit=crop",
                    3 * day + 1 * hour);
            long p10 = insertPost(db, "Mì Ý Bolognese chưa bao giờ bị lỗi thời",
                    "Bí quyết sốt thịt bò băm ngon là thêm một xíu rượu vang đỏ lúc xào thịt và hầm thật nhỏ lửa trong 1 tiếng. Miếng mì sẽ bám đều sốt cực ngon.",
                    "Hải Nam", 0, 182,
                    "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?q=80&w=800&auto=format&fit=crop",
                    4 * day + 5 * hour);
            long p11 = insertPost(db, "Tráng miệng Tiramisu không nướng",
                    "Không cần lò nướng! Bánh sampa nhúng café espresso, kẹp cream cheese xen kẽ và rắc cacao lên trên. Cho vào tủ lạnh qua đêm ăn siêu đỉnh.",
                    "Bảo Thy", 0, 410,
                    "https://images.unsplash.com/photo-1571115177098-24de7e5fbcc4?q=80&w=800&auto=format&fit=crop",
                    5 * day + 8 * hour);
            long p12 = insertPost(db, "Bí quyết làm Bánh xèo miền Tây",
                    "Vỏ bánh pha thêm lon bia lùn và cốt dừa, đảm bảo bánh đổ ra giòn rụm mà mỏng dính. Nhân có tôm sông, thịt heo ba rọi và giá đỗ chuẩn bài.",
                    "Trúc Lâm", 0, 127,
                    "https://images.unsplash.com/photo-1644783344600-b615ccb10a2f?q=80&w=800&auto=format&fit=crop",
                    6 * day);
            long p13 = insertPost(db, "Sinh tố Mâm xôi bơ làm tươi da",
                    "Kết hợp mâm xôi, nửa trái bơ, sữa óc chó và 1 muỗng mật ong. Uống đầy đủ vitamin và chất chống oxy hóa. Vị béo béo chua nhẹ dễ uống.",
                    "Thu Hà", 0, 314,
                    "https://images.unsplash.com/photo-1628557044797-f21a177c37ec?q=80&w=800&auto=format&fit=crop",
                    7 * day + 2 * hour);
            long p14 = insertPost(db, "Bánh Flan mềm tan cho bé",
                    "Hấp lửa nhỏ lăn tăn, lấy màng bọc đậy kín mâm bánh thì đảm bảo bánh láng mịn không bị rỗ mặt nhé các mẹ. Các bé nhà mình khen hết lời.",
                    "Hương Giang", 0, 290,
                    "https://images.unsplash.com/photo-1605333396914-871d871abf21?q=80&w=800&auto=format&fit=crop",
                    9 * day);
            long p15 = insertPost(db, "Làm dưa hành muối ngày Tết siêu tốc",
                    "Thái lát mỏng hành tím, ngâm qua nước vôi trong cho giòn bớt hăng. Pha giấm đường tỏi ớt đổ vào, cất tủ lạnh 2 ngày là có dưa hành màu tím hồng đẹp mắt ăn rồi.",
                    "Thanh Thúy", 0, 99,
                    "https://images.unsplash.com/photo-1547592180-85f173990554?q=80&w=800&auto=format&fit=crop",
                    10 * day + 4 * hour);

            insertCmt(db, (int) p1, "Khắc Trí",
                    "Mình cũng thử rồi, ngon thật sự! Cảm giác vừa ăn vừa xuýt xoa mùa đông thì hết ý.");
            insertCmt(db, (int) p1, "Thu Hà", "Ướp lâu hơn xí thì thịt còn đậm đà hơn nha bạn.");
            insertCmt(db, (int) p2, "Minh Tâm", "Mẹo hay quá, hôm nào mình mua ngô về thử ngay!");
            insertCmt(db, (int) p2, "Đức Quân", "Mình hay bỏ thêm mía vào nước luộc. Còn cách giữ vỏ này mới quá.");
            insertCmt(db, (int) p3, "Lê Dương", "Đỉnh quá bạn, nhìn nước dùng trong veo là thấy uy tín rồi!");
            insertCmt(db, (int) p3, "Thu Hà", "Bạn mua gân bò ở đâu vậy, nhìn ngon thế.");
            insertCmt(db, (int) p4, "Hoàng Dương",
                    "Medium rare là chân ái!! Cắt ra thấy màu hồng là biết Steak chuẩn.");
            insertCmt(db, (int) p4, "Thảo Vi", "Bơ tỏi có dễ bị cháy không bạn ơi?");
            insertCmt(db, (int) p5, "Ngọc Anh",
                    "Tuyệt thế, đỡ lo mập vặt. Xóc muối bơ lúc khoai đang sống luôn hả bạn?");
            insertCmt(db, (int) p6, "Trúc Lâm", "Giống hệt thực đơn bữa sáng của mình!");
            insertCmt(db, (int) p10, "Minh Tâm", "Nhà mình có em bé nên làm bằng thịt lợn, cũng dính chảo y chang.");
            insertCmt(db, (int) p11, "Hải Nam", "Cacao có đắng lắm không bạn?");
            insertCmt(db, (int) p12, "Diệu Hiền", "Bánh xèo đúng là phải có cốt dừa miền Tây mới chuẩn bài nhen.");
            insertCmt(db, (int) p14, "Khắc Trí", "Lỗi rỗ mặt đúng cái lỗi kinh điển, bài hay quá.");

            // More posts
            long p16 = insertPost(db, "Luộc gà sao cho da vàng óng ngậm nước?",
                    "Mẹo của mình là xát nghệ tươi vào da gà trước khi luộc. Luộc nhỏ lửa 15 phút rồi tắt bếp ủ thêm 10 phút. Đảm bảo da gà giòn, mọng nước và màu vàng ươm rất đẹp.",
                    "Hương Giang", 0, 88,
                    "https://images.unsplash.com/photo-1548811442-de6b0f772ebb?q=80&w=800&auto=format&fit=crop",
                    12 * day);
            long p17 = insertPost(db, "Cà ri gà ăn với bánh mì hay cơm ngon hơn?",
                    "Hôm nay mình nấu nồi cà ri gà to đùng. Nước cốt dừa béo ngậy chấm bánh mì thì hết sảy, nhưng chồng mình lại nằng nặc đòi ăn với cơm nóng. Mọi người team bánh mì hay team cơm?",
                    "Ngọc Anh", 0, 204,
                    "https://images.unsplash.com/photo-1565557623262-b51c2513a641?q=80&w=800&auto=format&fit=crop",
                    15 * day + 3 * hour);
            long p18 = insertPost(db, "Cách bảo quản chanh dùng dần",
                    "Chanh mua nhiều dùng không hết mình hay vắt lấy nước cốt, đổ vào khay làm đá viên viên nhỏ rồi cất ngăn đông. Nào cần uống nước hoặc pha nước mắm lấy 1 viên ra là xong! Cực kỳ tiện.",
                    "Thanh Thúy", 0, 412,
                    "https://images.unsplash.com/photo-1513364776144-60967b0f800f?q=80&w=800&auto=format&fit=crop",
                    16 * day);
            long p19 = insertPost(db, "Bí quyết sườn nướng mật ong không bị cháy",
                    "Vì mật ong rất dễ khét nên mình hay bọc giấy bạc nướng sườn cho chín trước trong 20 phút. Sau đó gỡ giấy bạc ra, phết thêm mật ong nướng thêm 10p thôi. Vừa chín mềm vừa không lo bị đen.",
                    "Minh Tú", 0, 156,
                    "https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=800&auto=format&fit=crop",
                    18 * day);
            long p20 = insertPost(db, "Nay mới thử pha Trà Sữa Trân Châu chuẩn App",
                    "Trước giờ toàn đi mua ngoài tiệm, nay có công thức trong app mua đồ về tự nấu. Bất ngờ vì ngon y chang tiệm luôn mà sạch sẽ, tính ra rẻ bằng 1/3 giá mua ngoài nha anh em.",
                    "Hoàng Dương", 0, 520,
                    "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?q=80&w=800&auto=format&fit=crop",
                    21 * day);

            insertCmt(db, (int) p16, "Diệu Hiền", "Chính xác luôn, ủ nước nóng mới là bước quan trọng để gà chín từ từ mà không nứt da.");
            insertCmt(db, (int) p17, "Khắc Trí", "Team bánh mì giơ tay ạ! Xé miếng bánh mì giòn chấm đẫm nước sốt cà ri là nhất.");
            insertCmt(db, (int) p17, "Lê Dương", "Ăn với bún cũng ngon lắm chị ơi thử đi.");
            insertCmt(db, (int) p18, "Thảo Vi", "Mẹo này hay thế, em toàn để chanh trong tủ lạnh lâu ngày bị khô héo hết.");
            insertCmt(db, (int) p19, "Đức Quân", "Trời ơi hèn chi tui nướng lần nào cũng khét lẹt. Cảm ơn bài chia sẻ hữu ích.");
            insertCmt(db, (int) p20, "Hải Nam", "Trân châu tự luộc mới an tâm, ăn dẻo ngon hơn nhiều.");

            // ================================================================
            // Phase 2: NOTIFICATIONS (Seed Data cho user 1)
            // ================================================================
            insertNotif(db, 1, "Chào mừng bạn đến với CookApp! 🎉", "system", 0);
            insertNotif(db, 1, "Lê Tiến Dương đã thích bài viết của bạn. ❤️", "like", 3600000L); // 1 giờ trước
            insertNotif(db, 1, "Hôm nay nấu món gì? Xem ngay gợi ý mới!", "system", 86400000L); // 1 ngày trước
            insertNotif(db, 1, "Đức Quân đã bình luận về bài viết của bạn.", "comment", 172800000L); // 2 ngày trước
        });
        }
    }

    // ================================================================
    // Helper methods
    private static void insertCat(AppDatabase db, int id, String name, String imageUrl) {
        CategoryEntity e = new CategoryEntity();
        e.id = id;
        e.name = name;
        e.imageUrl = imageUrl;
        db.recipeDao().insertCategory(e);
    }

    private static void insertDiet(AppDatabase db, int id, String name) {
        /* unused directly */ }

    private static void insertIng(AppDatabase db, int id, String name,
                                   String imageUrl, String unit, int priceDong) {
        IngredientEntity e = new IngredientEntity();
        e.id = id;
        e.name = name;
        e.unit = unit;
        e.priceDong = priceDong;

        // --- Semantic Resolving ---
        String resolvedUrl = com.example.cookapp.utils.image.ImageResolver.resolveIngredientImage(name);
        e.normalizedName = com.example.cookapp.utils.image.StringUtils.normalizeName(name);

        if (resolvedUrl != null) {
            e.imageUrl = resolvedUrl;
            e.imageVerified = true;
            e.imageSource = "curated_static";
        } else {
            e.imageUrl = null; // Forces Glide to use placeholder xml
            e.imageVerified = false;
            e.imageSource = "unverified_fallback";
        }

        db.recipeDao().insertIngredient(e);
    }

    // Map video cho từng recipe id
    // Recipes 1-12: Video MP4 local (served by backend Express static)
    // Recipes 13-30: YouTube (đã xác nhận tồn tại)
    private static final String SERVER_BASE = "http://10.0.2.2:3000";
    private static final String[][] VIDEO_DATA = {
        // {id, videoUrl}
        // ── 12 món có video MP4 local ──
        {"1",  SERVER_BASE + "/videos/ga_xao_xa_ot.mp4"},           // Gà xào sả ớt
        {"2",  SERVER_BASE + "/videos/dau_phu_sot_ca_chua.mp4"},     // Đậu phụ sốt cà chua
        {"3",  SERVER_BASE + "/videos/bun_bo_hue.mp4"},              // Bún bò Huế
        {"4",  SERVER_BASE + "/videos/pho_bo_truyen_thong.mp4"},     // Phở Bò truyền thống
        {"5",  SERVER_BASE + "/videos/banh_mi_trung_op_la.mp4"},     // Bánh mì trứng ốp la
        {"6",  SERVER_BASE + "/videos/canh_rau_nau_thit_heo.mp4"},   // Canh rau cải nấu thịt heo
        {"7",  SERVER_BASE + "/videos/com_rang_dua_bo.mp4"},         // Cơm rang dưa bò
        {"8",  SERVER_BASE + "/videos/tom_xao_bong_cai.mp4"},        // Tôm xào bông cải
        {"9",  SERVER_BASE + "/videos/sup_bi_do_kem.mp4"},           // Súp bí đỏ kem
        {"10", SERVER_BASE + "/videos/goi_cuon_tom_thit.mp4"},       // Gỏi cuốn tôm thịt
        {"11", SERVER_BASE + "/videos/cha_gio.mp4"},                 // Chả giò (Nem rán)
        {"12", SERVER_BASE + "/videos/banh_flan.mp4"},               // Bánh flan caramel
        // ── Recipes 13-30: YouTube ──
        {"13", "https://www.youtube.com/watch?v=xFzQdCIrgko"},       // Gà kho gừng
        {"14", "https://www.youtube.com/watch?v=xySE3CCA1Kk"},       // Cà ri gà nước cốt dừa
        {"15", "https://www.youtube.com/watch?v=dKtHsNNp9yk"},       // Mì Ý Bolognese
        {"16", "https://www.youtube.com/watch?v=G20xUkA07zg"},       // Salad cá hồi áp chảo
        {"17", "https://www.youtube.com/watch?v=oy51LjghjF0"},       // Bánh xèo miền Tây
        {"18", "https://www.youtube.com/watch?v=LmAx9IOQRDc"},       // Lẩu Thái chua cay
        {"19", "https://www.youtube.com/watch?v=sq5jderguuo"},       // Vịt nấu chao
        {"20", "https://www.youtube.com/watch?v=teYZKrGxAYA"},       // Cháo gà đậu xanh
        {"21", "https://www.youtube.com/watch?v=ybvj2BSnxkc"},       // Xôi lá dứa cốt dừa
        {"22", "https://www.youtube.com/watch?v=OcdDAlRHcd4"},       // Chè bưởi sầu riêng
        {"23", "https://www.youtube.com/watch?v=ivNC2-mRmPc"},       // Cơm chiên Dương Châu
        {"24", "https://www.youtube.com/watch?v=OrhdeqVWI_4"},       // Thịt heo kho trứng cút
        {"25", "https://www.youtube.com/watch?v=vOCncSXJOKE"},       // Sườn heo nướng mật ong
        {"26", "https://www.youtube.com/watch?v=_l0_IGFr6LY"},       // Rau câu cốt dừa
        {"27", "https://www.youtube.com/watch?v=WufzNnUgbEQ"},       // Sinh tố bơ truyền thống
        {"28", "https://www.youtube.com/watch?v=KJhVBjqmLGQ"},       // Trà sữa trân châu đường đen
        {"29", "https://www.youtube.com/watch?v=MRq6KIG-XQM"},       // Bò lúc lắc chảo gang
        {"30", "https://www.youtube.com/watch?v=dS33kdUZQsM"},       // Miến măng gà rừng
    };

    private static String getVideoUrl(int recipeId) {
        for (String[] row : VIDEO_DATA) {
            if (Integer.parseInt(row[0]) == recipeId) return row[1];
        }
        // fallback: video nấu ăn Việt Nam chung trên YouTube
        return "https://www.youtube.com/watch?v=3T9-8dlDkQc";
    }

    /** Kiểm tra URL có phải YouTube không */
    private static boolean isYouTubeUrlStatic(String url) {
        return url != null && (url.contains("youtube.com") || url.contains("youtu.be"));
    }

    /** Trích xuất YouTube Video ID */
    private static String extractYtId(String url) {
        if (url == null) return "";
        if (url.contains("v=")) {
            String id = url.substring(url.indexOf("v=") + 2);
            if (id.contains("&")) id = id.substring(0, id.indexOf("&"));
            return id;
        }
        if (url.contains("youtu.be/")) {
            String id = url.substring(url.indexOf("youtu.be/") + 9);
            if (id.contains("?")) id = id.substring(0, id.indexOf("?"));
            return id;
        }
        return url;
    }

    private static RecipeEntity makeR(int id, String title, String desc, String img,
            int time, String diff, int serv, int cal, int catId, int dietId,
            String videoUrl) {
        RecipeEntity e = new RecipeEntity();
        e.id = id;
        e.title = title;
        e.description = desc;
        e.cook_time = time;
        e.difficulty = diff;
        e.servings = serv;
        e.calories = cal;
        e.category_id = catId;
        e.diet_type_id = dietId;

        // Gán video URL — hỗ trợ cả MP4 local và YouTube
        String resolvedVideoUrl = getVideoUrl(id);
        e.video_url = resolvedVideoUrl;
        e.video_title = "Hướng dẫn nấu: " + title;

        if (isYouTubeUrlStatic(resolvedVideoUrl)) {
            // YouTube → lấy thumbnail từ YouTube
            String ytId = extractYtId(resolvedVideoUrl);
            e.video_thumbnail_url = "https://img.youtube.com/vi/" + ytId + "/hqdefault.jpg";
        } else {
            // MP4 local → dùng ảnh thumbnail trích xuất từ video
            // URL dạng: .../videos/xxx.mp4 → .../videos/thumbnails/xxx.jpg
            String mp4Name = resolvedVideoUrl.substring(resolvedVideoUrl.lastIndexOf('/') + 1);
            String jpgName = mp4Name.replace(".mp4", ".jpg");
            e.video_thumbnail_url = SERVER_BASE + "/videos/thumbnails/" + jpgName;
        }

        // --- Phase 1: Diet & Allergy Filters ---
        // dietId 1: Mặn, 2: Chay, 3: Keto, 4: Eat Clean...
        e.isVegetarian = (dietId == 2) || title.toLowerCase().contains("chay") || title.toLowerCase().contains("đậu phụ");
        e.isKeto = (dietId == 3) || title.toLowerCase().contains("bò") || title.toLowerCase().contains("heo"); // Just mockup
        e.isLowCarb = e.isKeto;
        e.isEatClean = (dietId == 4) || title.toLowerCase().contains("rau") || title.toLowerCase().contains("salad");

        // Allergy Mockup
        e.isDairyFree = !title.toLowerCase().contains("sữa") && !title.toLowerCase().contains("kem") && !title.toLowerCase().contains("phô mai");
        e.isGlutenFree = !title.toLowerCase().contains("mì") && !title.toLowerCase().contains("bánh");
        e.isSeafoodFree = !title.toLowerCase().contains("tôm") && !title.toLowerCase().contains("cua") && !title.toLowerCase().contains("cá");
        e.isPeanutFree = true; // Assume all are peanut free for now unless modified

        // --- Semantic Resolving ---
        e.normalizedName = com.example.cookapp.utils.image.StringUtils.normalizeName(title);

        // Nếu có video MP4 local → dùng ảnh thumbnail từ video làm ảnh đại diện
        if (!isYouTubeUrlStatic(resolvedVideoUrl) && e.video_thumbnail_url != null) {
            e.image_url = e.video_thumbnail_url;
            e.imageVerified = true;
            e.imageSource = "video_thumbnail";
        } else {
            String resolvedUrl = com.example.cookapp.utils.image.ImageResolver.resolveRecipeImage(title);
            if (resolvedUrl != null) {
                e.image_url = resolvedUrl;
                e.imageVerified = true;
                e.imageSource = "curated_static";
            } else {
                e.image_url = null;
                e.imageVerified = false;
                e.imageSource = "unverified_fallback";
            }
        }

        return e;
    }

    private static void insertRecipe(AppDatabase db, int id, String title, String desc, String img,
            int time, String diff, int serv, int cal, int catId, int dietId,
            String videoUrl) {
        db.recipeDao().insertRecipe(makeR(id, title, desc, img, time, diff, serv, cal, catId, dietId, videoUrl));
    }

    private static void insertStep(AppDatabase db, int rid, int num, String inst, int timer) {
        insertStepFull(db, rid, num, null, inst, timer, 0);
    }

    private static void insertStepFull(AppDatabase db, int rid, int num, String title, String inst, int timer, int videoStartTime) {
        RecipeStepEntity e = new RecipeStepEntity();
        e.recipe_id = rid;
        e.step_number = num;
        e.title = title;
        e.instruction = inst;
        e.timer_seconds = timer;
        e.video_start_time = videoStartTime;
        db.recipeDao().insertStep(e);
    }

    private static void insertRI(AppDatabase db, int rid, int iid, float qty, String unit) {
        RecipeIngredientEntity e = new RecipeIngredientEntity();
        e.recipe_id = rid;
        e.ingredient_id = iid;
        e.quantity = qty;
        e.unit = unit;
        db.recipeDao().insertRecipeIngredient(e);
    }

    private static void insertNut(AppDatabase db, int rid, int cal, float prot, float fat,
            float carbs, float fiber, float sugar, float sodium) {
        NutritionFactEntity e = new NutritionFactEntity();
        e.recipe_id = rid;
        e.calories = cal;
        e.protein = prot;
        e.fat = fat;
        e.carbs = carbs;
        e.fiber = fiber;
        e.sugar = sugar;
        e.sodium = sodium;
        db.nutritionDao().insertNutritionFact(e);
    }

    private static void insertRev(AppDatabase db, int rid, int rating, String comment) {
        ReviewEntity e = new ReviewEntity();
        e.recipe_id = rid;
        e.rating = rating;
        e.comment = comment;
        e.user_id = 1;
        db.favoriteReviewDao().insertReview(e);
    }

    private static void insertFav(AppDatabase db, int rid, int uid) {
        FavoriteEntity e = new FavoriteEntity();
        e.recipe_id = rid;
        e.user_id = uid;
        db.favoriteReviewDao().addFavorite(e);
    }

    private static ShoppingListItemEntity makeShopItem(int listId, String name, float qty, String unit,
            boolean checked) {
        ShoppingListItemEntity e = new ShoppingListItemEntity();
        e.shopping_list_id = listId;
        e.ingredient_name = name;
        e.quantity = qty;
        e.unit = unit;
        e.checked = checked;
        return e;
    }

    private static long insertPost(AppDatabase db, String title, String content, String author, int uid, int likes,
            String imageUri, long timeDiffMs) {
        PostEntity e = new PostEntity();
        e.title = title;
        e.content = content;
        e.author = author;
        e.user_id = uid;
        e.likes = likes;
        e.created_at = System.currentTimeMillis() - timeDiffMs;
        e.image_uri = imageUri;
        return db.communityDao().insertPost(e);
    }

    private static void insertCmt(AppDatabase db, int pid, String author, String content) {
        PostCommentEntity e = new PostCommentEntity();
        e.post_id = pid;
        e.author = author;
        e.content = content;
        e.user_id = 1;
        e.created_at = System.currentTimeMillis();
        db.communityDao().insertComment(e);
    }

    private static void insertNotif(AppDatabase db, int userId, String message, String type, long timeDiffMs) {
        NotificationEntity e = new NotificationEntity();
        e.user_id = userId;
        e.message = message;
        e.type = type;
        e.isRead = false;
        e.created_at = System.currentTimeMillis() - timeDiffMs;
        db.notificationDao().insertNotification(e);
    }
}
