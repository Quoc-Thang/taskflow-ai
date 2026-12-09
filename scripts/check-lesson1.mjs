// Bộ kiểm tra tự động cho Bài 1.
// Chạy từ thư mục gốc của dự án:  node scripts/check-lesson1.mjs
// Kiểm tra thư mục khác (ví dụ lời giải):  node scripts/check-lesson1.mjs solutions/lesson-01
//
// Đây là một "test" đơn giản: nó trả về mã thoát 0 nếu đạt hết, 1 nếu còn lỗi.
// Pipeline CI ở các bài sau sẽ dựa vào mã thoát này để quyết định xanh hay đỏ.

import { existsSync, readFileSync } from "node:fs";

const dir = process.argv[2] ?? "site";
const htmlPath = `${dir}/index.html`;
const cssPath = `${dir}/styles.css`;

const html = existsSync(htmlPath) ? readFileSync(htmlPath, "utf8") : "";
const css = existsSync(cssPath) ? readFileSync(cssPath, "utf8") : "";

// Bỏ phần chú thích để không đếm nhầm thẻ nằm trong comment.
const htmlCode = html.replace(/<!--[\s\S]*?-->/g, "");
const cssCode = css.replace(/\/\*[\s\S]*?\*\//g, "");

const count = (regex, text) => (text.match(regex) ?? []).length;
const hasTag = (tag) => new RegExp(`<${tag}[\\s>]`, "i").test(htmlCode);

const checks = [
  [`Có file ${htmlPath}`, existsSync(htmlPath)],
  ["Bắt đầu bằng <!DOCTYPE html>", /^\s*<!doctype html>/i.test(htmlCode)],
  ['Thẻ <html> có lang="vi"', /<html[^>]*\blang=["']vi["']/i.test(htmlCode)],
  ['Có <meta charset="utf-8">', /<meta[^>]*charset=["']?utf-8/i.test(htmlCode)],
  ['Có <meta name="viewport">', /<meta[^>]*name=["']viewport["']/i.test(htmlCode)],
  ["<title> không rỗng", /<title>\s*\S[\s\S]*?<\/title>/i.test(htmlCode)],
  ["Có đúng 1 thẻ <h1>", count(/<h1[\s>]/gi, htmlCode) === 1],
  ["Có <header>, <main> và <footer>", ["header", "main", "footer"].every(hasTag)],
  [
    "Có danh sách <ul> với ít nhất 3 <li>",
    hasTag("ul") && count(/<li[\s>]/gi, htmlCode) >= 3,
  ],
  ["Có ít nhất 1 liên kết <a href>", /<a\s[^>]*href=["'][^"']+["']/i.test(htmlCode)],
  [
    "Liên kết tới styles.css bằng <link>",
    /<link[^>]*href=["']styles\.css["']/i.test(htmlCode) &&
      /<link[^>]*rel=["']stylesheet["']/i.test(htmlCode),
  ],
  ["styles.css có ít nhất 5 quy tắc", count(/\{/g, cssCode) >= 5],
  ["styles.css có quy tắc cho body", /(^|[\s,}])body\s*\{/.test(cssCode)],
  ["Đã xoá hết dòng TODO", !/TODO/.test(html) && !/TODO/.test(css)],
];

let passed = 0;
for (const [label, ok] of checks) {
  console.log(`${ok ? "✓" : "✗"} ${label}`);
  if (ok) passed += 1;
}

console.log(`\n${passed}/${checks.length} mục đạt`);
if (passed === checks.length) {
  console.log("Tuyệt vời! Bước tiếp theo: commit, push và xem pipeline.");
} else {
  console.log("Còn mục chưa đạt. Đọc lại gợi ý TODO trong site/index.html và site/styles.css.");
}
process.exit(passed === checks.length ? 0 : 1);
