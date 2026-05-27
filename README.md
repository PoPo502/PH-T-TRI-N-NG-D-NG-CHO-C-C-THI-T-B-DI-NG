# CookApp

CookApp là ứng dụng Android hỗ trợ tra cứu công thức nấu ăn, quản lý yêu thích, cộng đồng bài viết, mua sắm nguyên liệu, đơn hàng và thanh toán. Dự án gồm ứng dụng Android viết bằng Java và backend Node.js Express dùng SQLite/Sequelize.

Ghi chú: phần mô tả dưới đây đặt chức năng trong ngoặc ngay bên cạnh tên file/folder để dễ đối chiếu khi đọc code. Tên thật của file/folder không bị đổi để tránh hỏng import, đường dẫn resource và cấu hình build.

## Cấu trúc file/folder chính

```text
Cookapp/ (thư mục gốc của dự án Android và backend)
|-- app/ (mã nguồn ứng dụng Android)
|   |-- build.gradle (cấu hình build riêng cho module Android app)
|   |-- proguard-rules.pro (quy tắc rút gọn/bảo vệ code khi build release)
|   |-- src/ (mã nguồn và tài nguyên chính của ứng dụng)
|       |-- main/ (source set chính của Android)
|           |-- AndroidManifest.xml (khai báo Activity, quyền truy cập mạng và cấu hình ứng dụng)
|           |-- java/com/example/cookapp/ (package Java chính của ứng dụng)
|           |   |-- RecipeListActivity.java (màn hình danh sách công thức, tìm kiếm, lọc và phân trang)
|           |   |-- RecipeAdapter.java (adapter gắn dữ liệu công thức lên RecyclerView)
|           |   |-- Recipe.java (model Android ánh xạ dữ liệu công thức từ backend/Room)
|           |   |-- RecipeDetailActivity.java (màn hình chi tiết công thức)
|           |   |-- MainActivity.java (màn hình chính và điều hướng tổng quan)
|           |   |-- LoginActivity.java (màn hình đăng nhập)
|           |   |-- RegisterActivity.java (màn hình đăng ký)
|           |   |-- SessionManager.java (lưu và đọc trạng thái đăng nhập/token)
|           |   |-- SmartFridgeActivity.java (gợi ý công thức theo nguyên liệu người dùng có)
|           |   |-- FavoritesActivity.java (màn hình danh sách công thức yêu thích)
|           |   |-- CommunityActivity.java (màn hình cộng đồng bài viết)
|           |   |-- ShopActivity.java (màn hình cửa hàng/nguyên liệu)
|           |   |-- CartActivity.java (màn hình giỏ hàng)
|           |   |-- CheckoutActivity.java (màn hình đặt hàng/thanh toán)
|           |   |-- ProfileActivity.java (màn hình hồ sơ người dùng)
|           |   |-- SettingsActivity.java (màn hình cài đặt)
|           |   |-- api/ (khai báo Retrofit, DTO và lớp phản hồi API)
|           |   |   |-- ApiService.java (interface Retrofit chứa các endpoint backend, gồm GET api/recipes)
|           |   |   |-- RetrofitClient.java (khởi tạo Retrofit, base URL, Gson và interceptor token)
|           |   |   |-- Resource.java (wrapper trạng thái dữ liệu thành công/lỗi/loading)
|           |   |   |-- SmartFridgeRequest.java (request body cho chức năng gợi ý theo nguyên liệu)
|           |   |   |-- dto/ (các lớp DTO dùng để gửi/nhận dữ liệu API)
|           |   |-- repository/ (lớp trung gian giữa UI, API và Room)
|           |   |   |-- RecipeRepository.java (gọi API công thức, tìm kiếm/lọc và fallback Room)
|           |   |   |-- AuthRepository.java (xử lý API đăng nhập/đăng ký)
|           |   |   |-- CommunityRepository.java (xử lý dữ liệu bài viết cộng đồng)
|           |   |   |-- NotificationRepository.java (xử lý dữ liệu thông báo)
|           |   |   |-- ShoppingRepository.java (xử lý giỏ hàng, cửa hàng và danh sách mua sắm)
|           |   |   |-- UserRepository.java (xử lý dữ liệu hồ sơ người dùng)
|           |   |-- data/local/ (Room Database local)
|           |   |   |-- AppDatabase.java (khai báo database Room và các DAO)
|           |   |   |-- DatabaseInitializer.java (seed dữ liệu local ban đầu)
|           |   |   |-- dao/ (các DAO chứa truy vấn Room)
|           |   |   |-- entity/ (các entity ánh xạ bảng SQLite local)
|           |   |-- utils/ (các lớp tiện ích dùng chung)
|           |   |   |-- DietTagConstants.java (hằng số ID cho chế độ ăn và điều kiện dị ứng)
|           |   |   |-- NetworkConfig.java (cấu hình địa chỉ backend cho emulator/máy thật)
|           |   |   |-- ShippingHelper.java (hỗ trợ tính toán/thông tin giao hàng)
|           |   |   |-- image/ (tiện ích xử lý ảnh, Glide và ảnh mẫu)
|           |   |-- admin/ (các màn hình và adapter cho phần quản trị)
|           |-- res/ (tài nguyên giao diện Android)
|               |-- layout/ (XML layout cho Activity, dialog, item RecyclerView)
|               |-- drawable/ (icon, background, shape XML và ảnh drawable)
|               |-- drawable-nodpi/ (ảnh món ăn/nguyên liệu giữ nguyên kích thước)
|               |-- values/ (màu sắc, chuỗi và theme)
|               |-- menu/ (menu bottom navigation và admin navigation)
|               |-- xml/ (network security, backup và data extraction rules)
|               |-- mipmap-*/ (icon launcher theo từng mật độ màn hình)
|-- CookAppBackend/ (backend Node.js Express)
|   |-- server.js (khởi tạo Express server, middleware và mount các route API)
|   |-- package.json (khai báo script chạy backend và dependency Node.js)
|   |-- package-lock.json (khóa phiên bản dependency backend)
|   |-- database.sqlite (database SQLite chính của backend)
|   |-- seed.js (tạo/đổ dữ liệu mẫu cho backend)
|   |-- config/ (cấu hình kết nối database)
|   |   |-- database.js (khởi tạo Sequelize với SQLite)
|   |-- models/ (model Sequelize ánh xạ bảng backend)
|   |   |-- Recipe.js (bảng công thức)
|   |   |-- Category.js (bảng danh mục món ăn)
|   |   |-- DietType.js (bảng chế độ ăn/kiêng/dị ứng)
|   |   |-- RecipeCategory.js (bảng trung gian công thức - danh mục)
|   |   |-- RecipeDietType.js (bảng trung gian công thức - diet tag)
|   |   |-- RecipeIngredient.js (bảng trung gian công thức - nguyên liệu)
|   |   |-- Ingredient.js (bảng nguyên liệu)
|   |   |-- RecipeStep.js (bảng các bước nấu)
|   |   |-- NutritionFact.js (bảng thông tin dinh dưỡng)
|   |   |-- User.js (bảng người dùng)
|   |   |-- Post.js, PostComment.js, PostLike.js, SavedPost.js (nhóm model cộng đồng)
|   |   |-- Order.js, ShoppingList.js, ShoppingListItem.js, StoreProduct.js (nhóm model mua sắm/đơn hàng)
|   |   |-- Review.js, Favorite.js, Notification.js (nhóm model đánh giá, yêu thích và thông báo)
|   |   |-- index.js (khai báo quan hệ giữa các model Sequelize)
|   |-- routes/ (các route API backend)
|   |   |-- recipes.js (API công thức, tìm kiếm, lọc, chi tiết, nguyên liệu, dinh dưỡng)
|   |   |-- auth.js (API xác thực người dùng)
|   |   |-- user.js (API hồ sơ người dùng)
|   |   |-- community.js (API bài viết cộng đồng)
|   |   |-- stores.js (API cửa hàng và sản phẩm)
|   |   |-- payment.js, vnpay.js (API thanh toán)
|   |   |-- chat.js (API chat/AI)
|   |   |-- admin.js (API quản trị)
|   |-- middleware/ (middleware xác thực, phân quyền và rewrite URL)
|   |-- public/ (ảnh, video và tài nguyên tĩnh trả về cho client)
|   |-- scripts/ (script hỗ trợ quản trị, ví dụ tạo admin)
|   |-- backup_*.json (file sao lưu dữ liệu theo thời điểm)
|   |-- fix_*.js, update_*.js, *.sql (script sửa dữ liệu/đường dẫn khi phát triển)
|-- gradle/ (cấu hình Gradle wrapper và version catalog)
|   |-- wrapper/ (file chạy Gradle wrapper)
|   |-- libs.versions.toml (khai báo version thư viện Android)
|   |-- gradle-daemon-jvm.properties (cấu hình JVM cho Gradle daemon)
|-- build.gradle (cấu hình Gradle cấp project)
|-- settings.gradle (khai báo tên project và module app)
|-- gradle.properties (cấu hình Gradle/Android build)
|-- gradlew (script chạy Gradle trên Linux/macOS)
|-- gradlew.bat (script chạy Gradle trên Windows)
|-- .gitignore (danh sách file/folder không đưa vào Git)
```

## Chức năng tìm kiếm và lọc công thức

Phần chức năng cá nhân tập trung vào màn hình danh sách công thức, cho phép người dùng nhập từ khóa, chọn danh mục, chọn độ khó, chọn chế độ ăn và chọn điều kiện kiêng/dị ứng. Android gọi backend qua Retrofit, backend dùng Sequelize để truy vấn SQLite và trả danh sách công thức dạng JSON.

### File Android liên quan

- `RecipeListActivity.java` (quản lý màn hình danh sách, trạng thái tìm kiếm/lọc, debounce 400ms và phân trang).
- `RecipeAdapter.java` (hiển thị từng công thức lên `RecyclerView`: ảnh, tên món, danh mục, độ khó, calo, thời gian nấu).
- `Recipe.java` (model nhận dữ liệu công thức từ backend, có helper kiểm tra diet tag như ăn chay, keto, gluten-free).
- `RecipeRepository.java` (nhận tham số từ Activity, gọi API tìm kiếm/lọc và fallback sang Room khi server lỗi).
- `ApiService.java` (khai báo endpoint Retrofit `GET api/recipes` với các query parameter).
- `RetrofitClient.java` (cấu hình Retrofit, base URL, converter JSON và token header).
- `DietTagConstants.java` (định nghĩa ID cố định cho `diet_or` và `diet_and`).
- `NetworkConfig.java` (xác định địa chỉ backend khi chạy emulator hoặc máy thật).
- `layout_dialog_filter.xml` (giao diện dialog checkbox chế độ ăn và điều kiện dị ứng).
- `activity_recipe_list.xml` (giao diện danh sách công thức, ô tìm kiếm, nút lọc, chọn độ khó).
- `item_recipe.xml` (giao diện từng item công thức trong danh sách).

### File backend liên quan

- `CookAppBackend/routes/recipes.js` (route chính `GET /api/recipes`, xử lý search/category/difficulty/diet/page/limit).
- `CookAppBackend/models/Recipe.js` (model công thức chính để truy vấn dữ liệu).
- `CookAppBackend/models/Category.js` (model danh mục để lọc theo category).
- `CookAppBackend/models/DietType.js` (model tag chế độ ăn/kiêng/dị ứng).
- `CookAppBackend/models/RecipeDietType.js` (bảng trung gian dùng để lọc `diet_or` và `diet_and`).
- `CookAppBackend/models/RecipeCategory.js` (bảng trung gian dùng để lọc công thức theo danh mục).
- `CookAppBackend/models/index.js` (khai báo quan hệ giữa Recipe, Category, DietType, Ingredient, Step và Nutrition).

### Luồng xử lý

1. Người dùng nhập từ khóa vào ô tìm kiếm trong `RecipeListActivity.java`.
2. `setupSearch()` gọi `triggerSearchDelayed()` để debounce 400ms, tránh gửi request sau từng ký tự.
3. `callSearchApi()` gom các điều kiện hiện tại: `search`, `categoryId`, `difficulty`, `dietOr`, `dietAnd`, `page`, `limit`.
4. `RecipeRepository.searchRecipesFromServer()` gọi `ApiService.getRecipesByQuery()`.
5. Retrofit gửi request tới backend `GET /api/recipes`.
6. Backend trong `routes/recipes.js` tạo điều kiện Sequelize:
   - `search` lọc theo `Recipe.title` bằng `LIKE`.
   - `difficulty` lọc theo độ khó nếu không phải "Tất cả".
   - `category` lọc qua quan hệ nhiều-nhiều `Recipe <-> Category`.
   - `diet_or` lấy công thức có ít nhất một diet tag được chọn.
   - `diet_and` lấy công thức có đầy đủ các tag kiêng/dị ứng được chọn.
   - `page` và `limit` tạo `offset` để phân trang.
7. Backend trả JSON danh sách công thức.
8. Android cập nhật `displayList` và `RecipeAdapter` hiển thị lên `RecyclerView`.
9. Nếu backend lỗi hoặc mất mạng, Repository dùng Room local làm phương án dự phòng.

### Endpoint chính

```http
GET /api/recipes?search=salad&category=1&difficulty=Dễ&diet_or=1,2&diet_and=5&page=1&limit=20
```

Ý nghĩa tham số:

- `search` (từ khóa tìm theo tên công thức).
- `category` (ID danh mục món ăn).
- `difficulty` (độ khó: Dễ, Trung bình, Khó; bỏ qua nếu là Tất cả).
- `diet_or` (danh sách ID chế độ ăn, chỉ cần khớp một tag).
- `diet_and` (danh sách ID kiêng/dị ứng, phải khớp đầy đủ các tag).
- `page` (trang hiện tại, bắt đầu từ 1).
- `limit` (số công thức mỗi trang).

### Ghi chú phạm vi

Tìm kiếm online qua `GET /api/recipes` hiện tập trung theo tên công thức (`title`). Tìm kiếm theo nguyên liệu có logic riêng ở endpoint smart-fridge và Room fallback local, nên phần tìm kiếm theo nguyên liệu nên được trình bày là phần mở rộng hoặc hướng cải tiến nếu cần thống nhất hoàn toàn giữa online và offline.

## Cách chạy dự án

### Chạy backend

```bash
cd CookAppBackend
npm install
npm start
```

Backend mặc định chạy ở `http://localhost:3000`.

### Chạy Android

Mở project bằng Android Studio, kiểm tra `NetworkConfig.java`:

- Emulator Android dùng `http://10.0.2.2:3000`.
- Máy thật dùng IP LAN của máy đang chạy backend, ví dụ `http://192.168.1.10:3000`.

Sau đó build và chạy module `app`.
