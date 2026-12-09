# Bài 1: Web hoạt động thế nào, Git và trang đầu tiên được deploy tự động

**Thời lượng:** khoảng 4,5 giờ. **Kết quả cuối bài:** trang TaskFlow AI chạy trên internet với địa chỉ công khai, và mỗi lần bạn push code thì trang tự cập nhật. Đó là pipeline CD đầu tiên của bạn.

| Bước | Nội dung | Thời gian |
| --- | --- | --- |
| 0 | Chuẩn bị môi trường | 40 phút |
| 1 | Khái niệm: web hoạt động thế nào | 50 phút |
| 2 | Git và đưa dự án lên GitHub | 30 phút |
| 3 | HTML: dựng trang | 60 phút |
| 4 | CSS: tạo kiểu | 30 phút |
| 5 | CD đầu tiên với GitHub Pages | 40 phút |
| 6 | Thử thách tự làm và nhật ký | 20 phút |

---

## Bước 0 (40 phút): Chuẩn bị môi trường

1. Tạo tài khoản tại github.com nếu chưa có.
2. Cài **Visual Studio Code** (code.visualstudio.com).
3. Cài **Git** (git-scm.com). Mở terminal (trong VS Code: menu Terminal > New Terminal) và chạy `git --version`.
4. Cài **Node.js bản LTS** (nodejs.org). Chạy `node -v`.
5. Khai báo danh tính cho Git, dùng đúng email của tài khoản GitHub:

```bash
git config --global user.name "Tên của bạn"
git config --global user.email "email-cua-ban@example.com"
```

6. Giải nén thư mục `taskflow-ai` vào nơi dễ nhớ (ví dụ `Documents/code/`) rồi mở nó bằng VS Code (File > Open Folder).

**Điểm kiểm:** `git --version` và `node -v` đều in ra số phiên bản.

---

## Bước 1 (50 phút): Web hoạt động thế nào

Đọc từng ý, sau đó làm bài thực hành ở cuối bước. Nếu có chỗ chưa rõ, hỏi Claude giải thích bằng ví dụ khác.

- **Client và server.** Trình duyệt (client) gửi một *request* tới máy chủ (server). Máy chủ trả về một *response*. Mọi thứ trên web đều là các vòng request-response như vậy.
- **URL** như `https://example.com/about` gồm giao thức (`https`), tên miền (`example.com`) và đường dẫn (`/about`). **DNS** đổi tên miền thành địa chỉ IP của máy chủ.
- **HTTP** quy định cách nói chuyện. Request có *method* (`GET` để lấy dữ liệu, `POST` để gửi dữ liệu). Response có *status code*: `200` thành công, `404` không tìm thấy, `500` máy chủ bị lỗi.
- **HTML, CSS, JavaScript.** HTML là cấu trúc nội dung, CSS là giao diện, JavaScript là hành vi.
- **Fullstack** nghĩa là làm cả *frontend* (phần chạy trong trình duyệt), *backend* (phần chạy trên máy chủ) và *database* (nơi lưu dữ liệu). Trong TaskFlow AI: giao diện bảng việc là frontend, API xử lý việc là backend, danh sách việc được lưu trong database.
- **CI/CD** trong hai câu. *CI (Continuous Integration)*: mỗi lần bạn đẩy code, một máy tự động chạy kiểm tra để phát hiện lỗi sớm. *CD (Continuous Delivery/Deployment)*: nếu kiểm tra ổn, máy tự đưa bản mới lên máy chủ thật. Bài này bạn sẽ làm phần CD trước.

**Thực hành:** mở một trang web bất kỳ, nhấn `F12`, chọn tab **Network**, rồi tải lại trang (`Ctrl+R` hoặc `Cmd+R`). Nhấp vào request đầu tiên trong danh sách. Ghi vào `docs/learning-log.md`: tổng số request, request đầu tiên trả về loại file gì, status code là gì.

**Tự kiểm tra** (viết câu trả lời bằng lời của bạn, rồi gửi để được chấm):

1. Khi gõ một URL rồi nhấn Enter, điều gì xảy ra giữa trình duyệt và máy chủ?
2. HTML, CSS và JavaScript mỗi thứ đảm nhiệm gì?
3. Status code 404 và 500 khác nhau thế nào?
4. Frontend, backend và database khác nhau thế nào?
5. CI và CD khác nhau thế nào?

---

## Bước 2 (30 phút): Git và đưa dự án lên GitHub

Git lưu lịch sử dự án dưới dạng các **commit** (mỗi commit là một bản chụp). GitHub là nơi lưu bản sao từ xa (**remote**) của repo để bạn không mất code và để pipeline có thứ mà chạy.

1. Trong terminal của VS Code, tại thư mục `taskflow-ai`:

```bash
git init -b main
git add .
git commit -m "Khởi tạo dự án TaskFlow AI"
```

2. Trên github.com, tạo repo mới tên `taskflow-ai`. Chọn **Public** (tài khoản miễn phí chỉ dùng được GitHub Pages với repo public). Không tick thêm README hay .gitignore vì dự án đã có sẵn.
3. Nối repo trên máy với GitHub và đẩy code lên (thay `ten-ban` bằng tên đăng nhập GitHub của bạn):

```bash
git remote add origin https://github.com/ten-ban/taskflow-ai.git
git push -u origin main
```

GitHub không nhận mật khẩu khi push qua dòng lệnh. Nếu bị hỏi, hãy đăng nhập qua cửa sổ trình duyệt mà Git mở ra, hoặc cài GitHub CLI rồi chạy `gh auth login`.

Ba lệnh cần nhớ: `git add` chọn thay đổi sẽ vào commit, `git commit` tạo bản chụp trên máy, `git push` gửi các commit lên GitHub.

**Điểm kiểm:** tải lại trang repo trên GitHub, thấy các thư mục `site`, `docs`, `scripts`.

---

## Bước 3 (60 phút): HTML, dựng trang

Mở `site/index.html`. File chứa 8 dòng TODO. Làm lần lượt từng cái, và **tự gõ**, đừng copy từ lời giải.

Các thẻ bạn sẽ dùng:

- `<!DOCTYPE html>`: báo cho trình duyệt đây là HTML5.
- `<html lang="vi">`: bao toàn bộ trang và khai báo ngôn ngữ.
- `<head>`: thông tin về trang (không hiển thị): `<meta charset="utf-8">`, `<meta name="viewport" ...>`, `<title>`, `<link rel="stylesheet" ...>`.
- `<body>`: phần người dùng nhìn thấy, gồm `<header>`, `<main>`, `<footer>`.
- `<h1>` là tiêu đề chính (mỗi trang chỉ nên có một), `<h2>` là tiêu đề phụ, `<p>` là đoạn văn.
- `<ul>` chứa các `<li>` là danh sách gạch đầu dòng.
- `<a href="...">` là liên kết.

Nhịp làm việc: xong một TODO thì lưu file, chạy bộ kiểm tra, rồi commit.

```bash
node scripts/check-lesson1.mjs
git add -A
git commit -m "Thêm doctype và thẻ head cho trang chủ"
```

Để xem trang, mở file `site/index.html` bằng trình duyệt (kéo thả file vào cửa sổ trình duyệt). Số mục ✗ sẽ giảm dần sau mỗi TODO. Mục "Đã xoá hết dòng TODO" chỉ đạt khi bạn xoá các dòng chú thích TODO.

**Điểm kiểm:** các mục thuộc HTML đều có dấu ✓ và bạn có ít nhất 3 commit.

---

## Bước 4 (30 phút): CSS, tạo kiểu

Mở `site/styles.css` (đang trống). Trước khi gõ, hãy thử bằng DevTools: nhấn `F12` > tab **Elements**, chọn thẻ `body` và sửa thử `background`, `color`, `font-family` ở cột bên phải để thấy kết quả ngay.

Một quy tắc CSS trông như sau:

```css
body {
  margin: 0;
  font-family: system-ui, sans-serif;
  color: #1f2933;
  background: #f8f9fb;
}
```

Viết ít nhất 5 quy tắc cho: `body`, `header`, `h1`, `main` (đặt `max-width` và `margin: 0 auto` để nội dung nằm giữa), `footer`. Thử một `class` cho header (`.site-header`) để biết cách chọn theo tên class.

Chạy `node scripts/check-lesson1.mjs` đến khi đủ 14/14 mục đạt, rồi commit.

---

## Bước 5 (40 phút): CD đầu tiên với GitHub Pages

Mở `.github/workflows/deploy-pages.yml` và đọc từng khối. Đây là một **pipeline** viết bằng YAML:

| Khối | Ý nghĩa |
| --- | --- |
| `on` | Khi nào chạy: mỗi lần push lên nhánh `main`, hoặc khi bấm nút thủ công |
| `permissions` | Quyền pipeline được cấp, chỉ đủ để đọc code và đăng lên Pages |
| `concurrency` | Nếu có hai lần chạy cùng lúc, bản cũ bị huỷ để không đè nhau |
| `jobs.deploy.runs-on` | Máy ảo Ubuntu do GitHub cấp để chạy |
| `steps` | Các bước chạy tuần tự: lấy code, cấu hình Pages, đóng gói thư mục `site`, deploy |

Làm theo thứ tự:

1. Trên GitHub, vào repo > **Settings** > **Pages** > mục **Source**, chọn **GitHub Actions**.
2. Đẩy code hiện tại lên: `git push`.
3. Mở tab **Actions** của repo, xem pipeline chuyển từ vàng (đang chạy) sang xanh (thành công).
4. Mở địa chỉ `https://ten-ban.github.io/taskflow-ai/`. Đó là trang của bạn, ai cũng truy cập được.
5. Sửa dòng giới thiệu trong `index.html`, commit, push. Khoảng một phút sau tải lại trang và thấy nội dung mới. Bạn vừa làm xong một vòng CD.

Nếu pipeline đỏ: nhấp vào lần chạy bị lỗi, mở job, đọc log ở bước có dấu ✗. Hai nguyên nhân thường gặp là chưa chọn Source là GitHub Actions, hoặc repo đang để Private trên tài khoản miễn phí. Nếu GitHub báo phiên bản một action đã cũ, nâng số phiên bản (ví dụ `@v4` thành `@v5`) theo gợi ý.

**Điểm kiểm:** trang chạy ở địa chỉ github.io và bạn nhìn thấy thay đổi sau khi push.

---

## Bước 6 (20 phút): Thử thách tự làm và nhật ký

**Thử thách (không xem lời giải):** thêm trang `site/about.html` giới thiệu bản thân và mục tiêu học của bạn. Hai trang liên kết qua lại với nhau, dùng chung `styles.css`. Commit, push và xem trang mới xuất hiện trên internet.

**Thử thách thêm cho người muốn đi xa:** cố tình làm hỏng pipeline. Đổi `path: site` thành `path: sit` trong file workflow, push, quan sát pipeline chuyển đỏ và đọc log để tìm ra lý do. Sau đó sửa lại. Kỹ năng đọc log khi pipeline đỏ là kỹ năng DevOps dùng hằng ngày.

Cuối buổi, điền `docs/learning-log.md`: học được gì, vướng ở đâu, ngày mai làm gì.

---

## Tiêu chí hoàn thành Bài 1

- [ ] `git --version` và `node -v` chạy được
- [ ] `node scripts/check-lesson1.mjs` báo 14/14
- [ ] Repo trên GitHub có ít nhất 5 commit với thông báo rõ nghĩa
- [ ] Trang chạy ở địa chỉ github.io
- [ ] Sửa code, push, trang tự cập nhật
- [ ] Giải thích được bằng lời: request và response, CI khác CD thế nào

Xong các mục trên, gửi cho mình link repo cùng câu trả lời 5 câu tự kiểm tra để chuyển sang Bài 2.
