/* LMS LKT – export-pro.js (v3.3): XUẤT TRÌNH CHIẾU HTML, BEAMER, LaTeX ex_test ĐẦY ĐỦ, CHUYÊN ĐỀ
 * Dữ liệu vào chung: sections = [{ title, theory?(html), items:[{ q, no, type, perm, ex?(ví dụ mẫu) }] }] */
'use strict';
const XPro = (() => {
  const L = ['A', 'B', 'C', 'D'];
  const T = s => Exam.texText(s);
  const subjColor = s => (SUBJECTS[s] || {}).color || '#4f46e5';
  const optOrder = it => (it.perm && it.perm.length ? it.perm : [0, 1, 2, 3]);
  /* Chuyển một đề thi thành các phần */
  function fromExam(ex, variant) { const items = Exam.items(ex, variant); const g = groupBy(items, it => it.type); const out = [];
    PART_ORDER.filter(x => g[x]).forEach((x, pi) => out.push({ title: PART_TITLE[x](g[x].length).replace(/^PHẦN [IV]+/, 'PHẦN ' + ROMAN[pi]), items: g[x] }));
    return out; }
  const ansText = it => { const q = it.q; if (q.type === 'mcq') return L[optOrder(it).indexOf(q.answer)] || ''; if (q.type === 'tf') return optOrder(it).slice(0, 4).map(i => q.answer[i] ? 'Đ' : 'S').join(' '); return String(q.answer ?? ''); };

  /* ================= 1. TRÌNH CHIẾU HTML (một tệp, mở bằng trình duyệt) ================= */
  function slidesHtml({ title, sub = '', sections, subject = 'toan', withSol = true, author = (typeof CFG !== 'undefined' ? CFG.author : ''), katexCss = '' }) {
    const C = subjColor(subject); const slides = [];
    slides.push(`<section class="s cover"><div class="badge">${esc(subjName(subject))}</div><h1>${esc(title)}</h1><p class="sub">${esc(sub)}</p><p class="au">${esc(author)}</p><p class="hint">Bấm → hoặc Space để chuyển • F: toàn màn hình • A: hiện/ẩn đáp án</p></section>`);
    sections.forEach(sec => {
      slides.push(`<section class="s part"><h2>${esc(sec.title)}</h2>${sec.theory ? `<div class="theory">${sec.theory}</div>` : ''}</section>`);
      sec.items.forEach(it => { const q = it.q; const fig = q.figure ? `<div class="fig">${Fig.render(q.figure)}</div>` : ''; let body = '';
        if (q.type === 'mcq') body = `<div class="opts ${(q.options || []).some(o => String(o).replace(/\$[^$]*\$/g, 'xxxx').length > 38) ? 'one' : ''}">${optOrder(it).map((oi, k) => `<div class="opt ${oi === q.answer ? 'ok' : ''}"><b>${L[k]}.</b> ${q.options[oi]}</div>`).join('')}</div>`;
        else if (q.type === 'tf') body = `<div class="tf">${optOrder(it).map((si, k) => `<div class="row"><b>${'abcd'[k]})</b><span>${q.statements[si]}</span><em class="ans">${q.answer[si] ? 'Đúng' : 'Sai'}</em></div>`).join('')}</div>`;
        else if (q.type === 'short') body = `<div class="sa">Đáp số: <span class="ans">${esc(q.answer)}</span></div>`;
        else body = `<div class="sa ans">${String(q.answer || '').replace(/\n/g, '<br>')}</div>`;
        const sol = withSol && q.explain ? `<div class="sol ans"><b>Lời giải.</b> ${q.explain}</div>` : '';
        slides.push(`<section class="s q" data-ans="${esc(ansText(it))}"><div class="qh"><span class="no">${it.ex ? 'Ví dụ' : 'Câu'} ${it.no}</span><span class="lv">${LV_NAME[q.level] || q.level || ''}</span><span class="tp">${esc(q.lesson || q.topic || '')}</span><span class="tm" title="Đếm giờ">⏱ <b>00:00</b></span></div><div class="qb">${String(q.content).replace(/\n/g, '<br>')}</div>${fig}${body}${sol}</section>`); }); });
    slides.push(`<section class="s cover end"><h1>Cảm ơn các em!</h1><p class="sub">${esc(title)}</p></section>`);
    const css = `:root{--c:${C}}*{box-sizing:border-box}html,body{margin:0;height:100%;background:#0b1020;font-family:"Be Vietnam Pro","Segoe UI",Arial,sans-serif;color:#0f172a}
.deck{position:fixed;inset:0;display:flex;align-items:center;justify-content:center}.s{display:none;width:min(96vw,170vh);height:min(54vw,92vh);background:linear-gradient(180deg,#fff,#f8fafc);border-radius:22px;box-shadow:0 30px 80px rgba(0,0,0,.45);padding:3.2vh 4vw;overflow:auto;position:relative;font-size:min(2.15vw,3.6vh);line-height:1.45}
.s.on{display:block;animation:in .35s ease}@keyframes in{from{opacity:0;transform:translateY(12px)}to{opacity:1;transform:none}}
.s::before{content:"";position:absolute;left:0;top:0;right:0;height:9px;background:linear-gradient(90deg,var(--c),#f59e0b);border-radius:22px 22px 0 0}
.cover{display:none;text-align:center;background:radial-gradient(circle at 20% 15%,color-mix(in srgb,var(--c) 18%,#fff),#fff 55%)}.cover.on{display:flex;flex-direction:column;justify-content:center}
.cover h1{font-size:2.3em;margin:.3em 0;color:var(--c)}.cover .sub{font-size:1.1em;color:#334155}.cover .au{color:#64748b}.cover .hint{position:absolute;bottom:3vh;left:0;right:0;color:#94a3b8;font-size:.62em}
.badge{display:inline-block;margin:0 auto;padding:.25em .9em;border-radius:99px;background:var(--c);color:#fff;font-weight:700;font-size:.8em}
.part h2{color:var(--c);font-size:1.5em;border-left:8px solid var(--c);padding-left:.5em}.theory{font-size:.82em}.theory .th-box{border:1.5px solid color-mix(in srgb,var(--c) 40%,#fff);background:color-mix(in srgb,var(--c) 6%,#fff);border-radius:12px;padding:.5em .9em;margin:.5em 0}
.qh{display:flex;gap:.6em;align-items:center;margin-bottom:.5em;font-size:.72em}.qh .no{background:var(--c);color:#fff;font-weight:800;padding:.2em .8em;border-radius:99px;font-size:1.25em}.qh .lv{background:#fef3c7;color:#92400e;padding:.15em .6em;border-radius:99px}.qh .tp{color:#64748b;flex:1}.qh .tm{color:#334155}
.qb{font-size:1.05em;margin:.3em 0 .6em}.fig{text-align:center;margin:.4em 0}.fig svg,.fig img{max-height:34vh;max-width:100%;height:auto}
.opts{display:grid;grid-template-columns:1fr 1fr;gap:.5em .9em}.opts.one{grid-template-columns:1fr}.opt{padding:.45em .8em;border:2px solid #e2e8f0;border-radius:14px;background:#fff;transition:.3s}.opt b{color:var(--c)}
.show .opt.ok{border-color:#16a34a;background:#dcfce7;box-shadow:0 0 0 4px rgba(22,163,74,.15)}
.tf .row{display:flex;gap:.6em;align-items:flex-start;padding:.35em .5em;border-bottom:1px dashed #e2e8f0}.tf .row span{flex:1}.tf b{color:var(--c)}
.ans{visibility:hidden}.show .ans{visibility:visible;animation:in .3s}.tf .ans{font-style:normal;font-weight:700;color:#16a34a}.sa{margin-top:.6em;font-size:1.05em}.sa .ans{color:#16a34a;font-weight:800;font-size:1.2em}
.sol{margin-top:.8em;padding:.6em .9em;border-left:6px solid var(--c);background:color-mix(in srgb,var(--c) 6%,#fff);border-radius:0 12px 12px 0;font-size:.85em}
.bar{position:fixed;left:0;bottom:0;height:5px;background:linear-gradient(90deg,var(--c),#f59e0b);transition:width .3s}
.nav{position:fixed;right:14px;bottom:14px;display:flex;gap:6px;z-index:5}.nav button{border:0;border-radius:10px;padding:8px 12px;background:rgba(255,255,255,.14);color:#fff;font-size:15px;cursor:pointer}.nav button:hover{background:rgba(255,255,255,.28)}.nav span{color:#cbd5e1;align-self:center;font-size:13px;padding:0 6px}
@media print{body{background:#fff}.deck{position:static;display:block}.s{display:block!important;page-break-after:always;box-shadow:none;width:100%;height:auto}.ans{visibility:visible}.nav,.bar{display:none}}`;
    const js = `const S=[...document.querySelectorAll('.s')];let i=0,t0=Date.now();const bar=document.querySelector('.bar'),pg=document.getElementById('pg');
function go(k){S[i].classList.remove('on');i=Math.max(0,Math.min(S.length-1,k));S[i].classList.add('on');bar.style.width=(100*(i+1)/S.length)+'%';pg.textContent=(i+1)+' / '+S.length;t0=Date.now();location.hash=i+1}
function next(){ if(S[i].classList.contains('q')&&!S[i].classList.contains('show')){S[i].classList.add('show');return;} go(i+1)}
document.addEventListener('keydown',e=>{if(['ArrowRight','PageDown',' ','Enter'].includes(e.key)){e.preventDefault();next()} if(['ArrowLeft','PageUp'].includes(e.key))go(i-1); if(e.key==='a'||e.key==='A')S[i].classList.toggle('show'); if(e.key==='f'||e.key==='F'){document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()} if(e.key==='Home')go(0); if(e.key==='End')go(S.length-1)});
document.getElementById('bP').onclick=()=>go(i-1);document.getElementById('bN').onclick=next;document.getElementById('bA').onclick=()=>S[i].classList.toggle('show');document.getElementById('bF').onclick=()=>document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();
setInterval(()=>{const el=S[i].querySelector('.tm b');if(el){const s=Math.floor((Date.now()-t0)/1000);el.textContent=String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0')}},500);
let x0=null;document.addEventListener('touchstart',e=>x0=e.touches[0].clientX);document.addEventListener('touchend',e=>{if(x0==null)return;const d=e.changedTouches[0].clientX-x0;if(d<-40)next();if(d>40)go(i-1);x0=null});
go((+location.hash.slice(1)||1)-1);
window.addEventListener('load',()=>{if(window.renderMathInElement)renderMathInElement(document.body,{delimiters:[{left:'$$',right:'$$',display:true},{left:'$',right:'$',display:false}],throwOnError:false})});`;
    let deck = slides.join('\n'); if (typeof katex !== 'undefined') deck = deck.replace(/\$\$([^$]+)\$\$|\$([^$]+)\$/g, (m, d, i) => { try { return katex.renderToString(d || i, { displayMode: !!d, throwOnError: false, strict: false }); } catch (e) { return m; } });
    return `<!DOCTYPE html><html lang="vi"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${esc(title)}</title>
${katexCss ? `<style>${katexCss}</style>` : '<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.css">'}<script defer src="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.js"></script><script defer src="https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/contrib/auto-render.min.js"></script>
<style>${css}</style></head><body><div class="deck">${deck}</div><div class="bar"></div><div class="nav"><button id="bP" title="Trước">◀</button><button id="bA" title="Đáp án (A)">💡</button><button id="bN" title="Tiếp (→)">▶</button><button id="bF" title="Toàn màn hình (F)">⛶</button><span id="pg"></span></div><script>${js}<\/script></body></html>`; }

  /* ================= 2. BEAMER (.tex + hình) ================= */
  const hex = c => String(c || '#4f46e5').replace('#', '').toUpperCase();
  function beamer({ title, sub = '', sections, subject = 'toan', withSol = true, author = (typeof CFG !== 'undefined' ? CFG.author : '') }) {
    const imgs = []; const fig = q => { if (!q.figure) return ''; const n = `hinh/b${imgs.length + 1}.png`; imgs.push({ name: n, svg: Fig.render(q.figure) }); return `\n\\begin{center}\\includegraphics[height=0.36\\textheight,keepaspectratio]{${n}}\\end{center}`; };
    let t = `%% Bài trình chiếu Beamer xuất từ LMS LKT – ${T(author)}\n%% Biên dịch bằng pdfLaTeX (hoặc XeLaTeX) – cần gói vietnam (vntex)\n\\documentclass[aspectratio=169,12pt]{beamer}\n\\usepackage[utf8]{vietnam}\n\\usepackage{amsmath,amssymb,graphicx,tikz}\n\\usetheme{Madrid}\n\\definecolor{lkt}{HTML}{${hex(subjColor(subject))}}\n\\definecolor{lktacc}{HTML}{F59E0B}\n\\usecolortheme[named=lkt]{structure}\n\\setbeamercolor{alerted text}{fg=green!50!black}\n\\setbeamertemplate{navigation symbols}{}\n\\title{${T(title)}}\n\\subtitle{${T(sub)}}\n\\author{${T(author)}}\n\\institute{Môn ${T(subjName(subject))}}\n\\date{\\today}\n\\begin{document}\n\\begin{frame}\\titlepage\\end{frame}\n`;
    sections.forEach(sec => { t += `\n\\section{${T(sec.title).slice(0, 80)}}\n\\begin{frame}{${T(sec.title)}}\n${sec.theory ? theoryTex(sec.theory) : '\\centering\\Large ' + T(sec.title)}\n\\end{frame}\n`;
      sec.items.forEach(it => { const q = it.q; t += `\\begin{frame}[t]{${it.ex ? 'Ví dụ' : 'Câu'} ${it.no}}\n${T(q.content)}${fig(q)}\n`;
        if (q.type === 'mcq') { const cell = k => { const oi = optOrder(it)[k]; return `\\textbf{\\color{lkt}${L[k]}.} ${oi === q.answer ? `\\alert<2->{${T(q.options[oi])}}` : T(q.options[oi])}`; }; t += `\n\\medskip\\noindent\\begin{tabular}{@{}p{0.47\\textwidth}p{0.47\\textwidth}@{}}\n${cell(0)} & ${cell(1)}\\\\[4pt]\n${cell(2)} & ${cell(3)}\n\\end{tabular}\n`; }
        else if (q.type === 'tf') t += `\\begin{itemize}\n` + optOrder(it).map((si, k) => `\\item[\\textbf{${'abcd'[k]})}] ${T(q.statements[si])} \\uncover<2->{\\alert{(${q.answer[si] ? 'Đúng' : 'Sai'})}}`).join('\n') + `\n\\end{itemize}\n`;
        else t += `\n\\pause\\medskip\\alert{Đáp án: ${T(q.type === 'essay' ? 'xem hướng dẫn chấm' : q.answer)}}\n`;
        if (q.type === 'mcq' || q.type === 'tf') t += `\\pause\n`;
        t += `\\end{frame}\n`;
        if (withSol && (q.explain || q.type === 'essay')) t += `\\begin{frame}[t]{Lời giải – ${it.ex ? 'Ví dụ' : 'Câu'} ${it.no}}\n${T(q.explain || q.answer)}\n\\end{frame}\n`; }); });
    t += `\\begin{frame}\\centering\\Huge\\color{lkt} Cảm ơn các em!\\end{frame}\n\\end{document}\n`;
    return { tex: t, imgs }; }
  function theoryTex(h) { return T(String(h).replace(/<div class="th-box[^"]*">/g, '\\par\\noindent\\fbox{\\parbox{0.96\\linewidth}{').replace(/<\/div>/g, '}}\\par\\smallskip ').replace(/<ul>/g, '\\begin{itemize}').replace(/<\/ul>/g, '\\end{itemize}').replace(/<li>/g, '\\item ').replace(/<\/li>/g, '')); }

  /* ================= 3. LaTeX ex_test đầy đủ (chuyên đề / đề cương / đề) ================= */
  function exTexDoc({ title, sub = '', sections, subject = 'toan', grade = '', withSol = true, header }) {
    const imgs = []; const H = header || Exam.header({}); const fig = q => { if (!q.figure) return ''; const n = `hinh/h${imgs.length + 1}.png`; imgs.push({ name: n, svg: Fig.render(q.figure) }); return `\n\\begin{center}\\includegraphics[width=0.42\\linewidth]{${n}}\\end{center}`; };
    let t = `%% Tài liệu xuất từ LMS LKT – ${T(H.truong || '')} – Tác giả: ${T(typeof CFG !== 'undefined' ? CFG.author : '')}\n%% Biên dịch bằng pdfLaTeX/XeLaTeX; cần gói ex_test (hỗ trợ \\choice, \\choiceTF, \\shortans, \\loigiai).\n\\documentclass[12pt,a4paper]{article}\n\\usepackage[utf8]{vietnam}\n\\usepackage{amsmath,amssymb,graphicx,tikz,xcolor}\n\\usepackage[top=1.5cm,bottom=1.5cm,left=2cm,right=1.5cm]{geometry}\n\\usepackage[${withSol ? 'loigiai' : 'dethi'}]{ex_test}\n\\definecolor{lkt}{HTML}{${hex(subjColor(subject))}}\n\\renewcommand{\\thesection}{\\Roman{section}}\n\\begin{document}\n`;
    t += `\\begin{center}{\\large\\textbf{${T(H.truong || '')}}}\\\\[4pt]{\\LARGE\\bfseries\\color{lkt} ${T(title)}}\\\\[4pt]\\textbf{Môn ${T(subjName(subject))}${grade ? ' -- Lớp ' + grade : ''}}${sub ? '\\\\ \\textit{' + T(sub) + '}' : ''}\\end{center}\n\\vspace{6pt}\n`;
    sections.forEach(sec => { t += `\n\\section*{\\color{lkt}${T(sec.title)}}\n`; if (sec.theory) t += `\\subsection*{Tóm tắt lí thuyết}\n${theoryTex(sec.theory)}\n`;
      let lastEx = null; sec.items.forEach(it => { const q = it.q; if (lastEx !== !!it.ex && sec.items.some(x => x.ex)) { t += `\\subsection*{${it.ex ? 'Ví dụ mẫu' : 'Bài tập tự luyện'}}\n`; lastEx = !!it.ex; }
        t += `\\begin{ex}%[${T(subjName(q.subject))} ${q.grade}][${q.level}][${T(q.lesson || q.topic || '')}]\n${T(q.content)}${fig(q)}\n`;
        if (q.type === 'mcq') t += `\\choice\n` + optOrder(it).map(oi => `{${oi === q.answer ? '\\True ' : ''}${T(q.options[oi])}}`).join('\n') + '\n';
        else if (q.type === 'tf') t += `\\choiceTF\n` + optOrder(it).map(si => `{${q.answer[si] ? '\\True ' : ''}${T(q.statements[si])}}`).join('\n') + '\n';
        else if (q.type === 'short') t += `\\shortans{${T(q.answer)}}\n`;
        if (withSol || it.ex) t += `\\loigiai{${T(q.explain || (q.type === 'essay' ? q.answer : ''))}}\n`;
        t += `\\end{ex}\n\n`; }); });
    t += `\\end{document}\n`; return { tex: t, imgs }; }

  /* ================= Đóng gói zip + tải ================= */
  async function zipTex(name, r, readme) { const files = [{ name: name + '.tex', data: r.tex }]; for (const im of r.imgs) { const p = await svgToPng(im.svg, 3); if (p) files.push({ name: im.name, data: b64ToBytes(p.data) }); }
    if (readme) files.push({ name: 'DOC_TRUOC.txt', data: readme }); download(name + '.zip', makeZip(files)); }
  const README_EX = 'Biên dịch file .tex bằng pdfLaTeX hoặc XeLaTeX (TeX Live/MiKTeX).\nCần gói vietnam (vntex) và gói ex_test (có \\choice, \\choiceTF, \\shortans, \\loigiai).\nThư mục hinh/ chứa hình minh hoạ (giữ nguyên cấu trúc thư mục).\n';
  const README_BM = 'Biên dịch file .tex bằng pdfLaTeX (2 lần) để có bài trình chiếu PDF dạng Beamer (tỉ lệ 16:9).\nĐáp án hiện ở bước bấm thứ hai của mỗi khung (\\pause / \\alert<2->).\n';
  return {
    fromExam, slidesHtml, beamer, exTexDoc,
    async downloadSlides(name, o) { let katexCss = ''; try { const r = await fetch('assets/vendor/katex/katex.min.css'); katexCss = (await r.text()).replace(/url\(fonts\//g, 'url(https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/fonts/'); } catch (e) {} o = { ...o, katexCss }; download(name + '_trinhchieu.html', slidesHtml(o), 'text/html'); toast('Đã tải bài trình chiếu HTML – mở bằng trình duyệt, bấm F để toàn màn hình', 'ok'); },
    async downloadBeamer(name, o) { await zipTex(name + '_beamer', beamer(o), README_BM); toast('Đã xuất Beamer (.zip)', 'ok'); },
    async downloadExTex(name, o) { await zipTex(name + '_ex_test', exTexDoc(o), README_EX); toast('Đã xuất LaTeX ex_test (.zip)', 'ok'); }
  };
})();
