// Build tĩnh: src/*.mjs -> index.html
import { writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import * as C from './src/content.mjs';

const __dirname = dirname(fileURLToPath(import.meta.url));

const esc = (s = '') =>
  String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
// In đậm nhẹ bằng **...**
const inline = (s = '') => esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');

const TOTAL = C.allModules.length;
const anchorOf = (id) => `bai-${String(id).replace(/\./g, '-')}`;
const isLight = (hex) => {
  const n = parseInt(hex.slice(1), 16);
  const r = (n >> 16) & 255;
  const g = (n >> 8) & 255;
  const b = n & 255;
  return 0.299 * r + 0.587 * g + 0.114 * b > 128;
};
const styleVars = (lv) =>
  `--lv:${lv.color};--lv-soft:${lv.soft};--lv-ink:${lv.ink};--lv-on:${isLight(lv.color) ? '#17332F' : '#FFFDF7'}`;

/* ---------------------------------- SVG ---------------------------------- */

function miniLogo() {
  const cols = ['#E4573D', '#E89B1C', '#6E9B3A', '#2E8B8B', '#3D6FB4', '#7A4E8C'];
  return `<svg viewBox="0 0 48 48" width="40" height="40" aria-hidden="true" focusable="false">
    <rect x="4" y="4" width="40" height="40" rx="13" fill="#FFFDF7" stroke="#17332F" stroke-width="3"/>
    ${cols.map((c, i) => `<rect x="${12 + i * 0.2}" y="${32 - i * 4}" width="${24 - i * 2.4}" height="4.6" rx="2.3" fill="${c}" stroke="#17332F" stroke-width="1.6"/>`).join('')}
    <circle cx="24" cy="9.6" r="3.6" fill="#FFFDF7" stroke="#17332F" stroke-width="2"/>
  </svg>`;
}

function stackerSvg() {
  const rings = [
    { cy: 432, rx: 172, ry: 56, c: '#E4573D' },
    { cy: 394, rx: 148, ry: 48, c: '#E89B1C' },
    { cy: 358, rx: 124, ry: 41, c: '#6E9B3A' },
    { cy: 324, rx: 100, ry: 34, c: '#2E8B8B' },
    { cy: 292, rx: 78, ry: 27, c: '#3D6FB4' },
    { cy: 262, rx: 56, ry: 21, c: '#7A4E8C' },
  ];
  const spark = (x, y, s, c) =>
    `<path class="spark" d="M ${x} ${y - 12 * s} L ${x + 3.2 * s} ${y - 3.2 * s} L ${x + 12 * s} ${y} L ${x + 3.2 * s} ${y + 3.2 * s} L ${x} ${y + 12 * s} L ${x - 3.2 * s} ${y + 3.2 * s} L ${x - 12 * s} ${y} L ${x - 3.2 * s} ${y - 3.2 * s} Z" fill="${c}" stroke="#17332F" stroke-width="3.5" stroke-linejoin="round"/>`;
  return `<svg class="stacker" viewBox="0 0 520 560" role="img" aria-label="Tháp vòng xếp hình 6 màu tượng trưng cho 6 chặng học từ nền tảng đến nâng cao">
    <ellipse cx="260" cy="534" rx="196" ry="16" fill="#17332F" opacity=".13"/>
    <rect x="96" y="476" width="328" height="52" rx="25" fill="#0F4C48" stroke="#17332F" stroke-width="5"/>
    <rect x="128" y="492" width="120" height="9" rx="4.5" fill="#FFFDF7" opacity=".28"/>
    <rect x="250" y="176" width="20" height="330" rx="10" fill="#17332F"/>
    ${rings
      .map(
        (r, i) => `<g class="ring ring-${i}" style="animation-delay:${0.08 + i * 0.11}s">
        <ellipse cx="260" cy="${r.cy}" rx="${r.rx}" ry="${r.ry}" fill="none" stroke="#17332F" stroke-width="42"/>
        <ellipse cx="260" cy="${r.cy}" rx="${r.rx}" ry="${r.ry}" fill="none" stroke="${r.c}" stroke-width="31"/>
        <path d="M ${260 - r.rx * 0.72} ${r.cy - r.ry * 0.42} Q ${260 - r.rx * 0.45} ${r.cy - r.ry * 0.78} ${260 - r.rx * 0.12} ${r.cy - r.ry * 0.8}" fill="none" stroke="#FFFDF7" stroke-width="6" stroke-linecap="round" opacity=".55"/>
      </g>`
      )
      .join('')}
    <g class="ring ring-top" style="animation-delay:.78s">
      <circle cx="260" cy="160" r="11" fill="#E89B1C" stroke="#17332F" stroke-width="5"/>
      <circle cx="260" cy="190" r="34" fill="#FFFDF7" stroke="#17332F" stroke-width="5"/>
      <circle cx="248" cy="184" r="4" fill="#17332F"/>
      <circle cx="272" cy="184" r="4" fill="#17332F"/>
      <path d="M246 196 Q260 209 274 196" fill="none" stroke="#17332F" stroke-width="5" stroke-linecap="round"/>
    </g>
    ${spark(66, 118, 1.1, '#E89B1C')}
    ${spark(450, 86, 0.9, '#3D6FB4')}
    ${spark(468, 248, 0.75, '#E4573D')}
    ${spark(44, 286, 0.8, '#6E9B3A')}
    ${spark(420, 430, 0.85, '#2E8B8B')}
  </svg>`;
}

/* -------------------------------- Header ---------------------------------- */

const navLinks = [
  ['#nguyen-tac', 'Nguyên tắc'],
  ['#kiem-tra', 'Kiểm tra nhanh'],
  ['#lo-trinh', 'Lộ trình'],
  ['#ke-hoach', '12 tuần'],
  ['#cong-cu', 'Công cụ'],
  ['#cam-nang', 'Cẩm nang'],
  ['#di-kham', 'Đi khám'],
];

function header() {
  return `<header class="site-header" id="top">
  <div class="wrap header-inner">
    <a class="brand" href="#top" aria-label="HDPH L2 – về đầu trang">
      <span class="brand-mark">${miniLogo()}</span>
      <span class="brand-text"><strong>HDPH·L2</strong><small>Đồng hành ngôn ngữ 16–30 tháng</small></span>
    </a>
    <nav class="site-nav" id="site-nav" aria-label="Điều hướng chính">
      ${navLinks.map(([href, label]) => `<a href="${href}">${label}</a>`).join('\n      ')}
    </nav>
    <div class="header-actions">
      <a class="progress-pill" href="#lo-trinh" id="header-progress" title="Tiến độ đánh dấu trong lộ trình">
        <span class="progress-pill-dot" aria-hidden="true"></span>
        <span id="header-progress-text">0/${TOTAL} bài</span>
      </a>
      <button class="nav-toggle" type="button" aria-expanded="false" aria-controls="site-nav" aria-label="Mở menu">
        <span></span><span></span><span></span>
      </button>
    </div>
  </div>
</header>`;
}

/* --------------------------------- Hero ----------------------------------- */

function hero() {
  const stickers = [
    { cls: 'st-1', num: '0', label: 'Nhìn mắt – gọi tên', color: '#E4573D' },
    { cls: 'st-2', num: '1', label: 'Bật âm đầu tiên', color: '#D98A0B' },
    { cls: 'st-3', num: '2', label: 'Từ đơn làm việc', color: '#5D872F' },
    { cls: 'st-4', num: '3', label: 'Cụm từ & câu', color: '#2E8B8B' },
  ];
  return `<section class="hero" aria-labelledby="hero-title">
  <div class="wrap hero-grid">
    <div class="hero-copy">
      <p class="eyebrow"><span class="sticker sticker--red">Biên soạn cho trẻ 16–30 tháng</span></p>
      <h1 id="hero-title">Từ ánh mắt đầu tiên<br class="h1-break"> đến <span class="hl">câu nói đầu tiên</span>.</h1>
      <p class="lead">Giáo trình tại nhà cho ba mẹ có con chậm nói hoặc có dấu hiệu tự kỷ: <strong>6 chặng đi từ nền tảng kết nối đến câu nói và hội thoại</strong>, mỗi ngày chỉ 10–15 phút chơi mà học. Không cần bàn ghế, không cần ép con ngồi yên.</p>
      <div class="hero-cta">
        <a class="btn btn--primary" href="#kiem-tra">Làm bài kiểm tra 12 câu <span aria-hidden="true">→</span></a>
        <a class="btn btn--secondary" href="#lo-trinh">Xem lộ trình 6 chặng</a>
      </div>
      <p class="hero-credit">Biên soạn lại từ <em>HDPH L2</em> của cô An Khánh Nhung · 41 bài học nhỏ · Không thay thế chẩn đoán y khoa.</p>
    </div>
    <div class="hero-art">
      <div class="hero-sun" aria-hidden="true"></div>
      ${stackerSvg()}
      ${stickers
        .map(
          (s) =>
            `<div class="hero-sticker ${s.cls}" aria-hidden="true"><span class="hs-num" style="background:${s.color}">${s.num}</span><span>${s.label}</span></div>`
        )
        .join('\n      ')}
      <div class="hero-badge" aria-hidden="true"><span>10–15 phút</span><small>mỗi ngày, chơi mà học</small></div>
    </div>
  </div>
</section>`;
}

function statsStrip() {
  return `<section class="stats-strip" aria-label="Thông tin nhanh về giáo trình">
  <div class="wrap stats-grid">
    ${C.heroStats
      .map(
        (s, i) =>
          `<div class="stat" style="--sc:${['#FF8A72', '#F6C25A', '#A8D473', '#63C7C4'][i]}"><strong>${esc(s.value)}</strong><span>${esc(s.label)}</span></div>`
      )
      .join('\n    ')}
  </div>
</section>`;
}

/* ------------------------------ Section head ------------------------------ */

function sectionHead(kicker, title, lead, tone = 'teal') {
  return `<header class="section-head">
    <p class="kicker kicker--${tone}">${kicker}</p>
    <h2>${title}</h2>
    ${lead ? `<p class="section-lead">${lead}</p>` : ''}
  </header>`;
}

/* ------------------------------- Principles ------------------------------- */

function principlesSection() {
  return `<section class="section" id="nguyen-tac" aria-labelledby="nguyen-tac-title">
  <div class="wrap">
    ${sectionHead('Kim chỉ nam', '<span id="nguyen-tac-title">6 nguyên tắc vàng trước khi bắt đầu</span>', 'Trẻ 16–30 tháng học bằng cả cơ thể, ánh mắt và cảm xúc — không phải bằng bài giảng. Sáu nguyên tắc này đúng cho mọi chặng, hãy đọc lại mỗi tuần.')}
    <div class="principles-grid">
      ${C.principles
        .map(
          (p, i) => `<article class="principle card" style="--pc:${['#E4573D', '#E89B1C', '#6E9B3A', '#2E8B8B', '#3D6FB4', '#7A4E8C'][i]}">
        <span class="principle-num">${p.num}</span>
        <h3>${esc(p.title)}</h3>
        <p>${inline(p.text)}</p>
      </article>`
        )
        .join('\n      ')}
    </div>
  </div>
</section>`;
}

/* -------------------------------- Screener -------------------------------- */

function screenerSection() {
  const qs = C.screener.questions;
  let lastDomain = '';
  const items = qs
    .map((q, i) => {
      let domainHead = '';
      if (q.domain !== lastDomain) {
        lastDomain = q.domain;
        domainHead = `<li class="quiz-domain-head"><span>${esc(q.domain)}</span><small>${q.level === 0 ? 'Chặng 0' : q.level === 1 ? 'Chặng 1' : q.level === 2 ? 'Chặng 2' : 'Chặng 3'}</small></li>`;
      }
      return `${domainHead}<li class="quiz-item" data-q="${q.id}" data-level="${q.level}">
        <div class="quiz-q"><span class="quiz-num">${i + 1}</span><p>${esc(q.text)}</p></div>
        <div class="quiz-choices" role="group" aria-label="Câu ${i + 1}">
          <button type="button" class="choice choice--yes" data-choice="yes" aria-pressed="false">Có</button>
          <button type="button" class="choice choice--no" data-choice="no" aria-pressed="false">Chưa</button>
        </div>
      </li>`;
    })
    .join('\n      ');

  const palette = [
    { color: '#E4573D', soft: '#FCE6DF', ink: '#8F2A16', key: 'chang-0' },
    { color: '#E89B1C', soft: '#FCEFD4', ink: '#7A4B00', key: 'chang-1' },
    { color: '#6E9B3A', soft: '#E7F1DB', ink: '#36551A', key: 'chang-2' },
    { color: '#2E8B8B', soft: '#D9EEEE', ink: '#0F4C48', key: 'chang-3' },
    { color: '#3D6FB4', soft: '#DDE8F7', ink: '#1E3F73', key: 'chang-4' },
  ];
  const results = {};
  for (const [k, v] of Object.entries(C.screener.results)) {
    const lv = Number(k);
    results[k] = {
      ...v,
      ...palette[lv],
      anchor: `chang-${lv}`,
      first: v.first.map((s) => {
        const [id, ...rest] = s.split(' ');
        return { id, label: rest.join(' ') };
      }),
    };
  }
  const quizData = JSON.stringify({ results, questions: qs }).replace(/</g, '\\u003c');

  return `<section class="section section--tint" id="kiem-tra" aria-labelledby="kiem-tra-title">
  <div class="wrap">
    ${sectionHead('Kiểm tra nhanh · 2 phút', '<span id="kiem-tra-title">Con đang ở chặng nào?</span>', esc(C.screener.intro), 'amber')}
    <div class="quiz-layout" id="quiz">
      <div class="quiz-card card">
        <div class="quiz-top">
          <p class="quiz-instruct">${esc(C.screener.instruction)}</p>
          <div class="quiz-meter"><span id="quiz-count">0/12</span><div class="progress-track"><span class="progress-fill" id="quiz-bar" style="width:0%"></span></div></div>
        </div>
        <ol class="quiz-list">
      ${items}
        </ol>
        <p class="quiz-footnote">Gợi ý: hãy trả lời theo những gì con <strong>làm được ổn định trong 1–2 tuần gần đây</strong>, không phải khi con “hứng lên mới làm”.</p>
      </div>
      <aside class="quiz-result-col">
        <div class="quiz-result card" id="quiz-result" aria-live="polite">
          <div class="quiz-result-empty">
            <div class="qr-icon" aria-hidden="true">?</div>
            <h3>Kết quả gợi ý sẽ hiện ở đây</h3>
            <p>Trả lời đủ 12 câu, hệ thống sẽ gợi ý <strong>chặng nên bắt đầu</strong>, 3 bài học đầu tiên và giai đoạn phù hợp trong kế hoạch 12 tuần.</p>
            <ul class="qr-legend">
              <li><strong>Có</strong> — con làm được thường xuyên, không cần nhắc nhiều.</li>
              <li><strong>Chưa</strong> — con chưa làm được, hoặc chỉ làm khi thật hứng.</li>
            </ul>
            <p class="qr-note">Lưu ý: kết quả chỉ mang tính định hướng giáo dục, không phải chẩn đoán. Nếu con có nhiều dấu hiệu đáng lo ngại, hãy đưa con đi đánh giá chuyên khoa — xem mục <a href="#di-kham">Dấu hiệu cần đi khám</a>.</p>
          </div>
        </div>
      </aside>
    </div>
    <script type="application/json" id="quiz-data">${quizData}</script>
  </div>
</section>`;
}

/* -------------------------------- Roadmap --------------------------------- */

function moduleHtml(m, lv) {
  const anchor = anchorOf(m.id);
  return `<details class="module" id="${anchor}" data-module="${m.id}" style="${styleVars(lv)}">
        <summary class="module-summary">
          <span class="module-id">${esc(m.id)}</span>
          <span class="module-heading">
            <span class="module-kicker">${esc(m.kicker)}</span>
            <span class="module-title">${esc(m.title)}</span>
          </span>
          <span class="module-done" aria-hidden="true">✓ Đã đạt</span>
          <span class="module-chevron" aria-hidden="true"></span>
        </summary>
        <div class="module-body">
          <div class="goal-box">
            <span class="label">Mục tiêu của bài</span>
            <p>${inline(m.goal)}</p>
          </div>
          <p class="prereq"><strong>Điều kiện trước:</strong> ${inline(m.prereq)}</p>
          <div class="module-cols">
            <div class="module-main">
              <h4 class="mini-title">Cách làm từng bước</h4>
              <ol class="steps">
                ${m.steps.map((s) => `<li>${inline(s)}</li>`).join('\n                ')}
              </ol>
              <h4 class="mini-title">Trò chơi &amp; hoạt động thực hành</h4>
              <div class="activity-grid">
                ${m.activities
                  .map(
                    (a) => `<div class="activity"><strong>${esc(a.name)}</strong><p>${inline(a.text)}</p></div>`
                  )
                  .join('\n                ')}
              </div>
            </div>
            <aside class="module-side">
              <div class="panel panel--mastery">
                <h4>Đạt khi con…</h4>
                <ul class="check-list">
                  ${m.mastery.map((x) => `<li>${inline(x)}</li>`).join('\n                  ')}
                </ul>
              </div>
              <div class="panel panel--tips">
                <h4>Mẹo nhỏ cho ba mẹ</h4>
                <ul class="dot-list">
                  ${m.tips.map((x) => `<li>${inline(x)}</li>`).join('\n                  ')}
                </ul>
              </div>
              <div class="module-meta">
                <span class="source-note">Nguồn HDPH L2: ${esc(m.source)}</span>
                <label class="done-toggle">
                  <input type="checkbox" data-progress="${m.id}">
                  <span class="done-box" aria-hidden="true"></span>
                  <span>Con đã đạt mục tiêu này</span>
                </label>
              </div>
            </aside>
          </div>
        </div>
      </details>`;
}

function levelHtml(lv) {
  const total = lv.modules.length;
  return `<section class="level" id="${lv.key}" style="${styleVars(lv)}" aria-labelledby="ten-${lv.key}">
      <div class="level-head card">
        <div class="level-badge" aria-hidden="true"><span class="level-badge-label">Chặng</span><span class="level-badge-num">${lv.id}</span></div>
        <div class="level-heading">
          <p class="level-tag">${esc(lv.label)} · ${esc(lv.age)}</p>
          <h3 id="ten-${lv.key}">${esc(lv.name)}</h3>
          <p class="level-tagline">${esc(lv.tagline)}</p>
        </div>
        <div class="level-progress" data-level-progress="${lv.id}">
          <div class="level-progress-text"><strong data-level-count="${lv.id}">0/${total}</strong><span>bài đã đạt</span></div>
          <div class="progress-track"><span class="progress-fill" data-level-bar="${lv.id}" style="width:0%"></span></div>
        </div>
        <div class="level-intro">
          <p>${inline(lv.intro)}</p>
          <p class="level-when"><strong>Khi nào bắt đầu:</strong> ${inline(lv.when)}</p>
        </div>
      </div>
      <div class="module-list">
      ${lv.modules.map((m) => moduleHtml(m, lv)).join('\n      ')}
      </div>
    </section>`;
}

function roadmapSection() {
  return `<section class="section" id="lo-trinh" aria-labelledby="lo-trinh-title">
  <div class="wrap">
    ${sectionHead(
      'Lộ trình 6 chặng · 41 bài',
      '<span id="lo-trinh-title">Đi từ nền tảng đến câu nói, theo đúng nhịp của con</span>',
      'Mỗi chặng gồm các bài học nhỏ 10–15 phút: có mục tiêu, điều kiện trước, cách làm từng bước, trò chơi, tiêu chí đạt và mẹo. Hãy bấm vào từng bài để mở; đánh dấu <strong>“Con đã đạt mục tiêu này”</strong> để theo dõi tiến độ — dữ liệu chỉ lưu trên máy của bạn.'
    )}
    <div class="roadmap-toolbar card">
      <div class="roadmap-overall">
        <div class="roadmap-overall-text"><strong>Tổng tiến độ</strong><span id="overall-count">0/${TOTAL} bài đã đạt</span></div>
        <div class="progress-track progress-track--big"><span class="progress-fill" id="overall-bar" style="width:0%"></span></div>
      </div>
      <div class="roadmap-tools">
        <button class="btn btn--mini" type="button" data-toggle-details="open">Mở tất cả bài</button>
        <button class="btn btn--mini" type="button" data-toggle-details="close">Thu gọn</button>
        <button class="btn btn--mini btn--ghost" type="button" id="reset-progress">Xoá đánh dấu</button>
      </div>
    </div>
    <div class="level-quicknav" aria-label="Chuyển nhanh giữa các chặng">
      ${C.levels
        .map(
          (lv) =>
            `<a class="quick-chip" href="#${lv.key}" style="${styleVars(lv)}"><span class="quick-dot"></span>${lv.id} · ${esc(lv.name)}</a>`
        )
        .join('\n      ')}
    </div>
    ${C.levels.map((lv) => levelHtml(lv)).join('\n    ')}
  </div>
</section>`;
}

/* -------------------------------- 12 weeks -------------------------------- */

function planSection() {
  return `<section class="section section--tint" id="ke-hoach" aria-labelledby="ke-hoach-title">
  <div class="wrap">
    ${sectionHead(
      'Kế hoạch 12 tuần',
      '<span id="ke-hoach-title">4 giai đoạn × 3 tuần — mỗi ngày 10–15 phút</span>',
      esc(C.plan12Weeks.intro),
      'green'
    )}
    <ul class="plan-principles card">
      ${C.plan12Weeks.principles.map((p) => `<li>${inline(p)}</li>`).join('\n      ')}
    </ul>
    <div class="plan-list">
      ${C.plan12Weeks.phases
        .map(
          (ph) => `<article class="phase card" style="--lv:${ph.color};--lv-soft:${ph.soft};--lv-ink:${ph.ink}">
        <div class="phase-head">
          <div class="phase-num" aria-hidden="true"><span>GĐ</span>${ph.num}</div>
          <div class="phase-titles">
            <p class="phase-weeks">${esc(ph.weeks)}</p>
            <h3>${esc(ph.title)}</h3>
          </div>
          <div class="phase-mods">
            ${ph.modules
              .map((id) => {
                const m = C.moduleIndex[id];
                return `<a class="mod-chip" href="#${anchorOf(id)}" data-open-module="${id}">${id} ${esc(m ? m.title : '')}</a>`;
              })
              .join('\n            ')}
          </div>
        </div>
        <p class="phase-goal"><strong>Mục tiêu giai đoạn:</strong> ${inline(ph.goal)}</p>
        <div class="phase-grid">
          <ol class="week-list">
            ${ph.weekly
              .map(
                (w) => `<li class="week-row">
              <span class="week-tag">${esc(w.week)}</span>
              <div><strong>${esc(w.focus)}</strong><p>${inline(w.detail)}</p></div>
            </li>`
              )
              .join('\n            ')}
          </ol>
          <aside class="phase-aside">
            <div class="milestone"><span class="label">Cột mốc cuối giai đoạn</span><p>${inline(ph.milestone)}</p></div>
            <p class="phase-note"><strong>Nhắc nhỏ:</strong> ${inline(ph.note)}</p>
          </aside>
        </div>
      </article>`
        )
        .join('\n      ')}
    </div>
  </div>
</section>`;
}

/* --------------------------------- Toolkit -------------------------------- */

function toolkitSection() {
  const subnav = [
    ['#buoi-hoc', 'Buổi học mẫu'],
    ['#bon-buoc', '4 bước bật âm'],
    ['#ky-thuat', '10 kỹ thuật kích âm'],
    ['#tu-de', 'Từ dễ bật âm'],
    ['#co-mieng', 'Bài tập cơ miệng'],
    ['#tu-vung', 'Từ vựng theo chủ đề'],
  ];
  return `<section class="section" id="cong-cu" aria-labelledby="cong-cu-title">
  <div class="wrap">
    ${sectionHead(
      'Bảng tra &amp; công cụ',
      '<span id="cong-cu-title">Cầm tay chỉ việc: buổi học mẫu, kỹ thuật, từ dễ bật âm</span>',
      'Sáu “phao cứu sinh” để ba mẹ không phải đoán: một buổi học mẫu 12 phút, 4 bước dạy bật âm, 10 kỹ thuật kích âm, bảng từ dễ bật âm kèm cử chỉ, bài tập cơ miệng – hơi thở và vốn từ theo chủ đề.',
      'blue'
    )}
    <nav class="subnav" aria-label="Mục lục công cụ">
      ${subnav.map(([href, label]) => `<a href="${href}">${label}</a>`).join('\n      ')}
    </nav>

    <article class="tool-block card" id="buoi-hoc">
      <div class="tool-head">
        <span class="tool-tag" style="--tc:#0F4C48">Mẫu 01</span>
        <h3>${esc(C.sampleSession.title)}</h3>
        <p>${inline(C.sampleSession.intro)}</p>
      </div>
      <div class="session-parts">
        ${C.sampleSession.parts
          .map(
            (p, i) => `<div class="session-part">
          <div class="session-step">${i + 1}</div>
          <div class="session-time">${esc(p.time)}</div>
          <h4>${esc(p.name)}</h4>
          <p>${inline(p.text)}</p>
          <p class="session-ex"><strong>Ví dụ:</strong> ${inline(p.example)}</p>
        </div>`
          )
          .join('\n        ')}
      </div>
      <div class="session-example">
        <h4>${esc(C.sampleSession.exampleTitle)}</h4>
        <ol>
          ${C.sampleSession.example.map((e) => `<li>${inline(e)}</li>`).join('\n          ')}
        </ol>
      </div>
      <ul class="session-notes">
        ${C.sampleSession.notes.map((n) => `<li>${inline(n)}</li>`).join('\n        ')}
      </ul>
    </article>

    <article class="tool-block card" id="bon-buoc">
      <div class="tool-head">
        <span class="tool-tag" style="--tc:#9A6007">Mẫu 02</span>
        <h3>${esc(C.fourSteps.title)}</h3>
        <p>${inline(C.fourSteps.intro)}</p>
      </div>
      <div class="four-grid">
        ${C.fourSteps.steps
          .map(
            (s) => `<div class="four-card">
          <span class="four-num">Bước ${s.num}</span>
          <h4>${esc(s.title)}</h4>
          <p>${inline(s.text)}</p>
          <ul class="dot-list">${s.bullets.map((b) => `<li>${inline(b)}</li>`).join('')}</ul>
        </div>`
          )
          .join('\n        ')}
      </div>
    </article>

    <article class="tool-block card" id="ky-thuat">
      <div class="tool-head">
        <span class="tool-tag" style="--tc:#4B7220">Mẫu 03</span>
        <h3>10 kỹ thuật kích âm</h3>
        <p>Mười kỹ thuật cô Nhung dùng để giúp trẻ bật âm — đi từ chọn từ, cảm nhận độ rung, khẩu hình, chờ đợi đến khen ngợi, cảm xúc, cử chỉ, hình ảnh, ngữ điệu và trò chơi.</p>
      </div>
      <div class="tech-grid">
        ${C.tenTechniques
          .map(
            (t) => `<div class="tech-card">
          <div class="tech-top"><span class="tech-num">${String(t.num).padStart(2, '0')}</span><h4>${esc(t.title)}</h4></div>
          <p>${inline(t.text)}</p>
          <p class="tech-ex"><strong>Ví dụ:</strong> ${inline(t.example)}</p>
        </div>`
          )
          .join('\n        ')}
      </div>
    </article>

    <article class="tool-block card" id="tu-de">
      <div class="tool-head">
        <span class="tool-tag" style="--tc:#B83A24">Mẫu 04</span>
        <h3>Từ dễ bật âm kèm cử chỉ</h3>
        <p>Những từ được kiểm nghiệm dễ bật nhất với trẻ chậm nói: dễ phát âm, dễ hình dung, có hành động đi kèm và gắn với cuộc sống hằng ngày. Mỗi buổi chọn 2–3 từ, lặp lại nhiều ngày.</p>
      </div>
      <div class="table-wrap">
        <table class="word-table">
          <thead><tr><th>Từ</th><th>Cử chỉ / hành động đi kèm</th><th>Mẹo đọc &amp; dùng</th></tr></thead>
          <tbody>
            ${C.easyWords
              .map(
                (w) => `<tr><td><span class="word">${esc(w.word)}</span></td><td>${inline(w.cue)}</td><td>${inline(w.tip)}</td></tr>`
              )
              .join('\n            ')}
          </tbody>
        </table>
      </div>
    </article>

    <article class="tool-block card" id="co-mieng">
      <div class="tool-head">
        <span class="tool-tag" style="--tc:#1E6A6A">Mẫu 05</span>
        <h3>${esc(C.mouthExercises.title)}</h3>
        <p>${inline(C.mouthExercises.intro)}</p>
      </div>
      <div class="mouth-grid">
        ${C.mouthExercises.groups
          .map(
            (g) => `<div class="mouth-card">
          <h4>${esc(g.name)}</h4>
          <ul class="dot-list">${g.items.map((it) => `<li>${inline(it)}</li>`).join('')}</ul>
        </div>`
          )
          .join('\n        ')}
      </div>
    </article>

    <article class="tool-block card" id="tu-vung">
      <div class="tool-head">
        <span class="tool-tag" style="--tc:#2B5591">Mẫu 06</span>
        <h3>Từ vựng theo chủ đề</h3>
        <p>Mỗi 1–2 tuần chọn một chủ đề gần gũi; mỗi ngày dạy 2–3 từ theo 4 bước Nghe → Hiểu → Bắt chước → Thực hành. Mục tiêu đầu tiên: 20–50 từ đơn có nghĩa.</p>
      </div>
      <div class="vocab-grid">
        ${C.vocabularyThemes
          .map(
            (t) => `<div class="vocab-card">
          <h4>${esc(t.theme)}</h4>
          <div class="chips">${t.words.map((w) => `<span class="chip">${esc(w)}</span>`).join('')}</div>
          <p class="vocab-cue">${inline(t.cue)}</p>
        </div>`
          )
          .join('\n        ')}
      </div>
    </article>
  </div>
</section>`;
}

/* ----------------------------- Troubleshooting ---------------------------- */

function fixSection() {
  return `<section class="section section--tint" id="cam-nang" aria-labelledby="cam-nang-title">
  <div class="wrap">
    ${sectionHead(
      'Cẩm nang xử lý',
      '<span id="cam-nang-title">10 tình huống khó — hiểu nguyên nhân trước, xử lý sau</span>',
      esc(C.troubleshooting.intro),
      'purple'
    )}
    <div class="fix-toolbar">
      <button class="btn btn--mini" type="button" data-toggle-fix="open">Mở tất cả thẻ</button>
      <button class="btn btn--mini" type="button" data-toggle-fix="close">Thu gọn</button>
    </div>
    <div class="fix-grid">
      ${C.troubleshooting.cards
        .map((c) => {
          const m = C.moduleIndex[c.link];
          return `<details class="fix card" id="xu-ly-${c.num}">
        <summary class="fix-summary">
          <span class="fix-num">${String(c.num).padStart(2, '0')}</span>
          <span class="fix-head">
            <span class="fix-title">${esc(c.title)}</span>
            <span class="fix-symptom">${esc(c.symptom)}</span>
          </span>
          <span class="fix-chevron" aria-hidden="true"></span>
        </summary>
        <div class="fix-body">
          <p class="fix-cause"><strong>Vì sao?</strong> ${inline(c.cause)}</p>
          <div class="fix-cols">
            <div class="fix-do">
              <h4>Nên làm</h4>
              <ul>${c.dos.map((d) => `<li>${inline(d)}</li>`).join('')}</ul>
            </div>
            <div class="fix-dont">
              <h4>Tránh</h4>
              <ul>${c.donts.map((d) => `<li>${inline(d)}</li>`).join('')}</ul>
            </div>
          </div>
          <div class="fix-foot">
            <a class="module-link" href="#${anchorOf(c.link)}" data-open-module="${c.link}">Xem bài ${c.link}${m ? ' · ' + esc(m.title) : ''} <span aria-hidden="true">→</span></a>
          </div>
        </div>
      </details>`;
        })
        .join('\n      ')}
    </div>
  </div>
</section>`;
}

/* --------------------------- Start here & red flags ----------------------- */

function startSection() {
  return `<section class="section" id="di-kham" aria-labelledby="di-kham-title">
  <div class="wrap">
    ${sectionHead(
      'Bắt đầu từ đâu?',
      '<span id="di-kham-title">6 bước khởi động &amp; khi nào cần đưa con đi khám</span>',
      'Trước khi dạy bất cứ điều gì, ba mẹ hãy “chụp ảnh” hiện tại của con, chọn mục tiêu vừa sức và sắp xếp kế hoạch theo tuần. Và nếu con có nhiều dấu hiệu đáng lo ngại, đừng chờ đợi — hãy tìm đến chuyên gia.',
      'red'
    )}
    <div class="start-grid">
      ${C.startSteps
        .map(
          (s) => `<article class="start-card card">
        <span class="start-num">${s.num}</span>
        <div><h3>${esc(s.title)}</h3><p>${inline(s.text)}</p></div>
      </article>`
        )
        .join('\n      ')}
    </div>

    <div class="redflags card" id="dau-hieu">
      <div class="redflags-head">
        <p class="kicker kicker--red">Quan sát &amp; ghi lại</p>
        <h3>Dấu hiệu cần đưa con đi khám chuyên khoa</h3>
        <p>${inline(C.redFlags.intro)}</p>
      </div>
      <div class="flag-grid">
        ${C.redFlags.groups
          .map(
            (g, gi) => `<div class="flag-group" style="--fc:${['#E4573D', '#3D6FB4', '#7A4E8C'][gi]}">
          <h4>${esc(g.title)}</h4>
          <ul class="flag-list">${g.items.map((it) => `<li>${inline(it)}</li>`).join('')}</ul>
        </div>`
          )
          .join('\n        ')}
      </div>
      <div class="redflags-notes">
        <p class="note note--warn"><strong>Đừng hoảng sợ:</strong> ${inline(C.redFlags.note)}</p>
        <p class="note note--teal"><strong>Khi đi khám, mang theo gì?</strong> ${inline(C.redFlags.action)}</p>
      </div>
    </div>

    <p class="disclaimer"><strong>Miễn trừ trách nhiệm:</strong> ${inline(C.disclaimer)}</p>
  </div>
</section>`;
}

/* --------------------------------- Footer --------------------------------- */

function footer() {
  return `<footer class="site-footer">
  <div class="wrap footer-grid">
    <div class="footer-brand">
      <a class="brand brand--footer" href="#top" aria-label="HDPH L2 – về đầu trang">
        <span class="brand-mark">${miniLogo()}</span>
        <span class="brand-text"><strong>HDPH·L2</strong><small>Đồng hành ngôn ngữ 16–30 tháng</small></span>
      </a>
      <p>${esc(C.site.description)}</p>
      <div class="footer-actions">
        <button class="btn btn--mini btn--light" type="button" data-print>In toàn bộ cẩm nang</button>
        <a class="btn btn--mini btn--light" href="#top">↑ Về đầu trang</a>
      </div>
    </div>
    <div class="footer-col">
      <h4>Mục lục nhanh</h4>
      <ul class="footer-links">
        ${navLinks.map(([href, label]) => `<li><a href="${href}">${label}</a></li>`).join('\n        ')}
      </ul>
    </div>
    <div class="footer-col footer-col--wide">
      <h4>${esc(C.credits.title)}</h4>
      ${C.credits.paragraphs.map((p) => `<p>${inline(p)}</p>`).join('\n      ')}
      <p class="footer-repo"><a href="https://github.com/${C.site.user}/${C.site.repo}" rel="noopener">Mã nguồn mở trên GitHub: ${C.site.user}/${C.site.repo}</a> · Nội dung biên soạn phi thương mại, dùng cho giáo dục tại nhà.</p>
    </div>
  </div>
  <div class="wrap footer-bottom">
    <span>© ${new Date().getFullYear()} Bản biên soạn HDPH L2 cho trẻ 16–30 tháng · Nội dung gốc: An Khánh Nhung</span>
    <span>Chơi mà học · Mỗi ngày 10–15 phút</span>
  </div>
</footer>`;
}

/* ---------------------------------- Page ---------------------------------- */

const html = `<!DOCTYPE html>
<html lang="vi">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${esc(C.site.title)}</title>
  <meta name="description" content="${esc(C.site.description)}">
  <meta name="theme-color" content="#F1F4EC">
  <meta property="og:title" content="${esc(C.site.title)}">
  <meta property="og:description" content="${esc(C.site.description)}">
  <meta property="og:type" content="website">
  <meta property="og:locale" content="vi_VN">
  <link rel="icon" href="assets/favicon.svg" type="image/svg+xml">
  <link rel="preload" href="assets/fonts/be-vietnam-pro-400-vietnamese.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="preload" href="assets/fonts/fraunces-600-900-vietnamese.woff2" as="font" type="font/woff2" crossorigin>
  <link rel="stylesheet" href="assets/css/style.css">
  <script src="assets/js/app.js" defer></script>
</head>
<body>
  <a class="skip-link" href="#main">Bỏ qua và đến nội dung chính</a>
  ${header()}
  <main id="main">
    ${hero()}
    ${statsStrip()}
    ${principlesSection()}
    ${screenerSection()}
    ${roadmapSection()}
    ${planSection()}
    ${toolkitSection()}
    ${fixSection()}
    ${startSection()}
  </main>
  ${footer()}
</body>
</html>
`;

const out = join(__dirname, 'index.html');
writeFileSync(out, html, 'utf8');
console.log(`Đã tạo ${out} — ${(html.length / 1024).toFixed(1)} KB, ${TOTAL} bài học, ${C.levels.length} chặng.`);
