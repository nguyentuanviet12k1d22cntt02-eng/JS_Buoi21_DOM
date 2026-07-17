// =======================================================
// BUỔI 21: THỰC HÀNH XỬ LÝ SỰ KIỆN & XÁC THỰC FORM
// =======================================================

console.log("=== Khởi chạy chương trình Buổi 21 ===");

// 1. Chọn Form và các ô nhập liệu cùng thông báo lỗi tương ứng
const registerForm = document.querySelector("#register-form");
const usernameInput = document.querySelector("#username");
const passwordInput = document.querySelector("#password");

const usernameError = document.querySelector("#username-error");
const passwordError = document.querySelector("#password-error");

// 2. Lắng nghe sự kiện submit của Form
registerForm.addEventListener("submit", function(e) {
  // a. Ngăn chặn hành vi mặc định (tự động load lại trang khi bấm submit)
  e.preventDefault();
  
  console.log("Đã nhấn nút Đăng ký, bắt đầu xác thực dữ liệu...");

  // Biến cờ hiệu kiểm tra trạng thái lỗi (Mặc định ban đầu là không có lỗi)
  let hasError = false;

  // b. Xác thực ô Tên đăng nhập
  let usernameValue = usernameInput.value.trim();
  if (usernameValue === "") {
    // Hiển thị thông báo lỗi
    usernameError.innerText = "Tên đăng nhập không được để trống.";
    // Thêm class viền đỏ
    usernameInput.classList.add("input-error");
    hasError = true;
  } else {
    // Xóa lỗi nếu nhập đúng
    usernameError.innerText = "";
    usernameInput.classList.remove("input-error");
  }

  // c. Xác thực ô Mật khẩu
  let passwordValue = passwordInput.value; // Mật khẩu giữ nguyên không trim khoảng trắng để bảo mật
  if (passwordValue.length < 6) {
    passwordError.innerText = "Mật khẩu phải chứa ít nhất 6 ký tự.";
    passwordInput.classList.add("input-error");
    hasError = true;
  } else {
    passwordError.innerText = "";
    passwordInput.classList.remove("input-error");
  }

  // d. Kết luận kết quả xác thực
  if (!hasError) {
    console.log("Dữ liệu hợp lệ! Gửi thông tin thành công.");
    alert(`Chúc mừng! Đăng ký tài khoản thành công.\nTên đăng nhập: ${usernameValue}`);
    
    // Reset lại form (làm trống các ô nhập liệu)
    registerForm.reset();
  } else {
    console.log("Xác thực thất bại! Vui lòng sửa lại các ô bị lỗi màu đỏ.");
  }
});

// 3. Thêm tính năng trải nghiệm người dùng (UX): Tự động xóa lỗi khi người dùng gõ phím
usernameInput.addEventListener("input", function() {
  if (usernameInput.value.trim() !== "") {
    usernameError.innerText = "";
    usernameInput.classList.remove("input-error");
  }
});

passwordInput.addEventListener("input", function() {
  if (passwordInput.value.length >= 6) {
    passwordError.innerText = "";
    passwordInput.classList.remove("input-error");
  }
});

console.log("=== Kết thúc chương trình Buổi 21 ===");
