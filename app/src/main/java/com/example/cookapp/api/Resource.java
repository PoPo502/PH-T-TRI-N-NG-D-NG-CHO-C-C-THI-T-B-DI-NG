package com.example.cookapp.api;

/**
 * Lop boc trang thai du lieu tra ve cho UI.
 *
 * Repository dung Resource de Activity biet request dang o trang thai nao:
 * - LOADING: dang goi API hoac dang doc Room.
 * - SUCCESS: da co data hop le.
 * - ERROR: co loi, message chua noi dung loi.
 *
 * Cach boc nay giup Activity khong can tu doan response thanh cong/that bai.
 */
public class Resource<T> {

    /** Cac trang thai request ma UI can xu ly. */
    public enum Status { SUCCESS, ERROR, LOADING }

    // Trang thai hien tai cua response.
    public final Status status;

    // Du lieu tra ve neu thanh cong; co the null khi loading/error.
    public final T data;

    // Thong bao loi neu status = ERROR.
    public final String message;

    private Resource(Status status, T data, String message) {
        this.status = status;
        this.data = data;
        this.message = message;
    }

    /** Tao ket qua thanh cong kem data. */
    public static <T> Resource<T> success(T data) {
        return new Resource<>(Status.SUCCESS, data, null);
    }

    /** Tao ket qua loi kem message va optional data cu. */
    public static <T> Resource<T> error(String msg, T data) {
        return new Resource<>(Status.ERROR, data, msg);
    }

    /** Tao trang thai loading, thuong duoc gui truoc khi goi API. */
    public static <T> Resource<T> loading(T data) {
        return new Resource<>(Status.LOADING, data, null);
    }
}
