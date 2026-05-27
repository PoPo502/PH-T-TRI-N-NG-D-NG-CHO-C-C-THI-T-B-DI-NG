package com.example.cookapp.utils;

import android.os.Build;

/**
 * Cau hinh dia chi backend cho Retrofit.
 *
 * Chuc nang tim kiem/loc phu thuoc BASE_URL nay de goi API /api/recipes.
 * Android Emulator khong truy cap localhost cua may tinh bang 127.0.0.1,
 * nen can dung 10.0.2.2. Khi test tren may that, app can IP LAN cua may tinh
 * dang chay backend Node.js.
 */
public class NetworkConfig {

    // Dia chi backend khi app chay tren Android Emulator.
    private static final String EMULATOR_IP = "http://10.0.2.2:3000";

    // Dia chi backend khi app chay tren may that cung mang Wi-Fi voi may tinh.
    // Doi IP nay neu may tinh doi mang hoac doi dia chi LAN.
    public static final String LAN_IP = "http://10.1.0.40:3000";

    /**
     * Chon endpoint backend phu hop voi moi truong chay.
     * RetrofitClient goi ham nay de tao BASE_URL.
     */
    public static String getBaseUrl() {
        if (isEmulator()) {
            return EMULATOR_IP;
        } else {
            return LAN_IP;
        }
    }

    /**
     * Phat hien app dang chay tren emulator dua tren thong tin Build.
     * Kiem tra nhieu field de tang do chinh xac cho Android Studio emulator va Genymotion.
     */
    private static boolean isEmulator() {
        String fingerprint = Build.FINGERPRINT == null ? "" : Build.FINGERPRINT.toLowerCase();
        String model = Build.MODEL == null ? "" : Build.MODEL.toLowerCase();
        String manufacturer = Build.MANUFACTURER == null ? "" : Build.MANUFACTURER.toLowerCase();
        String brand = Build.BRAND == null ? "" : Build.BRAND.toLowerCase();
        String device = Build.DEVICE == null ? "" : Build.DEVICE.toLowerCase();
        String product = Build.PRODUCT == null ? "" : Build.PRODUCT.toLowerCase();

        return fingerprint.startsWith("generic")
                || fingerprint.startsWith("unknown")
                || fingerprint.contains("emulator")
                || fingerprint.contains("sdk_gphone")
                || model.contains("google_sdk")
                || model.contains("emulator")
                || model.contains("android sdk built for")
                || model.contains("sdk_gphone")
                || manufacturer.contains("genymotion")
                || (brand.startsWith("generic") && device.startsWith("generic"))
                || product.contains("google_sdk")
                || product.contains("sdk")
                || product.contains("emulator");
    }
}
