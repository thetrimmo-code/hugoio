# Hugo.io.vn

Website tĩnh dành cho GitHub Pages. Không cần cài Node.js, không cần build, không cần cơ sở dữ liệu.

## Triển khai

1. Giải nén ZIP. Đưa toàn bộ nội dung ở thư mục gốc (bao gồm `assets/`, `.nojekyll`, `CNAME`) vào repository hiện tại.
2. **Xóa `tonghoptin.html` khỏi repository cũ** nếu dùng cách tải đè qua giao diện GitHub. File không còn trong bản này, nhưng upload không tự xóa file cũ.
3. Commit và push lên nhánh triển khai. Trong Settings → Pages, chọn nhánh đang sử dụng (thường là `main`), thư mục `/(root)`. Giữ custom domain `hugo.io.vn`, bật Enforce HTTPS khi khả dụng.
4. Đường dẫn `https://tet.hugo.io.vn` là liên kết đến website độc lập; bản này không thay đổi DNS hoặc mã nguồn tên miền phụ.

## Nội dung

- Trang chủ mới, giữ 3 trò chơi và bộ đếm ngược Tết (UTC+7, bảng ngày gốc đến 2100).
- Lịch Vạn Niên: giữ thuật toán và chức năng lịch từ mã nguồn gốc.
- Chính sách bảo mật: `/privacy-policy/` (giữ chuyển hướng từ `/privacy.html`), chỉ áp dụng trang chính.
- Tài nguyên CSS/JS phục vụ nội bộ; không tải Tailwind CDN hoặc Google Fonts. CSS tiện ích đã biên dịch, giấy phép Tailwind kèm trong assets.
- Trang 404, sitemap, robots.txt và favicon.

## Trước khi công bố

- Kiểm tra tên miền phụ `tet.hugo.io.vn` đã được triển khai và có HTTPS.
- Chính sách bảo mật dựa trên mã nguồn cung cấp và dự kiến dùng GitHub Pages. Trước khi công bố, xác nhận chủ thể quản lý, bổ sung kênh liên hệ thực tế tại mục 12 (tệp `privacy-policy/index.html`, phần tử `privacy-contact`) thay cho dòng “đang được cập nhật”. Kiểm tra GitHub Pages, HTTPS, các dịch vụ DNS/CDN, thời hạn lưu yêu cầu hỗ trợ và nghĩa vụ xử lý/chuyển dữ liệu xuyên biên giới nếu phát sinh. Cập nhật chính sách nếu sử dụng Cloudflare proxy, analytics hoặc dịch vụ khác. Chính sách là dự thảo cần xác nhận với hoạt động thực tế, không thay thế việc thực hiện các nghĩa vụ pháp lý. Không đưa thông tin đăng nhập hoặc bí mật vào repository công khai.
- Lịch âm và bảng ngày Tết được kế thừa; chưa đối chiếu độc lập toàn bộ các năm.

## Xem thử

Mở máy chủ tĩnh tại thư mục gốc, ví dụ `python -m http.server 8000`, rồi truy cập `http://localhost:8000/`.
