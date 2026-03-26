package com.example.cookapp;

import java.util.Arrays;
import java.util.List;

public class StoreRepository {

    public List<Store> getLocalStores() {
        return Arrays.asList(
            new Store("1", "Siêu thị Go! Hà Nội", "Siêu thị", "0.4 km", "Số 5 Lê Duẩn, Hai Bà Trưng, Hà Nội", true, 4.5),
            new Store("2", "Co.opmart Lý Thường Kiệt", "Siêu thị", "0.8 km", "62 Lý Thường Kiệt, Hoàn Kiếm, Hà Nội", true, 4.3),
            new Store("3", "Chợ Hôm - Đức Viên", "Chợ truyền thống", "1.1 km", "Phố Huế, Hai Bà Trưng, Hà Nội", true, 4.1),
            new Store("4", "WinMart+ Trần Hưng Đạo", "Cửa hàng tiện lợi", "1.4 km", "83 Trần Hưng Đạo, Hoàn Kiếm, Hà Nội", false, 3.9),
            new Store("5", "Bách Hóa Xanh Bạch Mai", "Cửa hàng tiện lợi", "1.7 km", "128 Bạch Mai, Hai Bà Trưng, Hà Nội", true, 4.2)
        );
    }
}
