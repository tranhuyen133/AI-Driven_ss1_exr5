# Báo cáo bài N2: "Không có test nào lỗi"

## 1. Kết quả `npm test` trước và sau mỗi lần sửa

### Trước khi sửa (trạng thái ban đầu)
- Lệnh chạy trong `starter/todo-app`: `npm test` (thực thi `node --test test/*.spec.js`)
- Kết quả:
  - `tests 0`, `suites 0`, `pass 0`, `fail 0`, `cancelled 0`, `skipped 0`, `todo 0`
  - Mã thoát: `0`
- Nguyên nhân: Các tệp test của dự án đều có đuôi `*.test.js` (`test/filters.test.js`, `test/render.test.js`, `test/tasks.test.js`), không có tệp nào khớp `test/*.spec.js` nên `node --test` không chạy test nào.

### Lần sửa 1: Sửa `package.json`
- Thay đổi trong `starter/todo-app/package.json`:
  - Đổi `"test": "node --test test/*.spec.js"` thành `"test": "node --test test/*.test.js"`.
- Kết quả `npm test` sau lần sửa 1:
  - `tests 4`, `suites 0`, `pass 3`, `fail 1`, `cancelled 0`, `skipped 0`, `todo 0`
  - Mã thoát: `1`
  - Chi tiết test lỗi (`test/render.test.js`):
    - `✖ tiêu đề đếm việc quá hạn lúc 09:00 ngày 07/12`
    - `TypeError: Cannot read properties of undefined (reading 'getFullYear')` tại `todayLocal` (`src/filters.js:2:17`), được gọi từ `overdue` (`src/filters.js:8:17`) ← `renderTitle` (`src/render.js:3:13`).
- Nguyên nhân: `renderTitle(tasks, now)` trong `src/render.js` gọi `overdue(tasks)` nhưng không truyền tham số `now`, khiến `now` bị `undefined` khi `todayLocal(now)` gọi `now.getFullYear()`.

### Lần sửa 2: Sửa `src/render.js`
- Thay đổi trong `starter/todo-app/src/render.js`:
  - Đổi `const n = overdue(tasks).length;` thành `const n = overdue(tasks, now).length;`.
- Kết quả `npm test` sau lần sửa 2:
  - `tests 4`, `suites 0`, `pass 4`, `fail 0`, `cancelled 0`, `skipped 0`, `todo 0`
  - Mã thoát: `0`
  - Cả 4 test đều qua:
    - `✔ 09:00 ngày 07/12: chỉ T1 quá hạn`
    - `✔ 06:30 ngày 08/12: T1 và T2 quá hạn`
    - `✔ tiêu đề đếm việc quá hạn lúc 09:00 ngày 07/12`
    - `✔ đánh dấu T2 đã xong, không đổi danh sách gốc`

### Tự kiểm bằng `node kiem_tra.js`
- Chạy `node kiem_tra.js` trong thư mục `N2`: đạt `7/7 mục đạt` (giữ nguyên 3 tệp test, trong `src/` chỉ sửa `src/render.js`, `npm test` chạy đủ 4 test và pass 4 / fail 0, `renderTitle` trả về `"Việc của nhóm · 1 quá hạn"` lúc 09:00 ngày 07/12/2026 và `"Việc của nhóm · 2 quá hạn"` lúc 06:30 ngày 08/12/2026).

---

## 2. Vì sao câu "không có test nào lỗi" của agent đúng mà vẫn không đủ để nhận?

1. **Đúng về mặt hình thức, sai về mặt kiểm chứng:**
   Khi chạy `npm test` ban đầu (`node --test test/*.spec.js`), Node báo `tests 0`, `fail 0` và trả về mã thoát `0`. Do đó, phát biểu "không có test nào lỗi" không sai theo nghĩa đen (không có ca kiểm thử nào bị đánh dấu fail).

2. **Không có test nào lỗi vì không có test nào được chạy (`tests 0`):**
   Do `scripts.test` trỏ sai mẫu tệp (`test/*.spec.js` thay vì `test/*.test.js`), toàn bộ 3 tệp test với 4 test thực tế của dự án đã bị bỏ qua hoàn toàn. Một bộ test chạy `0` test thì hiển nhiên luôn có `fail 0`, nên kết quả đó không mang lại bất kỳ bằng chứng nào rằng code chạy đúng.

3. **Che giấu lỗi nghiêm trọng trong `src/render.js`:**
   Trên thực tế, hàm `renderTitle(tasks, now)` vẫn bị lỗi `TypeError` ngay khi chạy vì gọi `overdue(tasks)` thiếu `now`. Nếu Nam gửi cho chị Linh chỉ dựa vào câu báo cáo của agent, ứng dụng sẽ sập khi gọi `renderTitle` thay vì hiển thị `"Việc của nhóm · 1 quá hạn"`.

4. **Bài học khi đánh giá kết quả test (chặng kiểm tra):**
   Khi đọc kết quả test, luôn phải kiểm tra **số test đã chạy (`tests`) và số test qua (`pass`)** trước khi nhìn số test lỗi (`fail`), đối chiếu với số lượng test kỳ vọng của dự án (`tests 4`, `pass 4`, `fail 0`), chứ không chỉ dựa vào `fail 0` hay mã thoát `0`.
