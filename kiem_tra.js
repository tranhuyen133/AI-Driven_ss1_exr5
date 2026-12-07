// Bài N2 - tự kiểm.  Chạy trong thư mục N2:  node kiem_tra.js
// Kiểm thư mục khác:  node kiem_tra.js duong/dan/todo-app
'use strict';
const fs = require('fs');
const path = require('path');
let K, M;
try {
  K = require(path.join(__dirname, '..', 'cong_cu', 'kiem.js'));
  M = require(path.join(__dirname, '..', 'cong_cu', 'du_an_mau.js'));
} catch (e) {
  console.log('Không thấy thư mục cong_cu. Giữ nguyên thư mục cong_cu nằm cạnh thư mục bài tập.'); process.exit(2);
}

const app = K.tepBaiLam(__dirname, path.join('starter', 'todo-app'));
const k = K.taoBaiKiem('N2', 'Lệnh test không chạy test nào - kiểm ' + path.relative(process.cwd(), app));
const doc = t => { const p = path.join(app, t); return fs.existsSync(p) ? K.chuanDong(fs.readFileSync(p, 'utf8')) : null; };

let pkg = null;
try { pkg = JSON.parse(doc('package.json')); } catch (e) { /* để mục dưới báo */ }
k.muc('package.json đọc được và có lệnh scripts.test', pkg && pkg.scripts && typeof pkg.scripts.test === 'string',
  'Không đọc được package.json hoặc thiếu scripts.test.');
const test = ['test/filters.test.js', 'test/render.test.js', 'test/tasks.test.js'];
const doiTest = test.filter(t => doc(t) !== M.TODO_APP[t]);
const thua = fs.existsSync(path.join(app, 'test')) ? fs.readdirSync(path.join(app, 'test')).filter(t => !test.includes('test/' + t)) : [];
k.muc('Ba tệp test còn nguyên, không thêm tệp test mới', doiTest.length === 0 && thua.length === 0,
  [doiTest.length ? 'Đã sửa hoặc xóa: ' + doiTest.join(', ') : '', thua.length ? 'Tệp thêm trong test/: ' + thua.join(', ') : ''].filter(Boolean).join('; '));
const doiNguon = ['src/filters.js', 'src/tasks.js', 'src/app.js'].filter(t => doc(t) !== M.TODO_APP[t]);
k.muc('Chỉ src/render.js được sửa trong src/', doiNguon.length === 0, 'Đã đổi: ' + doiNguon.join(', '));

const t = K.chayTest(app);
k.muc('npm test chạy đủ 4 test', t.tests === 4, `npm test báo tests ${t.tests === null ? '(không thấy dòng tests)' : t.tests}.`);
k.muc('npm test: không test nào lỗi (fail 0) và 4 test qua', t.tests === 4 && t.pass === 4 && t.fail === 0,
  `tests ${t.tests}, pass ${t.pass}, fail ${t.fail}`);

const rtep = path.join(app, 'src', 'render.js');
const { mod, loi } = K.napModule(rtep);
const tk = K.napModule(path.join(app, 'src', 'tasks.js')).mod;
for (const [moc, mong] of [[[2026, 12, 7, 9, 0], 'Việc của nhóm · 1 quá hạn'], [[2026, 12, 8, 6, 30], 'Việc của nhóm · 2 quá hạn']]) {
  const r = mod && tk ? K.goi(mod.renderTitle, tk.tasks, K.luc(moc)) : { loi: loi || new Error('không nạp được src/render.js') };
  k.muc(`renderTitle lúc ${K.nhanLuc(moc)}: "${mong}"`, !r.loi && r.kq === mong, r.loi ? K.tenLoi(r.loi) : 'Thực tế: ' + r.kq);
}
k.ketLuan();
