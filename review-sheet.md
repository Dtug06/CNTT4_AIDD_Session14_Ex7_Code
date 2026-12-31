# Review PR tra vé và test bao quanh phí gửi xe

Bản tham khảo do Codex thực hiện. Bài chính thức yêu cầu tự làm AI-0.

# Phần 1. Review PR pr-find-tickets

## Bằng chứng tự chạy

| Lệnh đã chạy | Kết quả thấy |
|---|---|
| `git diff main..pr-find-tickets` | Ba tệp, 53 dòng thêm, 1 dòng xóa |
| `npm test` | 6 tests, 6 pass, 0 fail trên PR |
| `node src/app.js tickets` | V001 in 3.000 đ |
| `node src/app.js find 29B1` | V001, V004 kèm 2 dòng SMS, mã 0. Đã che thông tin nhạy cảm |
| `node src/app.js find ZZZZ` | Không tìm thấy vé nào. Mã 0 |
| `node src/app.js find "a'b"` | Không tìm thấy vé nào. Mã 0 dù SQL bị lỗi |

## Checklist năm mục

| Mục | Kết luận |
|---|---|
| 1. Phạm vi | Có góp ý |
| 2. Xử lý lỗi | Có góp ý |
| 3. Bảo mật | Có góp ý |
| 4. Trùng lặp | Có góp ý |
| 5. Quy ước | Có góp ý |

## Góp ý

| Mức | Vị trí | Sai gì, vì sao | Cách sửa | Lệnh làm lộ và kết quả |
|---|---|---|---|---|
| Critical | src/lookup.js:8 | Nối plate vào SQL gây nguy cơ SQL injection và làm hỏng cú pháp khi gặp dấu nháy | Dùng LIKE ? và truyền mẫu qua all, escape ký tự đại diện nếu tìm nguyên văn | `node src/app.js find "a'b"` báo không thấy, mã 0 |
| Critical | src/lookup.js:4 | Khóa SMS mẫu ghi cứng trong mã dễ lộ khi chia sẻ | Bỏ khóa và chức năng SMS, nếu có nhu cầu riêng thì đọc biến môi trường | `git diff main..pr-find-tickets` có hằng SMS_KEY |
| Critical | src/lookup.js:22 | Ghi khóa và số điện thoại chủ xe vào console trái quy ước | Bỏ dòng log, không xuất dữ liệu riêng | `node src/app.js find 29B1` có hai dòng SMS |
| Important | src/lookup.js:10 | Nuốt ngoại lệ thành mảng rỗng làm bảo vệ hiểu sai là không có vé | Để lỗi nổi lên CLI, dùng console.error và thoát 1 | `node src/app.js find "a'b"` trả mã 0 |
| Important | src/app.js:37 | Gọi notifyOwner ngoài phạm vi tra cứu | Bỏ lời gọi và hàm thông báo | `node src/app.js find 29B1` thêm dòng SMS sau mỗi vé |
| Minor | src/lookup.js:14 | formatLookupLine lặp formatTicketLine và bỏ định dạng money | Dùng lại formatTicketLine như tickets | `node src/app.js find 29B1` in 3000đ thay vì 3.000 đ |

## Kết luận

Ready to merge: No

Giữ riêng nhánh PR. Yêu cầu sửa truy vấn, xử lý lỗi và loại thông báo trước khi xét lại.

# Phần 2. Test bao quanh src/fee.js

## Lần chạy test bao quanh

| Lần chạy | Lệnh | tests | pass | fail |
|---|---|---|---|---|
| Trên code gốc (nhánh main) | `node --test test/fee-characterization.test.js` | 7 | 7 | 0 |
| Trên bản dọn thử của agent | `node --test test/fee-characterization.test.js` | 7 | 5 | 2 |

Sáu lần chạy fee theo thứ tự đề cho 3.000, 4.000, 8.000, 15.000, 3.000, 5.000 đ. Xe máy 21:00 đến 07:00 trả 3.000 đ vì thời lượng âm và giờ ra ngoài khung đêm. Theo bảng giá phải là 14.000 đ. Bản dọn thay đổi cả ca này và mốc 22:00. Đã khôi phục src/fee.js, cần cô Ngọc duyệt thay đổi giá riêng.

