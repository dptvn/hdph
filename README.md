# HDPH L2 · Giáo trình đồng hành ngôn ngữ 16–30 tháng

Website tĩnh tiếng Việt dành cho ba mẹ có con 16–30 tháng chậm nói hoặc có dấu hiệu tự kỷ. Nội dung được biên soạn lại từ cuốn **“HDPH L2 – Hướng dẫn phụ huynh dạy trẻ chậm nói – dạy trẻ tự kỷ”** của cô **An Khánh Nhung**, sắp xếp thành lộ trình 6 chặng, 41 bài học nhỏ, đi từ nền tảng kết nối đến câu nói và hội thoại.

- Trang chính: <https://dptvn.github.io/hdph/>
- Mã nguồn: <https://github.com/dptvn/hdph>

> **Miễn trừ trách nhiệm:** Nội dung mang tính tham khảo giáo dục, không thay thế chẩn đoán và điều trị của bác sĩ, nhà trị liệu ngôn ngữ hay chuyên gia tâm lý – giáo dục. Nếu con có dấu hiệu đáng lo ngại, hãy đưa con đi khám càng sớm càng tốt.

## Có gì trên trang

- **6 nguyên tắc vàng** trước khi bắt đầu dạy con.
- **Kiểm tra nhanh 12 câu** (2 phút): gợi ý chặng nên bắt đầu, 3 bài đầu tiên và giai đoạn phù hợp trong kế hoạch 12 tuần. Kết quả chỉ là định hướng giáo dục, không phải chẩn đoán.
- **Lộ trình 6 chặng – 41 bài**: mỗi bài có mục tiêu, điều kiện trước, các bước làm, trò chơi thực hành, tiêu chí đạt, mẹo và nguồn tham chiếu trang trong sách gốc.
  - Chặng 0 · Nền tảng kết nối (8 bài)
  - Chặng 1 · Bật âm & từ đầu tiên (6 bài)
  - Chặng 2 · Từ đơn & giao tiếp chức năng (6 bài)
  - Chặng 3 · Cụm từ & câu đơn (7 bài)
  - Chặng 4 · Hội thoại & xã hội (8 bài)
  - Chặng 5 · Nâng cao & hành trang lớp 1 (6 bài)
- **Theo dõi tiến độ** bằng cách đánh dấu “Con đã đạt mục tiêu này”: lưu trong `localStorage` của trình duyệt, không gửi đi đâu và không cần tài khoản.
- **Kế hoạch 12 tuần** (4 giai đoạn × 3 tuần).
- **Công cụ tra cứu**: buổi học mẫu 10–15 phút, 4 bước dạy trẻ bật âm, 10 kỹ thuật kích âm, bảng từ dễ bật âm kèm cử chỉ, bài tập cơ phát âm – hơi thở – hút ống hút, từ vựng theo chủ đề.
- **Cẩm nang xử lý 10 tình huống khó** (nhìn mắt, gọi tên, nhại lời, tiếng Anh, ăn vạ, sợ sai, chỉ tay…).
- **6 bước khởi động & nhóm dấu hiệu cần đi khám**, kèm miễn trừ trách nhiệm.
- In được toàn bộ nội dung (nút “In toàn bộ cẩm nang”); tôn trọng `prefers-reduced-motion`.

## Công nghệ & cấu trúc

Trang là HTML tĩnh, không phụ thuộc framework hay dịch vụ ngoài. Font chữ (Be Vietnam Pro, Fraunces) được tự lưu trữ trong `assets/fonts/`. Mọi đường dẫn tài nguyên đều tương đối để chạy được dưới thư mục con `/hdph/` của GitHub Pages.

```
.
├── index.html            # Trang hoàn chỉnh (sinh ra từ build.mjs — đã commit để deploy)
├── build.mjs             # Trình sinh HTML tĩnh (Node.js, không cần thư viện ngoài)
├── src/
│   ├── site.mjs          # Thông tin trang, nguyên tắc, 6 bước khởi động, dấu hiệu cần khám
│   ├── level-0.mjs … level-5.mjs   # Nội dung 6 chặng, 41 bài
│   ├── extras.mjs        # Kiểm tra 12 câu, kế hoạch 12 tuần, công cụ, cẩm nang xử lý, credits
│   └── content.mjs       # Gộp dữ liệu
├── assets/
│   ├── css/style.css     # Giao diện, responsive, @font-face, print styles
│   ├── js/app.js         # Tiến độ, kiểm tra 12 câu, menu mobile, in ấn
│   ├── fonts/*.woff2     # Font tự lưu trữ (vietnamese + latin subset)
│   └── favicon.svg
├── .nojekyll             # Tắt xử lý Jekyll trên GitHub Pages
└── .gitignore            # Không đưa PDF gốc lên repository
```

## Chạy & chỉnh sửa ở máy

Yêu cầu Node.js ≥ 18 (không cần `npm install`).

```bash
# Sinh lại index.html sau khi sửa src/*.mjs
node build.mjs

# Xem thử ở máy
python3 -m http.server 8080
# rồi mở http://localhost:8080/
```

Muốn sửa nội dung: chỉnh các file trong `src/`, chạy `node build.mjs`, kiểm tra rồi commit cả `src/` lẫn `index.html`.

## Deploy

Repository đặt tên `hdph` (công khai) dưới tài khoản `dptvn`; GitHub Pages bật từ nhánh `main`, thư mục gốc `/`. Sau khi push lên `main`:

```bash
gh api -X POST repos/dptvn/hdph/pages -f 'source[branch]=main' -f 'source[path]=/'
```

## Nguồn, bản quyền & lời cảm ơn

- Nội dung chuyên môn gốc: cuốn **“HDPH L2 – Hướng dẫn phụ huynh dạy trẻ chậm nói – dạy trẻ tự kỷ”** của cô **An Khánh Nhung**. Bản quyền nội dung gốc thuộc về tác giả; bản PDF gốc không được đưa vào repository này.
- Trong sách, tác giả trích dẫn và cảm ơn: BS Phan Thiệu Xuân Giang (về trẻ tự kỷ và tiếng Anh), cô Cao Thu Hằng (về nhại lời), cô Thúy – Gà ta (về dạy dấu lớn – dấu bé), cô Diễm – Phú Yên (về kỹ năng đặt câu hỏi), cô Hồng và cô Nga (về kỹ thuật kích âm và tập hút ống hút).
- Bản website này sắp xếp lại theo lộ trình 6 chặng cho trẻ 16–30 tháng và bổ sung phần hướng dẫn thực hành (bảng kiểm tra, kế hoạch 12 tuần, buổi học mẫu, cẩm nang xử lý). Nếu có điều kiện, ba mẹ hãy tìm đọc bản gốc và tham khảo ý kiến chuyên gia tâm lý – giáo dục đặc biệt – âm ngữ trị liệu cho riêng con mình.
- Font chữ: [Be Vietnam Pro](https://fonts.google.com/specimen/Be+Vietnam+Pro) và [Fraunces](https://fonts.google.com/specimen/Fraunces) (SIL Open Font License 1.1).
