
# SPECIFICATIONS - CƠN LỐC ĐƯỜNG BIÊN

## 1. Giới thiệu dự án

- Tên dự án: Cơn Lốc Đường Biên
- Loại hệ thống: Website bán giày bóng đá trực tuyến
- Mục đích: Giúp khách hàng xem, tìm kiếm, lựa chọn giày bóng đá và thực hiện các thao tác mua hàng mô phỏng.
- Đối tượng sử dụng: Khách hàng có nhu cầu tìm hiểu và mua giày bóng đá.

## 2. Các chức năng chính

### 2.1. Hiển thị sản phẩm
- Hiển thị danh sách giày bóng đá và phụ kiện.
- Mỗi sản phẩm có tên, hình ảnh, giá bán và thông tin cơ bản.
- Người dùng có thể xem các sản phẩm trên trang chủ.

### 2.2. Tìm kiếm sản phẩm
- Người dùng nhập tên sản phẩm vào ô tìm kiếm.
- Hệ thống hiển thị các sản phẩm phù hợp.
- Nếu không tìm thấy, hệ thống hiển thị danh sách rỗng hoặc thông báo phù hợp.

### 2.3. Lọc sản phẩm
- Lọc sản phẩm theo danh mục.
- Hiển thị sản phẩm tương ứng với danh mục được chọn.

### 2.4. Xem chi tiết sản phẩm
- Hiển thị hình ảnh, tên, giá và mô tả sản phẩm.
- Người dùng có thể chọn kích thước giày nếu sản phẩm hỗ trợ.

### 2.5. Quản lý giỏ hàng
- Thêm sản phẩm vào giỏ hàng.
- Cập nhật số lượng sản phẩm.
- Xóa sản phẩm khỏi giỏ hàng.
- Tính tổng tiền dựa trên số lượng và đơn giá.
- Dữ liệu giỏ hàng được lưu bằng localStorage.

### 2.6. Đăng ký tài khoản
- Người dùng nhập thông tin đăng ký.
- Hệ thống kiểm tra các thông tin bắt buộc.
- Thông tin tài khoản được lưu bằng localStorage trong phiên bản demo.

### 2.7. Đăng nhập
- Người dùng nhập email và mật khẩu.
- Hệ thống kiểm tra thông tin tài khoản đã lưu.
- Hiển thị thông báo phù hợp khi đăng nhập thành công hoặc thất bại.

### 2.8. Thanh toán mô phỏng
- Người dùng nhập thông tin đặt hàng.
- Hệ thống kiểm tra thông tin bắt buộc.
- Hiển thị kết quả đặt hàng mô phỏng.

## 3. Yêu cầu phi chức năng

- Giao diện dễ sử dụng.
- Hiển thị phù hợp trên trình duyệt máy tính.
- Các thao tác tìm kiếm, lọc và giỏ hàng hoạt động chính xác.
- Dữ liệu giỏ hàng và tài khoản demo được lưu bằng localStorage.
- Mã nguồn được tổ chức thành các file HTML, CSS và JavaScript.

## 4. Giới hạn hệ thống

- Đây là phiên bản frontend demo.
- Chưa tích hợp cơ sở dữ liệu.
- Chưa có hệ thống thanh toán trực tuyến thật.
- Thông tin tài khoản demo lưu trên trình duyệt, không phải hệ thống xác thực bảo mật thực tế.
