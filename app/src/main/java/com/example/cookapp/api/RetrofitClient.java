package com.example.cookapp.api;

import android.content.Context;

import com.example.cookapp.SessionManager;

import okhttp3.OkHttpClient;
import okhttp3.Request;
import okhttp3.logging.HttpLoggingInterceptor;
import retrofit2.Retrofit;
import retrofit2.converter.gson.GsonConverterFactory;

/**
 * Cau hinh Retrofit dung chung cho toan bo ung dung.
 *
 * RecipeRepository goi getClient(context).create(ApiService.class) de tao ApiService.
 * BASE_URL duoc lay tu NetworkConfig de app co the chay tren Android Emulator
 * hoac may that trong cung mang LAN.
 *
 * OkHttp interceptor doc token moi nhat tu SessionManager va gan vao header
 * Authorization cho nhung request can dang nhap.
 */
public class RetrofitClient {

    // NetworkConfig tu chon dia chi backend phu hop voi emulator hoac may that.
    private static final String BASE_URL = com.example.cookapp.utils.NetworkConfig.getBaseUrl() + "/";

    private static Retrofit retrofit = null;
    private static Context appContext = null;

    /**
     * Tao hoac tra ve Retrofit singleton.
     *
     * ApplicationContext duoc luu lai de tranh memory leak va de interceptor
     * co the doc token moi nhat moi khi gui request.
     */
    public static Retrofit getClient(Context context) {
        if (appContext == null) {
            appContext = context.getApplicationContext();
        }

        if (retrofit == null) {
            HttpLoggingInterceptor logging = new HttpLoggingInterceptor();
            logging.setLevel(HttpLoggingInterceptor.Level.HEADERS);

            OkHttpClient client = new OkHttpClient.Builder()
                    .addInterceptor(logging)
                    .addInterceptor(chain -> {
                        Request original = chain.request();

                        // Doc token moi nhat tu SharedPreferences cho moi request.
                        String token = new SessionManager(appContext).getAuthToken();

                        if (token != null && !token.isEmpty()) {
                            Request requestWithAuth = original.newBuilder()
                                    .header("Authorization", "Bearer " + token)
                                    .build();
                            return chain.proceed(requestWithAuth);
                        }

                        return chain.proceed(original);
                    })
                    .build();

            retrofit = new Retrofit.Builder()
                    .baseUrl(BASE_URL)
                    .addConverterFactory(GsonConverterFactory.create())
                    .client(client)
                    .build();
        }
        return retrofit;
    }

    /**
     * Reset Retrofit singleton, thuong dung sau khi logout.
     * Request tiep theo se tao lai client va doc token moi tu SessionManager.
     */
    public static void reset() {
        retrofit = null;
    }
}
