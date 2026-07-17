# 📖 GIÁO ÁN CHI TIẾT: BUỔI 21 - XỬ LÝ SỰ KIỆN (EVENT HANDLING) & TƯƠNG TÁC FORM

## 🎯 Mục tiêu buổi học
Sau khi kết thúc buổi học này, học viên có thể:
1. Hiểu bản chất của sự kiện (`Event`) và cơ chế lắng nghe sự kiện trên trình duyệt.
2. Sử dụng thành thạo cú pháp `addEventListener()` để xử lý các hành động người dùng.
3. Làm chủ các sự kiện giao tiếp chính (`click`, `submit`, `input`, `change`, `keydown`).
4. Khai thác đối tượng sự kiện `Event Object` (`e`) để lấy thông tin chi tiết.
5. Sử dụng thành thạo `e.preventDefault()` để kiểm soát hành vi mặc định và thực hiện xác thực (validation) biểu mẫu.

---

## 📑 PHẦN 1: LÝ THUYẾT CHI TIẾT

### 1. Khái niệm Sự kiện (Events)
Sự kiện là những phản hồi hoặc hành động xảy ra trên trình duyệt do người dùng thực hiện (như click chuột, cuộn chuột, gõ phím) hoặc do hệ thống tự sinh ra (như load xong trang web).

---

### 2. Đăng ký bộ lắng nghe sự kiện (Event Listeners)
Cú pháp hiện đại và tiêu chuẩn để bắt một sự kiện trên một phần tử:
```javascript
element.addEventListener("ten_su_kien", function(event) {
  // Khối lệnh thực thi khi sự kiện xảy ra
});
```
* **Tham số 1:** Tên sự kiện (Ví dụ: `"click"`, `"submit"`, `"keyup"` - Lưu ý không viết chữ `on` phía trước).
* **Tham số 2:** Một hàm gọi lại (Callback Function) sẽ được tự động kích hoạt khi sự kiện diễn ra.

---

### 3. Đối tượng sự kiện Event Object (`e`)
Khi một sự kiện xảy ra, trình duyệt sẽ tự động truyền một đối tượng chứa toàn bộ thông tin chi tiết về sự kiện đó vào hàm callback. Lập trình viên thường đặt tên đối số này là `e` hoặc `event`.
* **Thông tin hữu ích trong `e`:**
  * `e.target`: Trả về chính xác phần tử HTML nào đã kích hoạt sự kiện đó.
  * `e.key`: Trả về tên phím vừa nhấn (trong sự kiện keydown/keyup).
  * `e.clientX`, `e.clientY`: Tọa độ chuột trên màn hình.

---

### 4. Ngăn chặn hành vi mặc định: `e.preventDefault()`
Một số phần tử HTML có các hành vi mặc định của trình duyệt:
* Thẻ `<a href="...">`: Tự động chuyển hướng sang trang mới khi click.
* Thẻ `<form>`: Tự động gửi dữ liệu và tải lại trang (reload) khi nhấn nút submit.
* **`e.preventDefault()`** là phương thức dùng để **ngăn chặn toàn bộ các hành vi mặc định** này. Nhờ đó, chúng ta có thể dùng JS kiểm tra tính hợp lệ của dữ liệu form trước khi cho phép gửi đi hoặc gửi dữ liệu bất đồng bộ mà không bị load lại trang.

---

## 🛠️ PHẦN 2: HƯỚNG DẪN THỰC HÀNH TRÊN LỚP

### Yêu cầu bài mẫu:
Xây dựng một Form Đăng Ký Tài Khoản gồm: Ô nhập Tên đăng nhập, Mật khẩu và Nút đăng ký.
Viết JavaScript để thực hiện:
1. Lắng nghe sự kiện `submit` của Form.
2. Ngăn chặn hành vi load lại trang mặc định.
3. Kiểm tra nếu độ dài mật khẩu ngắn hơn 6 ký tự thì hiển thị cảnh báo lỗi bằng chữ màu đỏ, ngược lại thông báo đăng ký thành công.

---

## 📝 BÀI TẬP THỰC HÀNH VỀ NHÀ

### Đề tài: "Xác thực Form Đăng ký Lớp học nâng cao"
Hãy lấy lại form đăng ký thông tin học viên (Họ tên, Email, Số điện thoại) và viết JavaScript để xác thực nâng cao:

**Yêu cầu kỹ thuật:**
1. Lắng nghe sự kiện `submit` của Form.
2. Kiểm tra tính hợp lệ của từng trường nhập vào:
   * **Họ tên:** Không được để trống.
   * **Email:** Phải chứa ký tự `@` (Gợi ý dùng phương thức chuỗi `includes("@")` để kiểm tra đơn giản).
   * **Số điện thoại:** Phải có độ dài chính xác là 10 ký tự số và bắt đầu bằng số `0`.
3. **Cơ chế báo lỗi trực quan:**
   * Không dùng hàm `alert()` để báo lỗi. Hãy tạo sẵn một thẻ `<p class="error-msg"></p>` trống dưới mỗi ô nhập liệu.
   * Nếu ô nào lỗi, điền nội dung lỗi vào thẻ tương ứng và thêm viền đỏ (`border: 1px solid red`) cho ô input đó.
   * Nếu sửa đúng, xóa viền đỏ và xóa nội dung thông báo lỗi.
4. Nếu tất cả các trường đều hợp lệ: Hiển thị hộp thoại chúc mừng đăng ký thành công và làm trống toàn bộ dữ liệu trong form.
