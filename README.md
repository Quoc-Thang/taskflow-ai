# TaskFlow AI

Dự án thực hành xuyên suốt của chương trình **Fullstack Web Developer + DevOps/CI/CD + AI** (beginner, 18 tuần, 4-5 giờ mỗi ngày).

TaskFlow AI là ứng dụng quản lý công việc, trong đó AI tách một mục tiêu lớn thành các việc nhỏ. Dự án lớn dần theo từng bài: hôm nay là một trang HTML, cuối chương trình là ứng dụng có đăng nhập, cơ sở dữ liệu, pipeline CI/CD và tính năng AI.

## Cấu trúc thư mục hiện tại

```
taskflow-ai/
├─ site/                       Trang web của bạn (bạn viết ở đây)
│  ├─ index.html
│  └─ styles.css
├─ scripts/
│  └─ check-lesson1.mjs        Bộ kiểm tra tự động cho Bài 1
├─ solutions/lesson-01/        Lời giải mẫu (chỉ xem khi đã tự thử)
├─ docs/
│  ├─ lesson-01.md             Hướng dẫn Bài 1
│  └─ learning-log.md          Nhật ký học của bạn
└─ .github/workflows/
   └─ deploy-pages.yml         Pipeline CD: push code là trang tự cập nhật
```

## Cách làm việc mỗi bài

1. Đọc `docs/lesson-XX.md` và làm theo từng bước.
2. Commit sau mỗi bước nhỏ, với thông báo commit nói rõ bạn vừa làm gì.
3. Chạy bộ kiểm tra của bài (Bài 1: `node scripts/check-lesson1.mjs`) cho đến khi tất cả đều có dấu ✓.
4. Push lên GitHub và xem pipeline chạy ở tab **Actions**.
5. Ghi 3 dòng vào `docs/learning-log.md`.

Quy ước: chỉ mở `solutions/` sau khi đã tự thử ít nhất 20 phút. Khi bí, hãy viết ra bạn đã thử gì rồi hỏi, vì cách đặt câu hỏi cũng là một kỹ năng.

## Các bài trong tuần 1

| Bài | Nội dung | Trạng thái |
| --- | --- | --- |
| 1 | Web hoạt động thế nào, Git, trang HTML đầu tiên, deploy tự động đầu tiên | Đang học |
| 2 | HTML nâng cao: form, bảng, ngữ nghĩa, khả năng tiếp cận | Chưa học |
| 3 | CSS: box model, flexbox | Chưa học |
| 4 | CSS: grid, responsive, biến CSS | Chưa học |
| 5 | Git nâng cao: branch, pull request, xử lý conflict | Chưa học |
| 6 | Dự án tuần 1: dựng giao diện bảng việc tĩnh và demo | Chưa học |
