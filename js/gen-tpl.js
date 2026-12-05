/* LMS LKT – gen-tpl.js: BỘ MÁY “MẪU BÀI TOÁN” (v3.3)
 * Mỗi mẫu (trong gen-tpl-data.js) tự sinh 2–3 bộ sinh câu:
 *   • trả lời ngắn (A:)  • trắc nghiệm 4 phương án (A: + W: nhiễu theo lỗi sai thường gặp)
 *   • Đúng/Sai 4 ý cùng một tình huống (I: + ít nhất 4 dòng S:)
 * Cú pháp một mẫu:
 *   # môn|lớp|chương|Bài x.|mức|tiêu đề[|loại]      (loại: sa,mc,tf – mặc định theo dữ liệu có)
 *   V: a=2..9; b=0.5..3:0.5; c=[Tokyo/Nhật Bản,Paris/Pháp]; d=a*b      (c0,c1… là các trường của bộ)
 *   ?: điều kiện (biểu thức JS) – không thoả thì sinh lại
 *   Q: nội dung, chèn {=biểu thức} hoặc {=biểu thức|số chữ số thập phân}
 *   A: =biểu thức|chữ số|đơn vị     hoặc   A: văn bản {=…}  (đáp án chữ, nhiễu lấy ở W: hoặc @biến.trường)
 *   W: biểu thức; biểu thức; …      hoặc   W: văn bản || văn bản || …   hoặc   W: @c.1
 *   E: lời giải
 *   I: dẫn tình huống cho câu Đúng/Sai;  S: phát biểu có chỗ chấm điểm {#biểu thức|chữ số}  (hoặc S!: phát biểu luôn đúng / S?: luôn sai)
 * Giáo viên có thể thêm mẫu mới vào gen-tpl-data.js – hệ thống tự kiểm tra và sinh câu. */
'use strict';
const GEN_TPL = (() => {
  const HELP = { r: (x, d = 2) => Math.round(x * 10 ** d) / 10 ** d, sqrt: Math.sqrt, abs: Math.abs, pow: Math.pow, log: Math.log, log10: Math.log10, ln: Math.log, exp: Math.exp, floor: Math.floor, ceil: Math.ceil, round: Math.round, min: Math.min, max: Math.max, sin: x => Math.sin(x * Math.PI / 180), cos: x => Math.cos(x * Math.PI / 180), tan: x => Math.tan(x * Math.PI / 180), PI: Math.PI,
    gcd: (a, b) => { a = Math.abs(a); b = Math.abs(b); while (b) [a, b] = [b, a % b]; return a; }, C: (n, k) => { let r = 1; for (let i = 1; i <= k; i++) r = r * (n - k + i) / i; return Math.round(r); }, A: (n, k) => { let r = 1; for (let i = 0; i < k; i++) r *= n - i; return r; }, F: n => { let r = 1; for (let i = 2; i <= n; i++) r *= i; return r; },
    med: (...a) => { a = a.slice().sort((x, y) => x - y); const n = a.length; return n % 2 ? a[(n - 1) / 2] : (a[n / 2 - 1] + a[n / 2]) / 2; }, mean: (...a) => a.reduce((x, y) => x + y, 0) / a.length,
    sd: (...a) => { const m = a.reduce((x, y) => x + y, 0) / a.length; return Math.sqrt(a.reduce((x, y) => x + (y - m) ** 2, 0) / a.length); },
    sumr: (a, b, s = 1) => { let t = 0; for (let i = a; s > 0 ? i < b : i > b; i += s) t += i; return t; }, cntr: (a, b, s = 1) => { let t = 0; for (let i = a; s > 0 ? i < b : i > b; i += s) t++; return t; } };
  const HK = Object.keys(HELP), HV = HK.map(k => HELP[k]);
  const cache = {};
  const fn = (expr, names) => { const k = names.join(',') + '§' + expr; if (cache[k]) return cache[k]; const hk = HK.filter(x => !names.includes(x)); const f = new Function(...hk, ...names, '"use strict";return (' + expr + ');'); const hv = hk.map(x => HELP[x]); return (cache[k] = (...vals) => f(...hv, ...vals)); };
  const ev = (expr, sc) => { const n = Object.keys(sc); return fn(expr, n)(...n.map(x => sc[x])); };
  const num = v => (typeof v === 'number' ? v : (/^-?\d+(\.\d+)?$/.test(String(v).trim()) ? +v : v));
  const fmt = (x, d) => { if (typeof x !== 'number') return String(x); if (!isFinite(x)) return 'NaN'; let r; if (d == null) { if (Number.isInteger(x)) r = x; else if (Math.abs(x) >= 1000) r = Math.round(x * 10) / 10; else r = Math.round(+x.toPrecision(4) * 1e4) / 1e4; } else r = Math.round(x * 10 ** d) / 10 ** d; if (Object.is(r, -0)) r = 0; let s = d == null ? String(r) : r.toFixed(d); if (d == null && Math.abs(r) >= 1e15) s = String(r); return s.replace('.', ','); };
  const ROUND_TXT = ['hàng đơn vị', 'hàng phần mười', 'hàng phần trăm', 'hàng phần nghìn', 'hàng phần chục nghìn'];
  /* chuẩn hoá dấu trong công thức: x+-3 → x-3, x--3 → x+3, +1x → +x (không đụng tới kí hiệu ion ^-, ^+) */
  const signFix = b => b.replace(/(?<![\^_{])\+\s*-(?=\s*[\d.a-zA-Z(\\])/g, '-').replace(/(?<![\^_{])-\s*-(?=\s*[\d.a-zA-Z(\\])/g, '+').replace(/(?<![\^_{])-\s*\+(?=\s*[\d.a-zA-Z(\\])/g, '-').replace(/(?<![\^_{])\+\s*\+(?=\s*[\d.a-zA-Z(\\])/g, '+').replace(/([=+\-(]\s*)1([a-z])(?![a-zA-Z])/g, '$1$2').replace(/([(=]\s*)\+/g, '$1');
  const mathComma = s => String(s).replace(/(\$\$?)([^$]+)\1/g, (m, d, b) => d + signFix(b).replace(/(\d),(\d)/g, '$1{,}$2') + d);
  /* phân tích dữ liệu */
  function parse(s, src) {
    const out = []; let cur = null;
    String(src).split('\n').forEach(raw => { const l = raw.replace(/\s+$/, ''); if (!l.trim() || /^\s*\/\//.test(l)) return;
      if (/^#/.test(l)) { const [g, ci, lp, level, title, types] = l.slice(1).split('|').map(x => x.trim()); cur = { s, gs: g.split(',').map(Number), g: +g.split(',')[0], ci: +ci, lp, level: level || 'TH', title: title || 'Bài toán', types, V: [], Q: '', A: '', W: '', E: '', I: '', F: '', T: '', O: '', S: [], C: '' }; out.push(cur); return; }
      if (!cur) return; const m = l.match(/^\s*(V|Q|A|W|E|I|F|T|O|S|S!|S\?|\?):\s?(.*)$/); if (!m) { if (cur._last) cur[cur._last] += ' ' + l.trim(); return; }
      const [, k, v] = m; if (k === 'Q' && cur.Q && cur.A) { (cur.asks = cur.asks || []).push({ Q: cur.Q, A: cur.A, W: cur.W, E: cur.E }); cur.Q = ''; cur.A = ''; cur.W = ''; cur.E = ''; }
      if (k === 'V') cur.V.push(v); else if (k[0] === 'S') { cur.S.push({ t: v, f: k === 'S!' ? 1 : k === 'S?' ? -1 : 0 }); cur._last = null; return; } else if (k === '?') cur.C = v; else cur[k] = (cur[k] ? cur[k] + ' ' : '') + v; cur._last = k === 'V' || k === '?' ? null : k; });
    return out; }
  const splitTop = (s, sep) => { const r = []; let dep = 0, b = ''; for (let i = 0; i < s.length; i++) { const c = s[i]; if (c === '[' || c === '(') dep++; if (c === ']' || c === ')') dep--; if (c === sep && dep === 0) { r.push(b); b = ''; } else b += c; } r.push(b); return r.map(x => x.trim()).filter(Boolean); };
  function vars(t, T) { const sc = {}, lists = {};
    t.V.forEach(line => splitTop(line, ';').forEach(d => { const i = d.indexOf('='); const k = d.slice(0, i).trim(), e = d.slice(i + 1).trim();
      let m;
      if ((m = e.match(/^(-?[\d.]+)\.\.(-?[\d.]+)(?::([\d.]+))?$/))) { const a = +m[1], b = +m[2], st = m[3] ? +m[3] : 1; const n = Math.floor((b - a) / st + 1e-9); sc[k] = HELP.r(a + st * T.ri(0, n), 6); }
      else if (e[0] === '[' && e[e.length - 1] === ']') { const body = e.slice(1, -1); const items = body.includes('||') ? body.split('||').map(x => x.trim()).filter(Boolean) : splitTop(body, ','); lists[k] = items.map(x => x.split('/').map(y => num(y.trim()))); const it = T.pick(lists[k]); sc[k] = it[0]; it.forEach((v, j) => { sc[k + j] = v; }); sc['_' + k] = it; }
      else sc[k] = ev(e, sc); }));
    return { sc, lists }; }
  const fill = (s, sc) => mathComma(String(s || '').replace(/\{=([^{}]+?)(?:\|(\d))?\}/g, (m, e, d) => { try { return fmt(ev(e, sc), d == null ? undefined : +d); } catch (er) { return m; } }));
  function numAns(t, sc) { const [e, d, u] = t.A.slice(1).split('|').map(x => x.trim()); const v = ev(e, sc); let dd = d === '' || d == null ? null : +d, auto = null; if (dd == null && typeof v === 'number' && isFinite(v) && !Number.isInteger(v)) { const s = fmt(v); const k = (s.split(',')[1] || '').length; if (Math.abs(parseFloat(s.replace(',', '.')) - v) > 1e-9) { dd = Math.abs(v) >= 1 ? Math.min(k, 2) : Math.min(k, 4); auto = ROUND_TXT[dd]; } } return { v, d: dd, u: u || '', auto }; }
  const show = (v, d, u) => fmt(v, d == null ? undefined : d) + (u ? ' ' + u : '');
  function autoWrong(T, v, d) { const st = d == null ? (Number.isInteger(v) ? 1 : 0.1) : 10 ** -d; const k = Math.max(st, Math.abs(v) * T.pick([0.1, 0.15, 0.2, 0.25])); const c = [v * 2, v / 2, v + k, v - k, v + 2 * k, v * 1.5, v * 10, v / 10].map(x => HELP.r(x, d == null ? 4 : d)); return T.shuf(c).filter(x => !(v > 0 && x <= 0)); }
  function build(t, T, kind) {
    for (let tries = 0; tries < 30; tries++) { const { sc, lists } = vars(t, T); if (t.C && !ev(t.C, sc)) continue;
      const base = { lesson: t.lp, explain: fill(t.E, sc) }; if (t.F) { const f = fill(t.F, sc); base.figure = /^code:/.test(f) && typeof GEN !== 'undefined' ? GEN.SVG.code(f.slice(5).split(' ¶ ')) : f; }
      if (kind === 'seq' || kind === 'early') { const mm = t.O.match(/^@(\w+)\.(\d+)$/); const L = lists[mm[1]], fi = +mm[2]; let four; let g = 0; do { four = T.sample(L, 4); g++; } while (new Set(four.map(x => x[fi])).size < 4 && g < 50); if (new Set(four.map(x => x[fi])).size < 4) return null;
        const sorted = four.slice().sort((p, q) => p[fi] - q[fi]); const exp = sorted.map(x => `${x[0]} (${x[fi]})`).join(' → ');
        if (kind === 'seq') { const ord = sorted.map(x => four.indexOf(x) + 1).join(''); return { lesson: t.lp, content: 'Hãy sắp xếp các sự kiện sau theo đúng trình tự thời gian (ghi dãy 4 số, ví dụ 2134):<br>' + four.map((x, i) => `${i + 1}. ${x[0]}.`).join('<br>'), answer: ord, explain: exp }; }
        const late = T.rnd() < 0.5; const r0 = late ? sorted[3] : sorted[0]; return { lesson: t.lp, content: `Sự kiện nào sau đây diễn ra ${late ? 'muộn' : 'sớm'} nhất?`, ...T.mcq(String(r0[0]), four.filter(x => x !== r0).map(x => String(x[0]))), explain: exp }; }
      if (kind === 'tt') { const mm = t.W.match(/^@(\w+)\.(\d+)$/); const vn = mm[1], fi = +mm[2]; const L = lists[vn]; if (!L || L.length < 5) return null; const four = T.sample(L, 4); const ans = [];
        const st = four.map(tp => { let truth = T.rnd() < 0.5; let use = tp.slice(); if (!truth) { const alt = T.shuf(L.filter(x => fmt(x[fi]) !== fmt(tp[fi])))[0]; if (!alt) truth = true; else use[fi] = alt[fi]; } ans.push(truth); const sc2 = { ...sc, [vn]: use[0], ['_' + vn]: use }; use.forEach((v, j) => { sc2[vn + j] = v; }); return fill(t.T, sc2); });
        return { lesson: t.lp, content: t.I ? fill(t.I, sc) : 'Xét tính đúng, sai của các nhận định sau:', statements: st, answer: ans, explain: four.map((tp, i) => { const sc2 = { ...sc, [vn]: tp[0] }; tp.forEach((v, j) => { sc2[vn + j] = v; }); return `${'abcd'[i]}) ${ans[i] ? 'Đúng' : 'Sai'} – ${fill(t.T, sc2)}`; }).join('<br>') }; }
      if (kind === 'tf') { const ss = T.sample(t.S, 4); const ans = []; const st = ss.map(o => { let truth = o.f === 1 ? true : o.f === -1 ? false : T.rnd() < 0.55; let txt = o.t;
          const m = txt.match(/\{#([^{}|]+)(?:\|(\d))?\}/); if (m) { const v = ev(m[1], sc), d = m[2] == null ? null : +m[2]; let shown = v; if (!truth) { const w = autoWrong(T, v, d).find(x => fmt(x, d == null ? undefined : d) !== fmt(v, d == null ? undefined : d)); if (w == null) truth = true; else shown = w; } txt = txt.replace(m[0], fmt(shown, d == null ? undefined : d)); } else if (o.f === 0) truth = true;
          ans.push(truth); return fill(txt, sc); });
        if (st.some(x => /NaN|undefined|Infinity/.test(x))) continue;
        return { ...base, content: fill(t.I || t.Q, sc), statements: st, answer: ans, explain: base.explain + (t.S.length ? '' : '') }; }
      let content = fill(t.Q, sc); if (/NaN|Infinity|undefined/.test(content)) continue;
      if (t.A[0] === '=') { const { v, d, u, auto } = numAns(t, sc); if (typeof v === 'number' && !isFinite(v)) continue; if (auto && !/làm tròn/i.test(content)) content += ` (làm tròn kết quả đến ${auto})`;
        if (kind === 'sa') return { ...base, content, answer: fmt(v, d == null ? undefined : d) + '' };
        let wr = t.W ? splitTop(t.W, ';').map(e => { try { return ev(e, sc); } catch (er) { return null; } }).filter(x => typeof x === 'number' && isFinite(x) && !(v > 0 && x < 0)).map(x => HELP.r(x, d == null ? 4 : d)) : [];
        wr = wr.concat(autoWrong(T, v, d)); const rs = show(v, d, u); const z = show(0, d, u); const opts = [...new Set(wr.map(x => show(x, d, u)))].filter(x => x !== rs && (rs === z || x !== z));
        if (opts.length < 3) continue; return { ...base, content, ...T.mcq(rs, opts.slice(0, 3)) }; }
      /* đáp án chữ */
      const right = fill(t.A, sc); let wr;
      const mm = t.W.match(/^@(\w+)\.(\d+)$/); if (mm) { const L = lists[mm[1]] || []; const cur = sc['_' + mm[1]]; wr = [...new Set(L.filter(x => x !== cur).map(x => fmt(x[+mm[2]])))].filter(x => x !== right); wr = T.sample(wr, 3); }
      else wr = T.sample(t.W.split('||').map(x => fill(x.trim(), sc)).filter(x => x && x !== right), 3);
      if (kind === 'sa') return { ...base, content, answer: right };
      if (new Set(wr).size < 3) continue; return { ...base, content, ...T.mcq(right, wr) }; }
    return null; }
  const LIST = []; const DATA = typeof GEN_TPL_DATA !== 'undefined' ? GEN_TPL_DATA : {};
  for (const s in DATA) parse(s, DATA[s]).forEach(t => t.gs.forEach(g => LIST.push({ ...t, g })));
  function register(R) { let n = 0;
    const EXP = []; LIST.forEach(t => { if (t.asks) { t.asks.forEach((q, j) => EXP.push({ ...t, ...q, E: q.E || t.E, S: j ? [] : t.S, T: j ? '' : t.T, O: j ? '' : t.O, asks: null })); EXP.push({ ...t, S: [], T: '', O: '', asks: null }); } else EXP.push(t); });
    EXP.forEach((t, i) => { const id = `t:${t.s}:${t.g}:${i}`; const want = t.types ? t.types.split(',').map(x => x.trim()) : null; const meta = { s: t.s, g: t.g, ci: t.ci, lp: t.lp, title: t.title, tpl: true };
      const numA = t.A && t.A[0] === '=';
      if (t.A && numA && (!want || want.includes('sa'))) { R[id + ':sa'] = { id: id + ':sa', ...meta, type: 'short', level: t.level, make: T => build(t, T, 'sa') }; n++; }
      if (t.A && (!want || want.includes('mc'))) { R[id + ':mc'] = { id: id + ':mc', ...meta, type: 'mcq', level: t.level, make: T => build(t, T, 'mc') }; n++; }
      if (t.O) { R[id + ':seq'] = { id: id + ':seq', ...meta, type: 'short', level: 'TH', title: t.title + ' – sắp xếp trình tự', make: T => build(t, T, 'seq') }; R[id + ':early'] = { id: id + ':early', ...meta, type: 'mcq', level: 'TH', title: t.title + ' – sớm nhất/muộn nhất', make: T => build(t, T, 'early') }; n += 2; }
      if (t.T && /^@\w+\.\d+$/.test(t.W)) { R[id + ':tt'] = { id: id + ':tt', ...meta, type: 'tf', level: t.level === 'NB' ? 'TH' : t.level, title: t.title + ' (Đúng/Sai)', make: T => build(t, T, 'tt') }; n++; }
      if (t.S.length >= 4 && (!want || want.includes('tf'))) { R[id + ':tf'] = { id: id + ':tf', ...meta, type: 'tf', level: t.level === 'NB' ? 'TH' : t.level, title: t.title + ' (Đúng/Sai)', make: T => build(t, T, 'tf') }; n++; } });
    return n; }
  return { LIST, parse, register, fmt };
})();
if (typeof GEN !== 'undefined') GEN_TPL.register(GEN.R);
