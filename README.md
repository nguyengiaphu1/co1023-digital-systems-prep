# CO1023 — Ôn Tập Hệ Thống Số (Digital Systems | HCMUT)

Trang web luyện thi cuối kỳ môn **Hệ Thống Số (CO1023 — Digital Systems)** Trường ĐH Bách Khoa TP.HCM (HCMUT) với giao diện **ColorOS 17 Glassmorphism** (blur nhẹ lộ nền sống động, hỗ trợ Light/Dark Mode & 4 hình nền).

## Tính năng chính
- **200 câu hỏi chia 8 dạng chuẩn đề thi tiếng Anh** (đủ 55/55 câu Đề CK 2024–2025 Mã 2003 đã kiểm chứng & sửa 10 lỗi highlight sai trong PDF + Final Review 2026 + Exercise 2 + Lectures + Labs 1–6) kèm **61 sơ đồ mạch/K-map/LED 7 đoạn SVG** và giải thích song ngữ Việt–Anh.
- **Thi thử bấm giờ (90 phút):** 4 cấu trúc đề, trộn đáp án A–D tự đồng bộ lời giải, tự động khóa cẩm nang trong phòng thi, chấm thang 10 làm tròn 0,25, phân tích theo 8 dạng và nút làm lại các câu sai.
- **Luyện tính toán vô hạn (∞):** 10 bộ sinh bài tập tự động (2's complement, Overflow, BCD +6, RCA/f_max, Hex Bitwise, IC 74151 + SVG động, Counter Freq/Duty, Johnson stepping, IC 7447 7-Segment + SVG động, Blind IC 74xx).
- **Cẩm nang `IC 74xx & Bẫy`:** Từ điển **29 IC 74xx** (phục vụ nhận diện IC không nhắc tên khi đi thi), **26 bẫy kinh điển**, và **5 bảng công thức 10 điểm**.
- **Hoạt động 100% Offline** và lưu tiến độ tự động qua `localStorage`.

## Chạy cục bộ & Kiểm thử
- Mở trực tiếp `index.html` trên trình duyệt hoặc chạy server tĩnh:
  ```bash
  python -m http.server 8765
  ```
- Chạy kiểm thử tự động toàn bộ 200 câu tĩnh + 500 câu sinh động:
  ```bash
  node scripts/validate_bank.mjs
  ```
