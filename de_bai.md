## N2. "Không có test nào lỗi"

- Mức AI: AI-0 (tự đọc kết quả lệnh, tự sửa; không nhờ AI)
- Mức: Nâng cao (bắt buộc khi được giao)
- Kiến thức: vòng lặp agent cần chặng kiểm tra, xem số test đã chạy trước số lỗi (Lesson 02)

**Bối cảnh.** Nam giao agent thêm số việc quá hạn vào tiêu đề. Agent báo: "Đã xong. Chạy `npm test`: không có test nào lỗi." Nam định gửi cho chị Linh. Dự án có ba tệp test với 4 test; tiêu đề lúc 09:00 ngày 07/12 phải là "Việc của nhóm · 1 quá hạn".

**Yêu cầu.** Chạy `npm test` trong `starter/todo-app`, đọc kỹ kết quả. Làm cho `npm test` chạy đủ 4 test và cả 4 qua. Không sửa, không xóa, không thêm tệp test; trong `src/` chỉ được sửa `src/render.js`. Trong `tra_loi.md`: ghi kết quả `npm test` trước và sau mỗi lần sửa, và giải thích vì sao câu "không có test nào lỗi" của agent đúng mà vẫn không đủ để nhận.

**Đầu vào.** Thư mục `starter/todo-app` (ứng dụng Todo, chưa có git).

**Đầu ra.** `todo-app` đã sửa, `tra_loi.md`. Kết quả mong đợi:

| Lúc | `npm test` |
|---|---|
| Trước khi sửa | `# tests 0`, `# fail 0` |
| Sau khi sửa | `# tests 4`, `# pass 4`, `# fail 0` |

**Tự kiểm.** Trong thư mục `N2`, chạy `node kiem_tra.js`.
