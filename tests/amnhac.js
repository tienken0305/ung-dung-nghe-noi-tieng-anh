// Phòng âm nhạc: dữ liệu 84 bài, ba bài của app khớp nhịp, trang chọn bài, trang một bài, Bắt từ, Hát theo.
// Chạy: node tests/amnhac.js [dulieu] [trang] [bat] [hat]
const {start, go} = require('./run.js'), F = require('./rooms.js'), {ok, c, q, has, wf, txt} = F, T = {}, fs = require('fs'), path = require('path');
const AO = '3Uo0JAUWijM', GOC = path.join(__dirname, '..');
T.dulieu = async () => {
  const S = await start({solo: 1}), p = await S.mk({w: 390, h: 844}); await go(p, '#am-nhac');
  const r = await p.evaluate(() => { const A = [...BAIHAT, ...BHAPP], W = b => b.tu.map(x => x[0].toLowerCase()); return {
    so: BAIHAT.length, ma: new Set(BAIHAT.map(b => b.yt)).size, nhom: BAIHAT.every(b => NHOMH.some(g => g[0] === b.nh)), giong: A.every(b => ACC[b.acc]),
    tu: A.filter(b => b.tu.length !== 8 || b.nhai.length !== 2 || b.nhai.some(w => W(b).includes(w.toLowerCase())) || TULAC.some(w => W(b).includes(w.toLowerCase()))).map(b => b.n),
    mot: BAIHAT.every(b => b.s && /^\d+:\d\d$/.test(b.dai) && /^(A1|A2|B1|B2|C1)/.test(b.lv)),
    app: BHAPP.map(b => { const L = bhDong(b); return [b.id, L.length, L.every((x, i) => x.b > x.a && (!i || x.a >= L[i - 1].b - .001)), L.at(-1).b, b.am, bhCau(b).every(x => x[0] && x[1])] }),
    nay: !!bhNay()?.n, xv: BAIHAT.every(b => XVID.has('k-' + b.yt) && !KVID.has('k-' + b.yt)) } });
  ok('đủ 84 bài, không trùng, đúng nhóm, đúng giọng', r.so === 84 && r.ma === 84 && r.nhom && r.giong && r.mot, JSON.stringify(r));
  ok('mỗi bài 8 từ thật, 2 từ nhại không lẫn', !r.tu.length, r.tu.join(', '));
  ok('ba bài của app: câu nối nhau, không chồng', r.app.length === 3 && r.app.every(x => x[2] && x[5] && x[1] >= 12), JSON.stringify(r.app));
  ok('tệp nhạc có thật', r.app.every(x => fs.existsSync(path.join(GOC, x[4]))));
  ok('có bài hôm nay; bài hát mở được như video khác', r.nay && r.xv);
  ok('lời ba bài đã thu giọng Mỹ và Anh', ['us', 'uk'].every(a => ['bh-hello', 'bh-tet', 'bh-hoa', 'bh-tu'].every(k => fs.existsSync(path.join(GOC, 'audio', a, k + '.mp3')))));
  await S.stop();
};
T.trang = async () => {
  const S = await start({solo: 1}), p = await S.mk({w: 390, h: 844, now: '2027-01-01T08:00:00+07:00'}); await go(p, '#am-nhac'); await wf(p, '.nhd-nay');
  ok('ngày 1/1: bài hôm nay là Happy New Year', (await txt(p, '.nhd-nay')).includes('Happy New Year'));
  const n0 = await q(p, '.nhd-kho .nhd-the'); ok('đủ các nhóm bài', await q(p, '.nhd-kho .rail') === 9 && n0 === 84, n0);
  await c(p, '[data-act=loc][data-k=uk]'); const n1 = await q(p, '.nhd-kho .nhd-the'); ok('lọc giọng Anh thì bớt bài', n1 > 3 && n1 < n0, n1);
  ok('không tràn ngang', await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
  await go(p, '#am-nhac-hello'); await wf(p, '.nhd-b li'); ok('bài của app: ba bước, có lời để nghe từng câu', await q(p, '.nhd-b li') === 3 && await q(p, '.nhd-loi li') === 16);
  for (let i = 0; i < 6; i++) { await p.locator('.nhd-loi [data-act=nghe]').nth(i).click(); await p.waitForTimeout(60) }
  ok('nghe sáu câu là xong bước một', await q(p, '.nhd-b li.xong') === 1, await txt(p, '.nhd-b'));
  await go(p, '#am-nhac-' + AO); await wf(p, '.nhd-b li'); ok('bài trên YouTube: bước một sang phòng xem', await has(p, `.nhd-b a[href="#xem-k-${AO}"]`) && await q(p, '[data-pw]') >= 8);
  await S.stop();
};
T.bat = async () => {
  const S = await start({solo: 1}), p = await S.mk({w: 390, h: 844}); await go(p, '#bat-tu-hello'); await wf(p, '.nhd-o button');
  ok('mười hai ô', await q(p, '.nhd-o button') === 12); ok('chưa chạm thì chưa xem được kết quả', await p.locator('[data-act=xong]').isDisabled());
  const tu = await p.evaluate(() => { const b = bhBy('hello'); return {that: b.tu.map(x => x[0]), nhai: b.nhai} });
  for (const w of [...tu.that.slice(0, 6), tu.nhai[0]]) await p.locator(`.nhd-o [data-w="${w}"]`).click();
  await c(p, '[data-act=xong]'); await wf(p, '.nhd-kq'); const k = await txt(p, '.nhd-kq'); ok('chấm đúng: 6 trong 8, một từ nhầm', k.includes('6 trong 8') && k.includes('Có 1 từ'), k);
  ok('tô xanh đỏ', await q(p, '.nhd-o .dung') === 6 && await q(p, '.nhd-o .sai') === 1 && await q(p, '.nhd-o .sot') === 2);
  ok('ghi vào tiến độ', await p.evaluate(() => doc('prog', 'nhac').hello.b) === 6);
  const n = await q(p, '.nhd-ban [data-act=toi]'); ok('chỉ được chỗ có từ trong bài', n >= 6, n);
  await c(p, '[data-act=lai]'); ok('chơi lại từ đầu', await q(p, '.nhd-o [aria-pressed=true]') === 0);
  await S.stop();
};
T.hat = async () => {
  const S = await start({solo: 1}), p = await S.mk({w: 390, h: 844}); await go(p, '#hat-hello'); await wf(p, '.nhc .w');
  ok('nền tối, có câu đang hát và câu kế', await has(p, '.coi .nhk') && await has(p, '.phude .vi'));
  await p.evaluate(() => { tube.pause(); tube.toi(bhDong(bhBy('hello'))[1].a + 1.2) }); await p.waitForTimeout(350);
  const m = await p.evaluate(() => $$('.nhc i').map(e => parseFloat(e.style.backgroundSize) || 0)); ok('màu chạy dở câu: có âm đã hát, có âm chưa', m[0] === 100 && m.at(-1) < 100, m.join(' '));
  ok('chữ không tràn khung', await p.evaluate(() => { const o = $('.phude'); return o.scrollHeight <= o.clientHeight + 1 && o.scrollWidth <= o.clientWidth + 1 }));
  await c(p, '[data-act=kieu][data-k=lo]'); ok('Đục lỗ: che vài từ, không che hết', await p.evaluate(() => { const n = $$('.nhc .w').length, x = $$('.nhc .che').length; return x > 0 && x < n }));
  await p.evaluate(() => { tube.pause(); tube.toi(bhDong(bhBy('hello'))[2].a + .05) }); await p.waitForTimeout(250); await p.locator('.nhc .che:not(.mo1)').last().click();
  ok('chạm là hiện chữ, không mở bảng nghĩa', await has(p, '.nhc .che.mo1') && !await p.locator('#sheet[open]').count());
  await c(p, '[data-act=kieu][data-k=tat]'); ok('Thuộc lòng: chỉ còn chữ cái đầu', await p.evaluate(() => $$('.nhc .che.dau:not(.mo1) u').every(e => getComputedStyle(e).visibility === 'hidden') && $$('.nhc .che').length > 1));
  const v = await p.evaluate(() => { const o = $('.phude'), x = []; for (const id of ['hello', 'tet', 'hoa']) { const L = bhDong(bhBy(id)), f = karaDe(o, L, true, 'du'); for (const y of L) { f(y.a + .1); if (o.scrollHeight > o.clientHeight + 1) x.push(y.t) } } return x });
  ok('câu nào cũng vừa khung', !v.length, v.join('; '));
  await go(p, '#hat-' + AO); await p.waitForTimeout(200); ok('bài YouTube chưa có phụ đề: nói rõ cách hát', await p.locator('.nhd-khong').isVisible() && !await p.locator('.nhd-kieu').isVisible());
  await S.stop();
};
module.exports = T;
if (require.main === module) (async () => { for (const n of process.argv.slice(2).length ? process.argv.slice(2) : Object.keys(T)) { console.log('== ' + n); try { await T[n]() } catch (e) { F.T._bad++; console.log('  FAIL ngoại lệ', String(e.stack || e).split('\n').slice(0, 4).join(' ')) } } process.exit(F.T._bad ? 1 : 0) })();
