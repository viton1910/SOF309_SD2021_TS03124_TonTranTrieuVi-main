# TEST PLAN - CƠN LỐC ĐƯỜNG BIÊN

## 1. Mục tiêu kiểm thử

- Kiểm tra các chức năng chính của website.
- Đảm bảo các thao tác tìm kiếm, lọc và xem sản phẩm hoạt động đúng.
- Kiểm tra chức năng giỏ hàng và tính tổng tiền.
- Kiểm tra đăng ký, đăng nhập và thanh toán mô phỏng.
- Phát hiện lỗi trong quá trình sử dụng website.

## 2. Phạm vi kiểm thử

### 2.1. Các chức năng nằm trong phạm vi

| STT | Chức năng         | Nội dung kiểm thử            |
| --- | ----------------- | ---------------------------- |
| 1   | Hiển thị sản phẩm | Kiểm tra danh sách sản phẩm  |
| 2   | Tìm kiếm          | Tìm sản phẩm theo tên        |
| 3   | Lọc sản phẩm      | Lọc theo danh mục            |
| 4   | Chi tiết sản phẩm | Kiểm tra thông tin sản phẩm  |
| 5   | Chọn size         | Kiểm tra lựa chọn kích thước |
| 6   | Giỏ hàng          | Thêm, sửa, xóa sản phẩm      |
| 7   | Đăng ký           | Kiểm tra thông tin đăng ký   |
| 8   | Đăng nhập         | Kiểm tra thông tin đăng nhập |
| 9   | Thanh toán        | Kiểm tra thông tin đặt hàng  |

### 2.2. Ngoài phạm vi kiểm thử

- Thanh toán qua ngân hàng thực tế.
- Gửi email xác nhận đơn hàng.
- Quản lý dữ liệu bằng cơ sở dữ liệu.
- Kiểm thử bảo mật phía máy chủ.

## 3. Phương pháp kiểm thử

- Manual Testing: Kiểm thử thủ công trên giao diện website.
- Functional Testing: Kiểm tra chức năng theo yêu cầu.
- Boundary Testing: Kiểm tra dữ liệu hợp lệ và không hợp lệ tại các giới hạn.
- Data Validation Testing: Kiểm tra dữ liệu nhập vào biểu mẫu.
- Regression Testing: Kiểm tra lại các chức năng sau khi sửa lỗi.

## 4. Môi trường kiểm thử

| Thành phần           | Môi trường            |
| -------------------- | --------------------- |
| Hệ điều hành         | Windows               |
| Trình duyệt          | Google Chrome         |
| Ngôn ngữ             | HTML, CSS, JavaScript |
| Công cụ lập trình    | Visual Studio Code    |
| Lưu trữ dữ liệu demo | localStorage          |

## 5. Điều kiện bắt đầu kiểm thử

- Source code website đã được tích hợp.
- Website có thể mở trên trình duyệt.
- Các file HTML, CSS và JavaScript được tải thành công.
- Dữ liệu sản phẩm mẫu đã được khởi tạo.

## 6. Điều kiện hoàn thành kiểm thử

- Các trường hợp kiểm thử đã được thực hiện.
- Kết quả thực tế được ghi nhận.
- Các lỗi phát hiện được ghi chú.
- Các chức năng quan trọng hoạt động đúng theo yêu cầu.

## 7. Rủi ro kiểm thử

- Hình ảnh sản phẩm từ nguồn bên ngoài có thể không tải được.
- Dữ liệu localStorage có thể bị xóa khi người dùng xóa dữ liệu trình duyệt.
- Kết quả kiểm thử có thể khác nhau giữa các trình duyệt.
- Website chưa có backend nên chưa kiểm thử được các chức năng phía máy chủ.
