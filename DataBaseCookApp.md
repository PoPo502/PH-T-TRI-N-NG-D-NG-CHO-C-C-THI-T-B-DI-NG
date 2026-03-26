HỌC VIỆN CÔNG NGHỆ BƯU CHÍNH VIỄN THÔNG
KHOA AN TOÀN THÔNG TIN
BÁO CÁO BÀI TẬP LỚN
HỌC PHẦN: AN TOÀN MẠNG NÂNG CAO
MÃ HỌC PHẦN: INT1483
ĐỀ TÀI: <TÊN ĐỀ TÀI>
  
Các sinh viên thực hiện (trưởng nhóm xếp số 1):
<Mã sinh viên><Họ tên sinh viên>
Tên nhóm: <số nhóm>
Tên lớp: D22AT-01
Giảng viên hướng dẫn: PGS.TS. Hoàng Xuân Dậu
HÀ NỘI 3-2026
MỤC LỤC
MỤC LỤC2
1.1 Phần cơ sở dữ liệu của Thành viên 1 – Phạm Đức Quân3
1.2 Phần cơ sở dữ liệu của Thành viên 2 – Nguyễn Khắc Trí6
1.3 Phần cơ sở dữ liệu của Thành viên 3 – Phạm Minh Tâm7
1.4 Phần cơ sở dữ liệu của Thành viên 3 – Lê Tiến Dương10
1.5 Các luồng xử lý và truy vấn CSDL chính14
1.5.1 Lấy toàn bộ danh sách công thức14
1.5.2 Lấy công thức theo danh mục14
1.5.3 Tìm kiếm thông minh14
1.5.4 Quản lý yêu thích15
1.5.5 Tạo danh sách mua sắm15
1.5.6 Hẹn giờ theo từng bước nấu15
Hệ thống sử dụng SQLite làm hệ quản trị cơ sở dữ liệu cục bộ trên Android. Mô hình hóa bảng dữ liệu bằng entity. Ứng dụng sử dụng Android Room (SQLite) làm cơ sở dữ liệu cục bộ, được tổ chức theo mô hình Repository Pattern. Toàn bộ schema nằm trong package com.example.cookapp.data, gồm file: Entities.kt (định nghĩa bảng), Daos.kt (truy vấn), và AppRepository.kt (lớp trung gian) giúp:
Định nghĩa truy vấn bằng DAO rõ ràng
Hỗ trợ quan hệ giữa các bảng
Giảm lỗi do viết raw query thủ công
Dễ bảo trì và mở rộng hơn
Thiết kế cơ sở dữ liệu theo từng thành viên
Phần cơ sở dữ liệu của Thành viên 1 – Phạm Đức Quân
Phụ trách: Cung cấp công thức nấu ăn, Tìm kiếm công thức, Lọc công thức theo chế độ ăn uống
Bảng categories
Bảng categories dùng để lưu danh mục món ăn: phân nhóm công thức hỗ trợ hiển thị theo từng loại món phục vụ lọc theo danh mục
Thuộc tính

--- Table ---
Cột | Kiểu | Mô tả
id | Integer | Mã danh mục
name | Text | Tên danh mục
-------------
Cột
Kiểu
Mô tả
id
Integer
Mã danh mục
name
Text
Tên danh mục
Ví dụ dữ liệu
Lành mạnh
Tráng miệng
Gia đình
Bánh
Bảng diet_types
Bảng diet_types dùng để lưu các chế độ ăn mà ứng dụng hỗ trợ: hỗ trợ lọc công thức theo chế độ ăn phục vụ người dùng có nhu cầu dinh dưỡng đặc biệt
Thuộc tính

--- Table ---
Cột | Kiểu | Mô tả
id | Integer | Mã chế độ ăn
name | Text | Tên chế độ ăn (ăn chay/keto/ăn thường)
-------------
Cột
Kiểu
Mô tả
id
Integer
Mã chế độ ăn
name
Text
Tên chế độ ăn (ăn chay/keto/ăn thường)
Ví dụ
Thông thường
Ăn chay
Bảng ingredients
Bảng ingredients là từ điển nguyên liệu dùng chung cho toàn hệ thống: tránh lặp tên nguyên liệu trong từng công thức hỗ trợ tìm kiếm theo nguyên liệu hỗ trợ shopping list
Thuộc tính

--- Table ---
Cột | Kiểu | Mô tả
id | Integer | Mã nguyên liệu
name | Text | Tên nguyên liệu
-------------
Cột
Kiểu
Mô tả
id
Integer
Mã nguyên liệu
name
Text
Tên nguyên liệu
Bảng recipes
Đây là bảng trung tâm của hệ thống: lưu thông tin chính của từng món ăn phục vụ màn hình danh sách món, chi tiết món, tìm kiếm, lọc. Bảng này đáp ứng trực tiếp yêu cầu “mỗi công thức gồm tên món, hình ảnh, nguyên liệu, bước nấu, thời gian chuẩn bị, độ khó”.
Thuộc tính

--- Table ---
Cột | Kiểu | Mô tả
id | Integer | Mã công thức
title | Text | Tên món ăn
description | Text | Mô tả món ăn
image_url | Text | URL ảnh minh họa
cook_time | Integer | Thời gian nấu
difficulty | Text | Độ khó
servings | Integer | Số khẩu phần ăn
calories | Integer | Lượng calo
category_id | Integer | Danh mục công thức
diet_type_id | Integer | Chế độ ăn uống
-------------
Cột
Kiểu
Mô tả
id
Integer
Mã công thức
title
Text
Tên món ăn
description
Text
Mô tả món ăn
image_url
Text
URL ảnh minh họa
cook_time
Integer
Thời gian nấu
difficulty
Text
Độ khó
servings
Integer
Số khẩu phần ăn
calories
Integer
Lượng calo
category_id
Integer
Danh mục công thức
diet_type_id
Integer
Chế độ ăn uống
DAO liên quan: 

--- Table ---
Phương thức | Mô tả
getAllRecipes() | Lấy tất cả công thức + JOIN chi tiết
getRecipesByCategory(catName) | Lọc theo danh mục
smartSearchRaw(query) | Tìm kiếm nâng cao bằng Raw Query
-------------
Phương thức
Mô tả
getAllRecipes()
Lấy tất cả công thức + JOIN chi tiết
getRecipesByCategory(catName)
Lọc theo danh mục
smartSearchRaw(query)
Tìm kiếm nâng cao bằng Raw Query
Repository - AppRepository

--- Table ---
Phương thức | Mô tả
getAllRecipes() | Lấy tất cả công thức, map sang domain model
getRecipesByCategory(catName) | Lọc công thức theo danh mục
smartSearch(keywords, allergies, isVegan, category) | Tìm kiếm & lọc kết hợp đa điều kiện
-------------
Phương thức
Mô tả
getAllRecipes()
Lấy tất cả công thức, map sang domain model
getRecipesByCategory(catName)
Lọc công thức theo danh mục
smartSearch(keywords, allergies, isVegan, category)
Tìm kiếm & lọc kết hợp đa điều kiện
Phần cơ sở dữ liệu của Thành viên 2 – Nguyễn Khắc Trí
Phụ trách: Video hướng dẫn, chế độ xem công thức, hẹn giờ nấu ăn
Bảng recipe_steps
Bảng này lưu từng bước thực hiện món ăn: hiển thị chi tiết các bước nấu làm dữ liệu đầu vào cho cooking mode làm cơ sở cho hẹn giờ theo bước. Phần này liên quan trực tiếp tới chức năng “chế độ xem công thức khi nấu” và “hẹn giờ nấu ăn” trong đặc tả hệ thống.
Thuộc tính

--- Table ---
Cột | Kiểu | Mô tả
id | Integer | Mã bước
recipe_id | Integer | Công thức cha
step_number | Integer | Thứ tự bước (sắp xếp hiển thị)
instruction | Text | Nội dung hướng dẫn bước đó
timer_seconds | Integer | Thời gian hẹn giờ của bước (giây, 0 = không hẹn)
-------------
Cột
Kiểu
Mô tả
id
Integer
Mã bước
recipe_id
Integer
Công thức cha
step_number
Integer
Thứ tự bước (sắp xếp hiển thị)
instruction
Text
Nội dung hướng dẫn bước đó
timer_seconds
Integer
Thời gian hẹn giờ của bước (giây, 0 = không hẹn)
Domain model
Chức năng cooking mode sử dụng bảng recipe_steps làm nền tảng chính. Từ bảng này, hệ thống có thể: lấy danh sách các bước nấu theo món sắp xếp theo step_number hiển thị từng bước theo thứ tự tạo giao diện điều hướng next/prev.
Phần cơ sở dữ liệu của Thành viên 3 – Phạm Minh Tâm
Phụ trách: Tạo danh sách mua sắm, tùy chỉnh khẩu phần công thức, thông tin dinh dưỡng, tích hợp mua sắm (API)
Bảng recipe_ingredients (Bảng trung gian)
Mục đích: Bảng liên kết N-N giữa recipes và ingredients, lưu định lượng và đơn vị cho từng nguyên liệu trong mỗi công thức. Là nền tảng cho Tùy chỉnh khẩu phần và Danh sách mua sắm.

--- Table ---
Cột | Kiểu | Mô tả
id | Integer | Mã bản ghi
recipe_id | Integer | Công thức
ingredient_id | Integer | Nguyên liệu
quantity | real | Số lượng (cơ sở = 1 khẩu phần)
unit | Text | Đơn vị (gram, ml, muỗng, …)
-------------
Cột
Kiểu
Mô tả
id
Integer
Mã bản ghi
recipe_id
Integer
Công thức
ingredient_id
Integer
Nguyên liệu
quantity
real
Số lượng (cơ sở = 1 khẩu phần)
unit
Text
Đơn vị (gram, ml, muỗng, …)
Bảng nutrition_facts

--- Table ---
Cột | Kiểu | Mô tả
id | Integer | Mã bản ghi
recipe_id | Integer | 1 công thức → 1 bản dinh dưỡng
calories | Integer | Tổng calo (kcal)
protein | real | Protein (g)
fat | real | Chất béo (g)
carbs | real | Carbohydrate (g)
fiber | real | Chất xơ (g)
sugar | real | Đường (g)
sodium | real | Natri (mg)
-------------
Cột
Kiểu
Mô tả
id
Integer
Mã bản ghi
recipe_id
Integer
1 công thức → 1 bản dinh dưỡng
calories
Integer
Tổng calo (kcal)
protein
real
Protein (g)
fat
real
Chất béo (g)
carbs
real
Carbohydrate (g)
fiber
real
Chất xơ (g)
sugar
real
Đường (g)
sodium
real
Natri (mg)
DAO - NutritionDAO

--- Table ---
Phương thức | Mô tả
insertnutritionFact(fact) | Thêm / cập nhật dữ liệu dinh dưỡng
getNutritionByRecipe(recipeld) | Lấy dinh dưỡng theo công thức
updateNutritionFact(fact) | Cập nhật giá trị
-------------
Phương thức
Mô tả
insertnutritionFact(fact)
Thêm / cập nhật dữ liệu dinh dưỡng
getNutritionByRecipe(recipeld)
Lấy dinh dưỡng theo công thức
updateNutritionFact(fact)
Cập nhật giá trị
Bảng shopping_list: Header của mỗi phiên danh sách mua sắm, lưu thời điểm tạo.

--- Table ---
Cột | Kiểu | Mô tả
id | Integer | Mã danh sách
Create_at | Integer | Timestamp tạo (Unix ms)
-------------
Cột
Kiểu
Mô tả
id
Integer
Mã danh sách
Create_at
Integer
Timestamp tạo (Unix ms)
Bảng shopping_list_items: Lưu từng mặt hàng trong danh sách mua sắm, hỗ trợ đánh dấu đã mua.

--- Table ---
Cột | Kiểu | Mô tả
id | Integer | Mã mặt hàng
shopping_list_id | Integer | Danh sách cha
ingredient_name | Integer | Nguyên liệu
quantity | real | Số lượng cần mua
unit | Text | Đơn vị (gram, ml, muỗng, …)
checked | Integer | Đã mua chưa
-------------
Cột
Kiểu
Mô tả
id
Integer
Mã mặt hàng
shopping_list_id
Integer
Danh sách cha
ingredient_name
Integer
Nguyên liệu
quantity
real
Số lượng cần mua
unit
Text
Đơn vị (gram, ml, muỗng, …)
checked
Integer
Đã mua chưa
DAO liên quan

--- Table ---
Phương thức | Mô tả
createShoppingList(list) | Tạo header danh sách, trả về
insertShoppingItems(items) | Chèn hàng loạt items vào danh sách
getActiveShoppingItems() | Lấy items, sắp xếp: chưa mua trước, mới nhất trước
updateShoppingItemState(id, isChecked) | Toggle trạng thái đã/chưa mua
clearCheckedItems() | Xóa hết items đã đánh dấu
-------------
Phương thức
Mô tả
createShoppingList(list)
Tạo header danh sách, trả về
insertShoppingItems(items)
Chèn hàng loạt items vào danh sách
getActiveShoppingItems()
Lấy items, sắp xếp: chưa mua trước, mới nhất trước
updateShoppingItemState(id, isChecked)
Toggle trạng thái đã/chưa mua
clearCheckedItems()
Xóa hết items đã đánh dấu
Tích hợp API mua sắm
Repository – AppRepository

--- Table ---
Phương thức | Mô tả
addlngredientsToShoppingList(ingredients) | Tạo phiên mua sắm mới từ nguyên liệu công thức
getShoppingListItems() | Lấy danh sách item (chưa mua trước)
toggleShoppingItemState(itemld,isChecked) | Lấy items, sắp xếp: chưa mua trước, mới nhất trước
clearCheckedItems() | Xóa hết items đã đánh dấu
getNutrition(recipeld) | Lấy thông tin dinh dưỡng theo công thức
saveNutrition(fact) | Lưu / cập nhật dữ liệu dinh dưỡng
-------------
Phương thức
Mô tả
addlngredientsToShoppingList(ingredients)
Tạo phiên mua sắm mới từ nguyên liệu công thức
getShoppingListItems()
Lấy danh sách item (chưa mua trước)
toggleShoppingItemState(itemld,isChecked)
Lấy items, sắp xếp: chưa mua trước, mới nhất trước
clearCheckedItems()
Xóa hết items đã đánh dấu
getNutrition(recipeld)
Lấy thông tin dinh dưỡng theo công thức
saveNutrition(fact)
Lưu / cập nhật dữ liệu dinh dưỡng
Phần cơ sở dữ liệu của Thành viên 3 – Lê Tiến Dương
Phụ trách: Lưu công thức yêu thích, chia sẻ công thức, góp ý và đánh giá công thức, cộng đồng người dùng
Bảng favorites
Bảng favorites dùng để lưu các món ăn mà người dùng đã đánh dấu yêu thích. Hỗ trợ nút thả tim, xây dựng danh sách món yêu thích, giúp truy cập nhanh những món thường xem.
Thuộc tính

--- Table ---
Cột | Kiểu | Mô tả
id | Integer | Mã bản ghi
recipe_id | integer | Mã công thức (unique — không trùng)
-------------
Cột
Kiểu
Mô tả
id
Integer
Mã bản ghi
recipe_id
integer
Mã công thức (unique — không trùng)
DAO liên quan

--- Table ---
Phương thức | Mô tả
isFavorite(recipeld) | Kiểm tra công thức đã được yêu thích chưa (trả về count)
addFavorite(fav) | Thêm vào yêu thích (IGNORE nếu đã tồn tại)
removeFavorite(recipeld) | Xóa khỏi yêu thích
getFavoriteRecipes() | Lấy toàn bộ công thức yêu thích kèm chi tiết
-------------
Phương thức
Mô tả
isFavorite(recipeld)
Kiểm tra công thức đã được yêu thích chưa (trả về count)
addFavorite(fav)
Thêm vào yêu thích (IGNORE nếu đã tồn tại)
removeFavorite(recipeld)
Xóa khỏi yêu thích
getFavoriteRecipes()
Lấy toàn bộ công thức yêu thích kèm chi tiết
Repsitory - AppRepository

--- Table ---
Phương thức | Mô tả
isFavorite(recipeld) | Kiểm tra công thức đã được yêu thích chưa (trả về count)
toggleFavorite(recipeld) | Thêm / bỏ yêu thích, trả true/false
getFavoriteRecipes() | Lấy toàn bộ công thức yêu thích kèm chi tiết
submitReview(recipeld, rating, comment) | Gửi đánh giá sao + bình luận
getReviews(recipeld) | Lấy danh sách đánh giá của công thức
getAverageRating(recipeld) | Tính điểm trung bình (null nếu chưa có)
getReviewCount(recipeld) | Đếm số đánh giá
getAllPost() | Lấy tất cả bài viết cộng đồng
createPost(little, content, author) | Tạo bài viết mới
likePost(postId) | Tăng lượt thích (+1)
addComment(postId, author, content) | Thêm bình luận vào bài viết
getComments(postId) | Lấy bình luận của bài viết
-------------
Phương thức
Mô tả
isFavorite(recipeld)
Kiểm tra công thức đã được yêu thích chưa (trả về count)
toggleFavorite(recipeld)
Thêm / bỏ yêu thích, trả true/false
getFavoriteRecipes()
Lấy toàn bộ công thức yêu thích kèm chi tiết
submitReview(recipeld, rating, comment)
Gửi đánh giá sao + bình luận
getReviews(recipeld)
Lấy danh sách đánh giá của công thức
getAverageRating(recipeld)
Tính điểm trung bình (null nếu chưa có)
getReviewCount(recipeld)
Đếm số đánh giá
getAllPost()
Lấy tất cả bài viết cộng đồng
createPost(little, content, author)
Tạo bài viết mới
likePost(postId)
Tăng lượt thích (+1)
addComment(postId, author, content)
Thêm bình luận vào bài viết
getComments(postId)
Lấy bình luận của bài viết
Bảng reviews: dùng để lưu đánh giá và nhận xét với công thức: Hỗ trợ chấm sao lưu góp ý hiển thị phản hồi cho món ăn
Thuộc tính

--- Table ---
Cột | Kiểu | Mô tả
id | Integer | Mã đánh giá
recipe_id | Integer | Công thức được đánh giá
rating | Integer | Số sao (1–5)
comment | Text | Nội dung bình luận
-------------
Cột
Kiểu
Mô tả
id
Integer
Mã đánh giá
recipe_id
Integer
Công thức được đánh giá
rating
Integer
Số sao (1–5)
comment
Text
Nội dung bình luận
DAO

--- Table ---
Phương thức | Mô tả
insertReview(review) | Thêm đánh giá
getReviewsByRecipe(recipeld) | Lấy tất cả đánh giá của công thức, mới nhất trước
getAverageRating(recipeld) | Điểm trung bình
getReviewCount(reciepeld) | Số lượng đánh giá
deleteReview(review) | Xóa đánh giá
-------------
Phương thức
Mô tả
insertReview(review)
Thêm đánh giá
getReviewsByRecipe(recipeld)
Lấy tất cả đánh giá của công thức, mới nhất trước
getAverageRating(recipeld)
Điểm trung bình 
getReviewCount(reciepeld)
Số lượng đánh giá
deleteReview(review)
Xóa đánh giá
Bảng posts 

--- Table ---
Cột | Kiểu | Mô tả
id | Integer | Mã bài viết
title | Text | Tiêu đề bài viết
content | Text | Nội dung
author | Text | Tên tác giả
created_at | Integer | Timestamp tạo
likes | Integer | Lượt thích
-------------
Cột
Kiểu
Mô tả
id
Integer
Mã bài viết
title
Text
Tiêu đề bài viết
content
Text
Nội dung
author
Text
Tên tác giả
created_at
Integer
Timestamp tạo
likes
Integer
Lượt thích
Bảng post_comments

--- Table ---
Cột | Kiểu | Mô tả
id | Integer | Mã bình luận
post_id | Text | Bài viết cha
author | Text | Tên người bình luận
content | Text | Nội dung bình luận
created_at | Integer | Timestamp
-------------
Cột
Kiểu
Mô tả
id
Integer
Mã bình luận
post_id
Text
Bài viết cha
author
Text
Tên người bình luận
content
Text
Nội dung bình luận
created_at
Integer
Timestamp
DAO – CommunityDAO

--- Table ---
Phương thức | Mô tả
insertPost(post) | Tạo bài viết mới, trả
getAllPosts() | Lấy tất cả bài, mới nhất trước
getPostById(postId) | Lấy chi tiết bài viết
incrementLikes(postId) | Tăng lượt thích (+1)
deletePost(post) | Xóa bài viết (cascade xóa comment)
insertComment(comment) | Thêm bình luận
getCommentsByPost(postId) | Lấy bình luận theo thứ tự thời gian
deleteComment(comment) | Xóa bình luận
-------------
Phương thức
Mô tả
insertPost(post)
Tạo bài viết mới, trả
getAllPosts()
Lấy tất cả bài, mới nhất trước
getPostById(postId)
Lấy chi tiết bài viết
incrementLikes(postId)
Tăng lượt thích (+1)
deletePost(post)
Xóa bài viết (cascade xóa comment)
insertComment(comment)
Thêm bình luận
getCommentsByPost(postId)
Lấy bình luận theo thứ tự thời gian
deleteComment(comment)
Xóa bình luận
Các luồng xử lý và truy vấn CSDL chính
Lấy toàn bộ danh sách công thức
Người phụ trách: Phạm Đức Quân
Khi người dùng mở màn hình danh sách, UI gọi AppRepository.getAllRecipes(), phương thức này chuyển tiếp yêu cầu tới RecipeDao.getAllRecipes() — một truy vấn được đánh dấu @Transaction. Room tự động thực hiện các JOIN cần thiết giữa bảng recipes, categories, recipe_ingredients, ingredients và recipe_steps, trả về danh sách kiểu RecipeWithDetails. Cuối cùng, hàm .toDomainModel() ánh xạ kết quả sang đối tượng Recipe mà UI sử dụng trực tiếp. Việc dùng @Transaction đảm bảo toàn bộ dữ liệu quan hệ được đọc nhất quán trong một lần, tránh tình trạng dữ liệu bị thay đổi giữa chừng khi có nhiều luồng cùng truy cập.
Lấy công thức theo danh mục
Người phụ trách: Phạm Đức Quân
Chức năng lọc theo danh mục thực hiện một INNER JOIN giữa bảng recipes và bảng categories theo khoá ngoại category_id, sau đó lọc theo tên danh mục truyền vào. Nhờ có Index được đặt trên cột category_id và title, truy vấn này chạy nhanh ngay cả khi bảng recipes chứa nhiều bản ghi. Kết quả cũng đi qua RecipeWithDetails và được map sang domain model giống luồng 1.5.1.
Tìm kiếm thông minh
Người phụ trách: Phạm Đức Quân
Hàm AppRepository.smartSearch() xây dựng một câu SQL hoàn toàn động tại runtime — không hardcode — dựa trên các tham số đầu vào gồm: danh sách từ khóa, danh sách nguyên liệu cần loại trừ (dị ứng), cờ ăn chay và tên danh mục. Câu truy vấn thực hiện LEFT JOIN sang cả bảng categories lẫn diet_types, đồng thời dùng EXISTS để kiểm tra xem công thức có chứa nguyên liệu khớp từ khóa hay không, và NOT EXISTS để loại bỏ các công thức có chứa nguyên liệu gây dị ứng. Từ khóa tìm kiếm áp dụng cho cả tên món lẫn tên nguyên liệu. Mệnh đề DISTINCT đảm bảo không có kết quả trùng khi nhiều nguyên liệu cùng khớp một lúc. Cơ chế RawQuery + SimpleSQLiteQuery của Room được dùng để truyền câu SQL động này xuống cơ sở dữ liệu một cách an toàn với tham số dạng “?” thay vì nối chuỗi trực tiếp.
Quản lý yêu thích
Người phụ trách: Lê Tiến Dương
Khi người dùng nhấn nút tim trên màn hình chi tiết công thức, hàm  toggleFavorite(recipeId) trong Repository được gọi. Đầu tiên, hệ thống chạy SELECT COUNT(*) để kiểm tra công thức đã có trong bảng favorites chưa. Nếu đã có, nó thực hiện DELETE để xóa; nếu chưa có, nó thực hiện INSERT OR IGNORE để thêm vào. Hàm trả về trạng thái mới (true = đang yêu thích, false = đã bỏ) để UI cập nhật icon ngay lập tức. Thiết kế có hai lớp bảo vệ chống trùng: UNIQUE INDEX trên cột recipe_id ở tầng database và chiến lược IGNORE ở tầng DAO.
Tạo danh sách mua sắm
Người phụ trách: Phạm Minh Tâm
Khi người dùng muốn thêm nguyên liệu của một công thức vào giỏ hàng, hệ thống trước tiên tạo một bản ghi mới trong bảng shopping_lists để đánh dấu thời điểm tạo phiên, lấy lại rowId vừa sinh ra làm khoá liên kết. Tiếp theo, danh sách RecipeIngredient được chuyển đổi thành danh sách ShoppingListItemEntity — trong đó tên nguyên liệu được lưu thẳng vào cột ingredient_name thay vì lưu khoá ngoại, giúp giao diện hiển thị ngay mà không cần JOIN thêm. Toàn bộ items được INSERT vào bảng shopping_list_items trong một lần batch duy nhất. Sau đó, nếu người dùng chọn đặt hàng online, các item này tiếp tục được chuyển đổi sang định dạng ShoppingApiItem và gửi lên dịch vụ giao hàng qua ShoppingApiService
Hẹn giờ theo từng bước nấu
Người phụ trách: Nguyễn Khắc Trí
Dữ liệu các bước nấu được tải cùng lúc với công thức qua quan hệ @Relation, nên khi CookingModeActivity mở ra, toàn bộ danh sách recipe.steps đã sẵn sàng trong bộ nhớ mà không cần truy vấn DB thêm lần nào. Mỗi bước hiển thị nội dung hướng dẫn từ trường instruction. Nếu trường videoUrl khác chuỗi rỗng, màn hình sẽ khởi chạy trình phát video nhúng để minh họa bước đó. Nếu trường timerSeconds lớn hơn 0, hệ thống tạo một CountDownTimer đếm ngược theo giây, hiển thị dạng MM:SS và phát thông báo khi hết giờ. Quy ước timerSeconds = 0 được dùng để đánh dấu các bước không cần hẹn giờ như bước chuẩn bị hay bước hoàn thiện món ăn.