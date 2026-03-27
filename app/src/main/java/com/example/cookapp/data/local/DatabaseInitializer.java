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
        // Seed lại khi DB trống hoặc thiếu dữ liệu (version bump sẽ xóa toàn bộ)
        if (db.recipeDao().countRecipes() >= 12) return;

        // Xóa sạch toàn bộ dữ liệu cũ ở TẤT CẢ bảng trước khi seed lại
        db.recipeDao().deleteAllRecipes();
        db.recipeDao().deleteAllSteps();
        db.recipeDao().deleteAllRecipeIngredients();
        db.nutritionDao().deleteAll();
        db.favoriteReviewDao().deleteAllFavorites();
        db.favoriteReviewDao().deleteAllReviews();
        db.communityDao().deleteAllPosts();
        db.communityDao().deleteAllComments();
        db.shoppingDao().deleteAll();

        db.runInTransaction(() -> {

            // ================================================================
            // 1. CATEGORIES
            // ================================================================
            insertCat(db, 1, "Gia đình");
            insertCat(db, 2, "Lành mạnh");
            insertCat(db, 3, "Tráng miệng");
            insertCat(db, 4, "Bánh");
            insertCat(db, 5, "Nhanh & dễ");
            insertCat(db, 6, "Đặc sản vùng miền");
            insertCat(db, 7, "Chay");
            insertCat(db, 8, "Món nướng");

            // ================================================================
            // 2. DIET TYPES
            // ================================================================
            insertDiet(db, 1, "Thông thường");
            insertDiet(db, 2, "Ăn chay");
            insertDiet(db, 3, "Keto");
            insertDiet(db, 4, "Low-carb");
            insertDiet(db, 5, "Gluten-free");

            // ================================================================
            // 3. INGREDIENTS (30 nguyên liệu)
            // ================================================================
            insertIng(db, 1,  "Thịt gà");
            insertIng(db, 2,  "Sả");
            insertIng(db, 3,  "Ớt");
            insertIng(db, 4,  "Đậu phụ");
            insertIng(db, 5,  "Cà chua");
            insertIng(db, 6,  "Hành tây");
            insertIng(db, 7,  "Trứng gà");
            insertIng(db, 8,  "Thịt bò");
            insertIng(db, 9,  "Bánh phở");
            insertIng(db, 10, "Nước mắm");
            insertIng(db, 11, "Đường");
            insertIng(db, 12, "Tiêu");
            insertIng(db, 13, "Tỏi");
            insertIng(db, 14, "Gừng");
            insertIng(db, 15, "Bột mì");
            insertIng(db, 16, "Sữa tươi");
            insertIng(db, 17, "Thịt heo");
            insertIng(db, 18, "Rau cải");
            insertIng(db, 19, "Nước dừa");
            insertIng(db, 20, "Bánh mì");
            insertIng(db, 21, "Khoai tây");
            insertIng(db, 22, "Cà rốt");
            insertIng(db, 23, "Nấm");
            insertIng(db, 24, "Tôm");
            insertIng(db, 25, "Cua");
            insertIng(db, 26, "Bún");
            insertIng(db, 27, "Cơm");
            insertIng(db, 28, "Dầu hào");
            insertIng(db, 29, "Hành lá");
            insertIng(db, 30, "Rau muống");

            // ================================================================
            // 4. RECIPES (12 công thức)
            // ================================================================
            insertRecipe(db, 1,  "Gà xào sả ớt",
                "Món ăn đưa cơm thơm ngon đậm vị sả và ớt, phù hợp cả nhà.",
                "https://cdn.tgdd.vn/Files/2018/08/14/1104703/huong-dan-cach-lam-ga-xao-sa-ot-thom-ngon-nhat-dam-vi-o-nha-202109091104452193.jpg",
                30, "Dễ", 4, 350, 1, 1,
                "https://www.youtube.com/watch?v=YfMm-tNv5bk");
            insertRecipe(db, 2,  "Đậu phụ sốt cà chua",
                "Món chay thanh đạm, giàu protein, phù hợp chế độ ăn chay.",
                "https://cdn.tgdd.vn/Files/2021/07/23/1368302/cach-lam-dau-phu-sot-ca-chua-ngon-gion-dung-chuan-202107231018194258.jpg",
                20, "Rất dễ", 2, 180, 7, 2, null);
            insertRecipe(db, 3,  "Bún bò Huế",
                "Đặc sản xứ Huế với nước dùng đậm đà, thịt bò mềm tan và vị cay đặc trưng.",
                "https://cdn.tgdd.vn/Files/2021/06/29/1362226/cach-nau-bun-bo-hue-ngon-chuan-vi-202106291552033594.jpg",
                90, "Trung bình", 4, 480, 6, 1,
                "https://www.youtube.com/watch?v=6Dq01E4YALM");
            insertRecipe(db, 4,  "Phở Bò truyền thống",
                "Phở bò Hà Nội với nước dùng trong, ngọt tự nhiên từ xương bò hầm kỹ.",
                "https://cdn.tgdd.vn/Files/2020/10/22/1302307/cach-nau-pho-bo-ngon-tai-nha-don-gian-ma-dung-vi-202010221529056617.jpg",
                120, "Khó", 4, 420, 6, 1, null);
            insertRecipe(db, 5,  "Bánh mì trứng ốp la",
                "Bữa sáng nhanh gọn 10 phút, đủ năng lượng cho cả ngày làm việc.",
                "https://cdn.tgdd.vn/Files/2021/06/08/1358127/banh-mi-trung-op-la-202106081039071659.jpg",
                10, "Rất dễ", 1, 320, 5, 1, null);
            insertRecipe(db, 6,  "Canh rau cải nấu thịt heo",
                "Canh thanh mát giải nhiệt, bổ dưỡng và dễ nấu cho bữa cơm gia đình.",
                "https://cdn.tgdd.vn/Files/2021/03/04/1326012/cach-nau-canh-rau-cai-thit-heo-ngon-don-gian-tai-nha-202103041524568965.jpg",
                20, "Dễ", 3, 150, 1, 1, null);
            insertRecipe(db, 7,  "Cơm rang dưa bò",
                "Cơm rang thơm ngon từ thịt bò và dưa cải muối, nhanh gọn cho bữa trưa.",
                "https://cdn.tgdd.vn/Files/2021/09/16/1382073/cach-lam-com-rang-dua-bo-ngon-thom-202109161030117283.jpg",
                15, "Dễ", 2, 400, 5, 1, null);
            insertRecipe(db, 8,  "Tôm xào bông cải",
                "Tôm tươi xào với bông cải xanh giòn ngọt, ít dầu mỡ và giàu dinh dưỡng.",
                "https://cdn.tgdd.vn/Files/2022/02/21/1416459/cach-lam-tom-xao-bong-cai-xanh-don-gian-tai-nha-202202211026047736.jpg",
                20, "Dễ", 3, 220, 2, 1, null);
            insertRecipe(db, 9,  "Súp bí đỏ kem",
                "Súp bí đỏ mịn mượt, béo nhẹ từ kem tươi, thích hợp mùa đông.",
                "https://cdn.tgdd.vn/Files/2021/11/09/1394090/cach-lam-sup-bi-do-kem-tuoi-beo-ngay-thom-ngon-tai-nha-202111090931556313.jpg",
                30, "Dễ", 4, 160, 2, 1, null);
            insertRecipe(db, 10, "Gỏi cuốn tôm thịt",
                "Gỏi cuốn Việt Nam truyền thống với tôm, thịt, rau sống và tương hoisin.",
                "https://cdn.tgdd.vn/Files/2021/06/17/1360035/cach-lam-goi-cuon-tom-thit-chuan-vi-dep-mat-tai-nha-202106171011116641.jpg",
                40, "Trung bình", 4, 180, 6, 1,
                "https://www.youtube.com/watch?v=E5sHvXJjEqk");
            insertRecipe(db, 11, "Chả giò (Nem rán)",
                "Chả giò giòn rụm với nhân thịt và rau củ đậm đà, kèm nước chấm chua ngọt.",
                "https://cdn.tgdd.vn/Files/2021/05/24/1355498/bi-quyet-lam-cha-gio-chien-gion-ra-ngon-tai-nha-202105241047133093.jpg",
                60, "Trung bình", 6, 280, 6, 1, null);
            insertRecipe(db, 12, "Bánh flan caramel",
                "Bánh flan mềm mịn như lụa, thơm béo với lớp caramel đắng nhẹ đẹp mắt.",
                "https://cdn.tgdd.vn/Files/2021/03/11/1327584/cach-lam-banh-flan-mem-min-thom-ngon-tai-nha-don-gian-202103111515596254.jpg",
                50, "Trung bình", 6, 190, 3, 1, null);

            // ================================================================
            // 5. RECIPE STEPS
            // ================================================================
            // R1: Gà xào sả ớt
            insertStep(db,1,1,"Rửa sạch thịt gà, chặt miếng vừa ăn và để ráo nước.",0);
            insertStep(db,1,2,"Ướp gà cùng sả băm, ớt, muối, nước mắm và 1 muỗng đường. Để ngấm 15 phút.",900);
            insertStep(db,1,3,"Bắc chảo lên bếp, đổ dầu ăn, phi tỏi vàng thơm.",60);
            insertStep(db,1,4,"Xào gà trên lửa lớn khoảng 5 phút đến khi chín vàng đều.",300);
            insertStep(db,1,5,"Thêm sả cây đập dập vào xào cùng.",60);
            insertStep(db,1,6,"Nêm gia vị vừa miệng, tắt bếp, trang trí lá chanh và ớt.",0);

            // R2: Đậu phụ sốt cà chua
            insertStep(db,2,1,"Cắt đậu phụ thành miếng vuông khoảng 2cm.",0);
            insertStep(db,2,2,"Chiên đậu phụ trong dầu nóng đến vàng đều hai mặt.",240);
            insertStep(db,2,3,"Xào cà chua thái múi cau với hành tím đến khi nhuyễn, ra màu đỏ.",120);
            insertStep(db,2,4,"Cho đậu phụ chiên vào sốt, đảo nhẹ tay.",60);
            insertStep(db,2,5,"Nêm nước mắm, đường vừa miệng và rắc hành lá.",30);

            // R3: Bún bò Huế
            insertStep(db,3,1,"Hầm xương heo và xương bò với gừng, hành khô trong 2 tiếng để lấy nước trong.",7200);
            insertStep(db,3,2,"Phi sả băm cùng dầu màu điều cho thơm, ra màu đỏ đẹp.",300);
            insertStep(db,3,3,"Cho hỗn hợp sả vào nồi nước dùng, thêm mắm ruốc, nêm nước mắm và muối.",0);
            insertStep(db,3,4,"Luộc thịt bò, chả Huế vừa chín tới rồi thái lát.",600);
            insertStep(db,3,5,"Trần bún qua nước sôi, xếp vào tô, để thịt lên trên.",0);
            insertStep(db,3,6,"Chan nước dùng đang sôi vào tô, thêm hành lá, ớt và chanh.",0);

            // R4: Phở Bò
            insertStep(db,4,1,"Nướng gừng và hành tím trong lửa hoặc trên bếp gas đến khi thơm.",0);
            insertStep(db,4,2,"Hầm xương bò với nước lạnh, vớt bọt trong 30 phút đầu.",1800);
            insertStep(db,4,3,"Hầm thêm 1.5 tiếng với gừng nướng, hành, quế, hoa hồi.",5400);
            insertStep(db,4,4,"Nêm nước mắm, đường, muối vừa miệng và lọc nước dùng.",0);
            insertStep(db,4,5,"Thái thịt bò sống thành lát mỏng.",0);
            insertStep(db,4,6,"Trần bánh phở, xếp thịt bò tái lên, chan nước dùng sôi già và thêm hành lá.",0);

            // R5: Bánh mì trứng ốp la
            insertStep(db,5,1,"Đun nóng chảo chống dính với 1 thìa cà phê dầu ăn.",30);
            insertStep(db,5,2,"Đập 2 quả trứng vào chảo, rán lửa vừa đến khi lòng trắng đông lại.",120);
            insertStep(db,5,3,"Lật nhẹ và rán thêm 30 giây, hoặc giữ nguyên kiểu lòng đào.",30);
            insertStep(db,5,4,"Rắc muối tiêu lên trứng.",0);
            insertStep(db,5,5,"Kẹp trứng vào bánh mì cùng rau sống, dưa leo, cà rốt bào và tương ớt.",0);

            // R6: Canh rau cải
            insertStep(db,6,1,"Thái thịt heo lát mỏng, ướp muối tiêu 5 phút.",0);
            insertStep(db,6,2,"Rửa và cắt rau cải thành khúc 4-5cm.",0);
            insertStep(db,6,3,"Phi hành tím cho thơm, cho thịt heo vào xào chín.",120);
            insertStep(db,6,4,"Đổ 500ml nước vào, đun sôi, nêm nước mắm và đường.",300);
            insertStep(db,6,5,"Cho rau cải vào, đun thêm 2 phút rồi tắt bếp để giữ màu xanh.",120);

            // R7: Cơm rang dưa bò
            insertStep(db,7,1,"Thái bò thành sợi mỏng, ướp tỏi băm và nước mắm.",0);
            insertStep(db,7,2,"Phi tỏi thơm, xào bò lửa lớn đến khi chín.",90);
            insertStep(db,7,3,"Vớt bò ra, cho dưa cải vắt ráo vào xào.",90);
            insertStep(db,7,4,"Cho cơm nguội vào đảo đều với bò và dưa.",180);
            insertStep(db,7,5,"Nêm gia vị, thêm trứng đánh tan vào và đảo tiếp.",60);

            // R8: Tôm xào bông cải
            insertStep(db,8,1,"Bóc vỏ tôm, bỏ đầu và chỉ đen, thấm khô.",0);
            insertStep(db,8,2,"Cắt bông cải thành miếng vừa, trần qua nước sôi 2 phút.",120);
            insertStep(db,8,3,"Xào tỏi thơm, thêm tôm vào xào lửa lớn đến khi tôm đỏ hồng.",120);
            insertStep(db,8,4,"Cho bông cải vào, nêm dầu hào, muối tiêu và đảo đều.",120);
            insertStep(db,8,5,"Tắt bếp, rắc hành lá và bày ra đĩa.",0);

            // R9: Súp bí đỏ kem
            insertStep(db,9,1,"Gọt vỏ bí đỏ, cắt hạt lựu, hấp chín trong 15 phút.",900);
            insertStep(db,9,2,"Xào hành tây thái hạt lựu với bơ đến khi mềm.",180);
            insertStep(db,9,3,"Cho bí đỏ và hành vào máy xay nhuyễn cùng nước hầm.",0);
            insertStep(db,9,4,"Đun hỗn hợp sôi, thêm kem tươi và nêm muối tiêu.",300);
            insertStep(db,9,5,"Bày vào tô, trang trí với hạt bí nướng và mùi tây.",0);

            // R10: Gỏi cuốn
            insertStep(db,10,1,"Luộc tôm, bóc vỏ và chẻ đôi dọc theo sống lưng.",300);
            insertStep(db,10,2,"Luộc thịt heo thái mỏng.",300);
            insertStep(db,10,3,"Nhúng bánh tráng vào nước ấm cho mềm, đặt lên thớt.",0);
            insertStep(db,10,4,"Xếp rau sống, bún, thịt, tôm vào giữa bánh tráng.",0);
            insertStep(db,10,5,"Cuộn chặt tay, bày ra đĩa kèm nước chấm hoisin.",0);

            // R11: Chả giò
            insertStep(db,11,1,"Trộn thịt heo băm, miến, nấm mèo, cà rốt và gia vị thành nhân.",0);
            insertStep(db,11,2,"Trải bánh tráng, cho nhân vào cuộn chặt, dán mép bằng lòng trắng trứng.",0);
            insertStep(db,11,3,"Chiên chả giò trong dầu vừa nóng ở lửa vừa phải.",600);
            insertStep(db,11,4,"Lật đều cho vàng giòn đều hai mặt.",300);
            insertStep(db,11,5,"Vớt ra giấy thấm dầu, dùng kèm rau sống và nước mắm chua ngọt.",0);

            // R12: Bánh flan
            insertStep(db,12,1,"Nấu caramel: đun 50g đường với 2 muỗng nước đến khi vàng cánh gián.",300);
            insertStep(db,12,2,"Đổ caramel vào khuôn, ngiêng khuôn cho đều đáy.",0);
            insertStep(db,12,3,"Đánh 3 trứng với 50g đường đến khi tan.",0);
            insertStep(db,12,4,"Thêm 300ml sữa tươi và 1 muỗng vani, lọc qua rây mịn.",0);
            insertStep(db,12,5,"Đổ hỗn hợp vào khuôn caramel, hấp cách thủy 30 phút.",1800);
            insertStep(db,12,6,"Để nguội rồi lật ngược khuôn ra đĩa. Có thể để lạnh 2 tiếng trước khi dùng.",0);

            // ================================================================
            // 6. RECIPE INGREDIENTS
            // ================================================================
            insertRI(db,1,1,500,"gram"); insertRI(db,1,2,3,"cây"); insertRI(db,1,3,2,"quả");
            insertRI(db,1,13,4,"tép"); insertRI(db,1,10,2,"muỗng"); insertRI(db,1,11,1,"muỗng");

            insertRI(db,2,4,2,"bìa"); insertRI(db,2,5,2,"quả"); insertRI(db,2,6,1,"củ");
            insertRI(db,2,10,1,"muỗng"); insertRI(db,2,29,2,"nhánh");

            insertRI(db,3,8,300,"gram"); insertRI(db,3,17,200,"gram"); insertRI(db,3,2,5,"cây");
            insertRI(db,3,14,2,"nhánh"); insertRI(db,3,10,3,"muỗng"); insertRI(db,3,26,400,"gram");

            insertRI(db,4,8,400,"gram"); insertRI(db,4,9,400,"gram"); insertRI(db,4,14,1,"củ");
            insertRI(db,4,10,2,"muỗng"); insertRI(db,4,11,1,"muỗng"); insertRI(db,4,6,1,"củ");

            insertRI(db,5,7,2,"quả"); insertRI(db,5,20,1,"ổ");
            insertRI(db,5,12,1,"nhúm"); insertRI(db,5,10,1,"muỗng");

            insertRI(db,6,18,300,"gram"); insertRI(db,6,17,200,"gram");
            insertRI(db,6,12,1,"nhúm"); insertRI(db,6,10,1,"muỗng");

            insertRI(db,7,8,200,"gram"); insertRI(db,7,27,300,"gram");
            insertRI(db,7,7,1,"quả"); insertRI(db,7,13,3,"tép");

            insertRI(db,8,24,300,"gram"); insertRI(db,8,13,3,"tép");
            insertRI(db,8,28,1,"muỗng"); insertRI(db,8,29,2,"nhánh");

            insertRI(db,9,21,400,"gram"); insertRI(db,9,6,1,"củ");
            insertRI(db,9,16,100,"ml"); insertRI(db,9,17,10,"gram");

            insertRI(db,10,24,200,"gram"); insertRI(db,10,17,150,"gram");
            insertRI(db,10,26,100,"gram"); insertRI(db,10,18,1,"bó");

            insertRI(db,11,17,300,"gram"); insertRI(db,11,22,1,"củ");
            insertRI(db,11,23,3,"tai"); insertRI(db,11,7,1,"quả");

            insertRI(db,12,7,3,"quả"); insertRI(db,12,16,300,"ml");
            insertRI(db,12,11,80,"gram"); insertRI(db,12,15,1,"muỗng");

            // ================================================================
            // 7. NUTRITION FACTS
            // ================================================================
            insertNut(db,1,350,28.5f,15.0f,8.0f,1.0f,2.5f,820f);
            insertNut(db,2,180,12.0f,9.5f,11.0f,2.5f,4.0f,550f);
            insertNut(db,3,480,32.0f,18.0f,42.0f,2.0f,3.0f,1200f);
            insertNut(db,4,420,30.0f,14.0f,45.0f,1.5f,2.0f,1100f);
            insertNut(db,5,320,14.0f,16.0f,30.0f,1.0f,2.0f,600f);
            insertNut(db,6,150,12.0f,5.5f,8.0f,3.0f,1.5f,400f);
            insertNut(db,7,400,22.0f,12.0f,50.0f,2.0f,3.0f,900f);
            insertNut(db,8,220,25.0f,7.0f,12.0f,4.0f,3.0f,700f);
            insertNut(db,9,160,4.0f,9.0f,18.0f,3.5f,8.0f,500f);
            insertNut(db,10,180,16.0f,4.0f,20.0f,2.0f,2.0f,650f);
            insertNut(db,11,280,18.0f,14.0f,22.0f,1.5f,2.0f,750f);
            insertNut(db,12,190,6.0f,7.0f,26.0f,0.5f,22.0f,120f);

            // ================================================================
            // 8. REVIEWS (nhiều đánh giá)
            // ================================================================
            insertRev(db,1,5,"Ngon tuyệt! Gia đình mình ai cũng khen. Sẽ nấu lại lần nữa.");
            insertRev(db,1,4,"Vị sả ớt rất thơm, nước mắm vừa không bị mặn. Chuẩn bị nguyên liệu mất chút thời gian nhưng rất đáng.");
            insertRev(db,1,5,"Làm theo đúng từng bước là ra ngon như nhà hàng!");
            insertRev(db,2,5,"Đơn giản mà ngon, mình ăn chay hàng tuần cũng không thấy chán.");
            insertRev(db,2,4,"Cà chua phải chín đỏ thì mới ngon, lần sau mình để chín hơn.");
            insertRev(db,3,5,"Cay vừa phải, nước dùng đậm đà y chang ngoài Huế! Mình người Huế xác nhận luôn.");
            insertRev(db,3,4,"Khó hơn tưởng nhưng công thức rất chi tiết dễ làm theo.");
            insertRev(db,3,3,"Nước dùng của mình chưa đủ đậm, chắc phải hầm lâu hơn.");
            insertRev(db,4,5,"Nước phở trong và ngọt tự nhiên, không cần bột ngọt. Tuyệt vời!");
            insertRev(db,4,4,"Mất công thật nhưng xứng đáng. Cả nhà ai cũng khen.");
            insertRev(db,5,5,"Siêu nhanh! 10 phút là xong bữa sáng rồi, hoàn hảo cho ngày bận.");
            insertRev(db,5,4,"Thêm phô mai vào thì ngon hơn nữa. Mình hay ăn như vậy.");
            insertRev(db,6,4,"Canh ngọt thanh, con nhỏ nhà mình ăn được ngay.");
            insertRev(db,6,5,"Nấu 20 phút mà ngon bất ngờ. Rau vẫn xanh và giòn.");
            insertRev(db,7,4,"Cơm rang thơm và không bị khô. Bí quyết là để cơm nguội trước.");
            insertRev(db,8,5,"Tôm tươi xào giòn, bông cải còn xanh và ngọt. Rất lành mạnh.");
            insertRev(db,9,5,"Súp mịn mượt, béo nhẹ. Làm đãi bạn bè ai cũng ngạc nhiên.");
            insertRev(db,10,4,"Gỏi cuốn tươi ngon, cuộn hơi khó một chút nhưng quen là được.");
            insertRev(db,11,5,"Chả giò giòn rụm, không bị nổ khi chiên. Nhân đầy đặn và thơm.");
            insertRev(db,12,5,"Bánh flan mịn mượt như ngoài tiệm. Lớp caramel đắng đắng rất ngon!");

            // ================================================================
            // 9. FAVORITES
            // ================================================================
            insertFav(db, 1);  // Gà xào sả ớt
            insertFav(db, 4);  // Phở Bò
            insertFav(db, 10); // Gỏi cuốn
            insertFav(db, 12); // Bánh flan

            // ================================================================
            // 10. SHOPPING LIST + ITEMS
            // ================================================================
            ShoppingListEntity sl = new ShoppingListEntity();
            sl.created_at = System.currentTimeMillis();
            long listId = db.shoppingDao().createShoppingList(sl);

            db.shoppingDao().insertShoppingItems(Arrays.asList(
                makeShopItem((int)listId, "Thịt gà",       500, "gram", false),
                makeShopItem((int)listId, "Thịt bò",       300, "gram", false),
                makeShopItem((int)listId, "Tôm sú",        300, "gram", false),
                makeShopItem((int)listId, "Đậu phụ",       2,   "bìa",  false),
                makeShopItem((int)listId, "Rau cải",       300, "gram", false),
                makeShopItem((int)listId, "Cà chua",       3,   "quả",  false),
                makeShopItem((int)listId, "Trứng gà",      6,   "quả",  false),
                makeShopItem((int)listId, "Sả",            4,   "cây",  false),
                makeShopItem((int)listId, "Nước mắm",      1,   "chai", false),
                makeShopItem((int)listId, "Bánh mì",       2,   "ổ",    false),
                makeShopItem((int)listId, "Bún tươi",      400, "gram", false),
                makeShopItem((int)listId, "Sữa tươi",      500, "ml",   false),
                makeShopItem((int)listId, "Bơ lạt",        50,  "gram", false),
                makeShopItem((int)listId, "Khoai tây",     2,   "củ",   false),
                makeShopItem((int)listId, "Cà rốt",        2,   "củ",   true)
            ));

            // ================================================================
            // 11. POSTS + COMMENTS
            // ================================================================
            long p1 = insertPost(db,"Chia sẻ cách nấu Gà xào sả ớt siêu ngon!",
                "Mình vừa thử nấu theo công thức trên app, gia đình khen hết lời! Bí quyết là ướp gà ít nhất 15 phút và xào lửa thật to.",
                "Minh Tâm", 24);
            long p2 = insertPost(db,"Mẹo xào đậu phụ không bị nát",
                "Chiên sơ đậu phụ trong dầu nóng trước, rồi mới xào với sốt cà chua. Đảm bảo không nát mà vàng đẹp!",
                "Thu Hà", 15);
            long p3 = insertPost(db,"Lần đầu tự nấu Phở Bò tại nhà — thành công!",
                "Mất 2 tiếng nhưng nước dùng trong và ngọt tự nhiên, không thua gì ngoài hàng. Cảm ơn app CookApp đã có hướng dẫn chi tiết!",
                "Đức Quân", 31);
            long p4 = insertPost(db,"Thực đơn bữa sáng lành mạnh của mình tuần này",
                "Sáng: Bánh mì trứng ốp la + canh rau cải. Nhẹ nhàng mà đủ năng lượng cả ngày!",
                "Lê Dương", 8);
            long p5 = insertPost(db,"Review Bún bò Huế tự nấu",
                "Người Huế chính gốc thử làm bún bò theo app. Kết quả: nước dùng đậm vị, chỉ thiếu chả Huế nhà làm thôi! Các bạn thử đi.",
                "Ngọc Anh", 42);
            long p6 = insertPost(db,"Gỏi cuốn cho bữa tối thanh mát",
                "Trời nóng mà làm gỏi cuốn thì tuyệt. Tôm luộc vừa ngọt, rau sống tươi mát. Kèm nước chấm hoisin thêm tương ớt là hoàn hảo.",
                "Khắc Trí", 19);
            long p7 = insertPost(db,"Mình vừa làm thành công bánh flan!",
                "Lần đầu làm bánh flan theo công thức trên app. Mịn mượt y như ngoài tiệm! Bí quyết: hấp lửa nhỏ và lọc bọt kỹ.",
                "Hương Giang", 27);

            insertCmt(db,(int)p1,"Khắc Trí","Mình cũng thử rồi, ngon thật sự!");
            insertCmt(db,(int)p1,"Thu Hà","Ướp lâu hơn thì còn ngon hơn nha bạn.");
            insertCmt(db,(int)p1,"Lê Dương","Nhà mình thêm thêm lá chanh khi xào, thơm lắm!");

            insertCmt(db,(int)p2,"Minh Tâm","Hay quá, lần sau mình thử cách này luôn!");
            insertCmt(db,(int)p2,"Đức Quân","Chiên bao nhiêu độ dầu vậy bạn?");

            insertCmt(db,(int)p3,"Lê Dương","Đỉnh quá bạn, bao giờ share công thức cải tiến thêm đi!");
            insertCmt(db,(int)p3,"Thu Hà","Nước dùng phải hầm bao lâu vậy bạn?");
            insertCmt(db,(int)p3,"Minh Tâm","Mình hầm 2 tiếng là đủ ngọt rồi.");

            insertCmt(db,(int)p4,"Đức Quân","Ăn vậy mà vẫn no không bạn?");
            insertCmt(db,(int)p4,"Ngọc Anh","Mình thêm bơ đậu phộng vào bánh mì nữa, ngon cực!");

            insertCmt(db,(int)p5,"Khắc Trí","Ở Đà Nẵng có bán chả Huế đóng gói đó bạn!");
            insertCmt(db,(int)p5,"Thu Hà","Mắm ruốc mua loại nào ngon vậy bạn?");

            insertCmt(db,(int)p6,"Lê Dương","Tôm bao nhiêu con là vừa cho 4 người ăn bạn?");
            insertCmt(db,(int)p6,"Hương Giang","Mình hay thêm bơ đậu phộng vào nước chấm, ngon lắm!");

            insertCmt(db,(int)p7,"Minh Tâm","Wao! Trông đẹp quá, bao giờ tới tay mình làm được vậy?");
            insertCmt(db,(int)p7,"Ngọc Anh","Khuôn gì vậy bạn ơi, silicon hay nhôm?");
        });
    }

    // ================================================================
    // Helper methods
    // ================================================================
    private static void insertCat(AppDatabase db, int id, String name) { /* unused directly */ }
    private static void insertDiet(AppDatabase db, int id, String name) { /* unused directly */ }
    private static void insertIng(AppDatabase db, int id, String name) {
        IngredientEntity e = new IngredientEntity();
        e.id = id;
        e.name = name;
        db.recipeDao().insertIngredient(e);
    }

    private static RecipeEntity makeR(int id, String title, String desc, String img,
                                     int time, String diff, int serv, int cal, int catId, int dietId,
                                     String videoUrl) {
        RecipeEntity e = new RecipeEntity();
        e.id=id; e.title=title; e.description=desc; e.image_url=img;
        e.cook_time=time; e.difficulty=diff; e.servings=serv;
        e.calories=cal; e.category_id=catId; e.diet_type_id=dietId;
        e.video_url=videoUrl;
        return e;
    }
    private static void insertRecipe(AppDatabase db, int id, String title, String desc, String img,
                                     int time, String diff, int serv, int cal, int catId, int dietId,
                                     String videoUrl) {
        db.recipeDao().insertRecipe(makeR(id,title,desc,img,time,diff,serv,cal,catId,dietId,videoUrl));
    }
    private static void insertStep(AppDatabase db, int rid, int num, String inst, int timer) {
        RecipeStepEntity e = new RecipeStepEntity();
        e.recipe_id=rid; e.step_number=num; e.instruction=inst; e.timer_seconds=timer;
        db.recipeDao().insertStep(e);
    }
    private static void insertRI(AppDatabase db, int rid, int iid, float qty, String unit) {
        RecipeIngredientEntity e = new RecipeIngredientEntity();
        e.recipe_id=rid; e.ingredient_id=iid; e.quantity=qty; e.unit=unit;
        db.recipeDao().insertRecipeIngredient(e);
    }
    private static void insertNut(AppDatabase db, int rid, int cal, float prot, float fat,
                                  float carbs, float fiber, float sugar, float sodium) {
        NutritionFactEntity e = new NutritionFactEntity();
        e.recipe_id=rid; e.calories=cal; e.protein=prot; e.fat=fat;
        e.carbs=carbs; e.fiber=fiber; e.sugar=sugar; e.sodium=sodium;
        db.nutritionDao().insertNutritionFact(e);
    }
    private static void insertRev(AppDatabase db, int rid, int rating, String comment) {
        ReviewEntity e = new ReviewEntity();
        e.recipe_id=rid; e.rating=rating; e.comment=comment;
        db.favoriteReviewDao().insertReview(e);
    }
    private static void insertFav(AppDatabase db, int rid) {
        FavoriteEntity e = new FavoriteEntity(); e.recipe_id=rid;
        db.favoriteReviewDao().addFavorite(e);
    }
    private static ShoppingListItemEntity makeShopItem(int listId, String name, float qty, String unit, boolean checked) {
        ShoppingListItemEntity e = new ShoppingListItemEntity();
        e.shopping_list_id=listId; e.ingredient_name=name; e.quantity=qty; e.unit=unit; e.checked=checked;
        return e;
    }
    private static long insertPost(AppDatabase db, String title, String content, String author, int likes) {
        PostEntity e = new PostEntity();
        e.title=title; e.content=content; e.author=author; e.likes=likes;
        e.created_at=System.currentTimeMillis() - (long)(Math.random() * 86400000L * 5);
        return db.communityDao().insertPost(e);
    }
    private static void insertCmt(AppDatabase db, int pid, String author, String content) {
        PostCommentEntity e = new PostCommentEntity();
        e.post_id=pid; e.author=author; e.content=content;
        e.created_at=System.currentTimeMillis();
        db.communityDao().insertComment(e);
    }
}
