# TEST CASES - CƠN LỐC ĐƯỜNG BIÊN

## 1. Kiểm thử hiển thị sản phẩm

| ID   | Test Case                   | Dữ liệu đầu vào | Các bước thực hiện    | Kết quả mong đợi                  |
| ---- | --------------------------- | --------------- | --------------------- | --------------------------------- |
| TC01 | Mở trang chủ                | Không có        | Truy cập website      | Trang chủ hiển thị bình thường    |
| TC02 | Kiểm tra danh sách sản phẩm | Không có        | Mở danh sách sản phẩm | Sản phẩm hiển thị tên, ảnh và giá |

## 2. Kiểm thử tìm kiếm

| ID   | Test Case                  | Dữ liệu đầu vào | Các bước thực hiện         | Kết quả mong đợi                                |
| ---- | -------------------------- | --------------- | -------------------------- | ----------------------------------------------- |
| TC03 | Tìm sản phẩm tồn tại       | Nike            | Nhập Nike vào ô tìm kiếm   | Hiển thị sản phẩm phù hợp                       |
| TC04 | Tìm sản phẩm không tồn tại | ABCXYZ          | Nhập ABCXYZ vào ô tìm kiếm | Không hiển thị sản phẩm phù hợp                 |
| TC05 | Tìm kiếm khi để trống      | Rỗng            | Xóa nội dung tìm kiếm      | Hiển thị lại danh sách theo trạng thái mặc định |

## 3. Kiểm thử lọc sản phẩm

| ID   | Test Case                | Dữ liệu đầu vào | Các bước thực hiện | Kết quả mong đợi                        |
| ---- | ------------------------ | --------------- | ------------------ | --------------------------------------- |
| TC06 | Lọc giày sân cỏ nhân tạo | TF              | Chọn danh mục TF   | Chỉ hiển thị sản phẩm thuộc danh mục TF |
| TC07 | Lọc giày futsal          | IC              | Chọn danh mục IC   | Chỉ hiển thị sản phẩm thuộc danh mục IC |

## 4. Kiểm thử chi tiết sản phẩm

| ID   | Test Case             | Dữ liệu đầu vào     | Các bước thực hiện | Kết quả mong đợi                |
| ---- | --------------------- | ------------------- | ------------------ | ------------------------------- |
| TC08 | Xem chi tiết sản phẩm | Một sản phẩm bất kỳ | Nhấn vào sản phẩm  | Hiển thị thông tin chi tiết     |
| TC09 | Chọn kích thước       | Size hợp lệ         | Chọn một size      | Size được chọn và hiển thị đúng |

## 5. Kiểm thử giỏ hàng

| ID   | Test Case             | Dữ liệu đầu vào           | Các bước thực hiện     | Kết quả mong đợi                         |
| ---- | --------------------- | ------------------------- | ---------------------- | ---------------------------------------- |
| TC10 | Thêm sản phẩm vào giỏ | Một sản phẩm, size hợp lệ | Nhấn thêm vào giỏ      | Sản phẩm xuất hiện trong giỏ             |
| TC11 | Tăng số lượng         | Số lượng +1               | Nhấn nút tăng số lượng | Số lượng và tổng tiền cập nhật           |
| TC12 | Giảm số lượng         | Số lượng -1               | Nhấn nút giảm số lượng | Số lượng và tổng tiền cập nhật phù hợp   |
| TC13 | Xóa sản phẩm          | Sản phẩm trong giỏ        | Nhấn nút xóa           | Sản phẩm bị xóa khỏi giỏ                 |
| TC14 | Kiểm tra tổng tiền    | Nhiều sản phẩm            | Thêm sản phẩm vào giỏ  | Tổng tiền bằng tổng giá trị các sản phẩm |

## 6. Kiểm thử đăng ký

| ID   | Test Case                   | Dữ liệu đầu vào          | Các bước thực hiện        | Kết quả mong đợi                             |
| ---- | --------------------------- | ------------------------ | ------------------------- | -------------------------------------------- |
| TC15 | Đăng ký hợp lệ              | Thông tin hợp lệ         | Nhập thông tin và đăng ký | Hiển thị kết quả đăng ký thành công          |
| TC16 | Đăng ký thiếu thông tin     | Bỏ trống trường bắt buộc | Nhấn đăng ký              | Hiển thị thông báo yêu cầu nhập thông tin    |
| TC17 | Đăng ký email sai định dạng | Email không hợp lệ       | Nhập email sai và đăng ký | Hiển thị thông báo lỗi nếu có kiểm tra email |

## 7. Kiểm thử đăng nhập

| ID   | Test Case                 | Dữ liệu đầu vào              | Các bước thực hiện          | Kết quả mong đợi                      |
| ---- | ------------------------- | ---------------------------- | --------------------------- | ------------------------------------- |
| TC18 | Đăng nhập đúng thông tin  | Email và mật khẩu đã đăng ký | Nhập thông tin và đăng nhập | Đăng nhập thành công                  |
| TC19 | Đăng nhập sai mật khẩu    | Email đúng, mật khẩu sai     | Nhập thông tin và đăng nhập | Hiển thị thông báo đăng nhập thất bại |
| TC20 | Đăng nhập thiếu thông tin | Bỏ trống email hoặc mật khẩu | Nhấn đăng nhập              | Hiển thị thông báo phù hợp            |

## 8. Kiểm thử thanh toán mô phỏng

| ID   | Test Case                     | Dữ liệu đầu vào             | Các bước thực hiện         | Kết quả mong đợi                          |
| ---- | ----------------------------- | --------------------------- | -------------------------- | ----------------------------------------- |
| TC21 | Đặt hàng với thông tin hợp lệ | Thông tin người nhận hợp lệ | Nhập thông tin và xác nhận | Hiển thị kết quả đặt hàng mô phỏng        |
| TC22 | Đặt hàng thiếu thông tin      | Bỏ trống trường bắt buộc    | Nhấn xác nhận              | Hiển thị thông báo yêu cầu nhập thông tin |
