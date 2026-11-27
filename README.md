# Hugo.io.vn

Website tĩnh dành cho GitHub Pages. Không cần cài Node.js, không cần build, không cần cơ sở dữ liệu.

## Triển khai

1. Giải nén ZIP. Đưa toàn bộ nội dung ở thư mục gốc (bao gồm `assets/`, `.nojekyll`, `CNAME`) vào repository hiện tại.
2. **Xóa `tonghoptin.html` khỏi repository cũ** nếu dùng cách tải đè qua giao diện GitHub. File không còn trong bản này, nhưng upload không tự xóa file cũ.
3. Commit và push lên nhánh triển khai. Trong Settings → Pages, chọn nhánh đang sử dụng (thường là `main`), thư mục `/(root)`. Giữ custom domain `hugo.io.vn`, bật Enforce HTTPS khi khả dụng.
4. Đường dẫn `https://tet.hugo.io.vn` là liên kết đến tiện ích cũng được triển khai trên GitHub Pages; bản này không thay đổi DNS hoặc mã nguồn tên miền phụ.

## Phiên bản 2.0.1 — 27/11/2026

- Cập nhật Chính sách bảo mật v1.3 với email `privacy@hugo.io.vn`.
- Điều chỉnh mô tả tiện ích Đếm ngược Tết Nguyên đán ở trang chủ, Giới thiệu và Chính sách bảo mật.
- Giữ nguyên 11 trò chơi, Lịch Vạn Niên và Đi Chùa Online.

## Nội dung

- Trang chủ Hugo Play, 11 mini-game (3 trò cũ, 8 trò mới), tìm kiếm/lọc thể loại, liên kết Đi Chùa Online và bộ đếm ngược Tết (UTC+7, bảng ngày gốc đến 2100).
- Lịch Vạn Niên: giữ thuật toán và chức năng lịch từ mã nguồn gốc.
- Chính sách bảo mật: `/privacy-policy/` (giữ chuyển hướng từ `/privacy.html`), áp dụng chung cho `hugo.io.vn` và `tet.hugo.io.vn`, phân biệt mô tả riêng của trang chính.
- Tài nguyên CSS/JS phục vụ nội bộ; không tải Tailwind CDN hoặc Google Fonts. CSS tiện ích đã biên dịch, giấy phép Tailwind kèm trong assets.
- Trang 404, sitemap, robots.txt và favicon.

## Trước khi công bố

- Kiểm tra HTTPS và mã nguồn thực tế của `tet.hugo.io.vn` (cookie, localStorage, analytics, tài nguyên bên ngoài và các yêu cầu gửi dữ liệu); hoàn thiện mô tả tương ứng trước khi công bố chính sách chung. Thêm nội dung chân trang phù hợp với website Tết: `Đếm ngược Tết Nguyên đán • <a href="https://hugo.io.vn/privacy-policy/">Chính sách bảo mật</a> • <a href="https://hugo.io.vn/">Hugo.io.vn</a>`. Gói này không sửa repository Tết.
- Chính sách bảo mật dựa trên mã nguồn cung cấp và thông tin xác nhận cả hai website dùng GitHub Pages. Trước khi công bố, xác nhận chủ thể quản lý, xác nhận hộp thư `privacy@hugo.io.vn` có thể nhận thư và được theo dõi để xử lý yêu cầu. Kiểm tra GitHub Pages, HTTPS, các dịch vụ DNS/CDN, thời hạn lưu yêu cầu hỗ trợ và nghĩa vụ xử lý/chuyển dữ liệu xuyên biên giới nếu phát sinh. Cập nhật chính sách nếu sử dụng Cloudflare proxy, analytics hoặc dịch vụ khác. Chính sách là dự thảo cần xác nhận với hoạt động thực tế, không thay thế việc thực hiện các nghĩa vụ pháp lý. Không đưa thông tin đăng nhập hoặc bí mật vào repository công khai.
- Lịch âm và bảng ngày Tết được kế thừa; chưa đối chiếu độc lập toàn bộ các năm.

## Xem thử

Mở máy chủ tĩnh tại thư mục gốc, ví dụ `python -m http.server 8000`, rồi truy cập `http://localhost:8000/`.

- Đi Chùa Online: `https://dichua.hugo.io.vn/` là liên kết sang dịch vụ riêng. Gói này không sửa mã nguồn, hạ tầng hoặc chính sách của trang Đi Chùa Online.
- 8 mini-game mới: Rắn săn mồi, Phá gạch, Bóng bàn, 2048, Cờ ca-rô 3×3, Lật thẻ ghi nhớ, Dò mìn, Thử phản xạ. Không có bảng điểm máy chủ.
