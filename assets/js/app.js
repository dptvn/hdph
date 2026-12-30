/* HDPH L2 — tương tác: tiến độ, kiểm tra 12 câu, menu, in ấn */
(() => {
  'use strict';

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
  const PROGRESS_KEY = 'hdph-progress-v1';
  const QUIZ_KEY = 'hdph-quiz-v1';
  const TOTAL_MODULES = $$('input[data-progress]').length;

  const store = {
    get(key, fallback) {
      try {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : fallback;
      } catch (_) {
        return fallback;
      }
    },
    set(key, value) {
      try {
        localStorage.setItem(key, JSON.stringify(value));
      } catch (_) {
        /* trình duyệt chặn localStorage — bỏ qua */
      }
    },
    remove(key) {
      try {
        localStorage.removeItem(key);
      } catch (_) {
        /* bỏ qua */
      }
    },
  };

  const pct = (part, total) => (total ? Math.round((part / total) * 100) : 0);

  function setBar(el, value) {
    if (!el) return;
    el.style.width = `${value}%`;
    const track = el.parentElement;
    if (track) {
      if (!track.hasAttribute('role')) track.setAttribute('role', 'progressbar');
      track.setAttribute('aria-valuemin', '0');
      track.setAttribute('aria-valuemax', '100');
      track.setAttribute('aria-valuenow', String(value));
    }
  }

  /* ------------------------------ 1. Tiến độ ------------------------------ */
  const moduleEls = new Map(
    $$('details.module').map((el) => [el.dataset.module, el])
  );
  const progressInputs = $$('input[data-progress]');
  let progress = store.get(PROGRESS_KEY, {});
  if (!progress || typeof progress !== 'object' || Array.isArray(progress)) progress = {};

  // Chỉ giữ lại các khoá hợp lệ
  const validIds = new Set(progressInputs.map((i) => i.dataset.progress));
  progress = Object.fromEntries(
    Object.entries(progress).filter(([id, value]) => validIds.has(id) && value === true)
  );

  function applyProgress() {
    let done = 0;
    const perLevel = {};

    progressInputs.forEach((input) => {
      const id = input.dataset.progress;
      const isDone = progress[id] === true;
      input.checked = isDone;

      const mod = moduleEls.get(id);
      if (mod) mod.classList.toggle('is-done', isDone);

      const lvEl = input.closest('.level');
      if (lvEl) {
        const lvId = lvEl.id.replace('chang-', '');
        if (!perLevel[lvId]) perLevel[lvId] = { done: 0, total: 0 };
        perLevel[lvId].total += 1;
        if (isDone) {
          perLevel[lvId].done += 1;
          done += 1;
        }
      }
    });

    const headerText = $('#header-progress-text');
    if (headerText) headerText.textContent = `${done}/${TOTAL_MODULES} bài`;

    const overallCount = $('#overall-count');
    if (overallCount) overallCount.textContent = `${done}/${TOTAL_MODULES} bài đã đạt`;
    setBar($('#overall-bar'), pct(done, TOTAL_MODULES));

    Object.entries(perLevel).forEach(([lvId, data]) => {
      const countEl = $(`[data-level-count="${lvId}"]`);
      if (countEl) countEl.textContent = `${data.done}/${data.total}`;
      setBar($(`[data-level-bar="${lvId}"]`), pct(data.done, data.total));
      const wrap = $(`[data-level-progress="${lvId}"]`);
      if (wrap) wrap.classList.toggle('is-complete', data.total > 0 && data.done === data.total);
    });

    const pill = $('#header-progress');
    if (pill) {
      pill.setAttribute(
        'aria-label',
        `Tiến độ: ${done} trên ${TOTAL_MODULES} bài đã đạt`
      );
    }
  }

  progressInputs.forEach((input) => {
    input.addEventListener('change', () => {
      const id = input.dataset.progress;
      if (input.checked) progress[id] = true;
      else delete progress[id];
      store.set(PROGRESS_KEY, progress);
      applyProgress();
    });
  });

  const resetBtn = $('#reset-progress');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      if (!Object.keys(progress).length) {
        resetBtn.textContent = 'Chưa có đánh dấu nào';
        window.setTimeout(() => {
          resetBtn.textContent = 'Xoá đánh dấu';
        }, 1800);
        return;
      }
      const ok = window.confirm(
        `Xoá toàn bộ ${Object.keys(progress).length} đánh dấu tiến độ trên máy này?`
      );
      if (!ok) return;
      progress = {};
      store.remove(PROGRESS_KEY);
      applyProgress();
    });
  }

  applyProgress();

  /* ------------------- 2. Mở/đóng tất cả & mở bài lẻ ---------------------- */
  $$('[data-toggle-details]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const shouldOpen = btn.dataset.toggleDetails === 'open';
      moduleEls.forEach((el) => {
        el.open = shouldOpen;
      });
      if (shouldOpen) {
        btn.textContent = 'Đã mở tất cả';
        window.setTimeout(() => {
          btn.textContent = 'Mở tất cả bài';
        }, 1500);
      }
    });
  });

  const fixEls = $$('details.fix');
  $$('[data-toggle-fix]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const shouldOpen = btn.dataset.toggleFix === 'open';
      fixEls.forEach((el) => {
        el.open = shouldOpen;
      });
    });
  });

  document.addEventListener('click', (event) => {
    const link = event.target.closest('[data-open-module]');
    if (!link) return;
    const mod = moduleEls.get(link.dataset.openModule);
    if (mod) {
      mod.open = true;
      if (link.closest('.qr-result')) {
        // đóng menu mobile nếu đang mở
        closeMobileNav();
      }
    }
  });

  // Nếu tải trang với hash trỏ tới một bài học, mở bài đó
  function openFromHash() {
    if (!window.location.hash) return;
    let id;
    try {
      id = decodeURIComponent(window.location.hash.slice(1));
    } catch (_) {
      return;
    }
    const el = document.getElementById(id);
    if (el && el.matches('details.module, details.fix') && !el.open) {
      el.open = true;
    }
  }

  openFromHash();
  window.addEventListener('hashchange', openFromHash);

  /* ---------------------------- 3. Menu mobile ---------------------------- */
  const header = $('.site-header');
  const nav = $('#site-nav');
  const navToggle = $('.nav-toggle');

  function closeMobileNav() {
    if (!nav || !navToggle) return;
    nav.classList.remove('is-open');
    navToggle.setAttribute('aria-expanded', 'false');
    navToggle.setAttribute('aria-label', 'Mở menu');
  }

  if (navToggle && nav) {
    navToggle.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
      navToggle.setAttribute('aria-label', isOpen ? 'Đóng menu' : 'Mở menu');
    });

    nav.addEventListener('click', (event) => {
      if (event.target.closest('a')) closeMobileNav();
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && nav.classList.contains('is-open')) {
        closeMobileNav();
        navToggle.focus();
      }
    });

    document.addEventListener('click', (event) => {
      if (!nav.classList.contains('is-open')) return;
      if (event.target.closest('#site-nav, .nav-toggle')) return;
      closeMobileNav();
    });
  }

  if (header) {
    const onScroll = () => header.classList.toggle('is-scrolled', window.scrollY > 6);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  /* ------------------------- 4. Kiểm tra 12 câu --------------------------- */
  const quizRoot = $('#quiz');
  const quizDataEl = $('#quiz-data');

  if (quizRoot && quizDataEl) {
    let quizData = null;
    try {
      quizData = JSON.parse(quizDataEl.textContent);
    } catch (_) {
      quizData = null;
    }

    if (quizData && quizData.results) {
      const items = $$('.quiz-item', quizRoot);
      const totalQ = items.length;
      const resultEl = $('#quiz-result');
      const countEl = $('#quiz-count');
      const barEl = $('#quiz-bar');
      const emptyHTML = resultEl ? resultEl.innerHTML : '';
      const validQ = new Set(items.map((it) => it.dataset.q));

      let answers = store.get(QUIZ_KEY, {});
      if (!answers || typeof answers !== 'object' || Array.isArray(answers)) answers = {};
      answers = Object.fromEntries(
        Object.entries(answers).filter(
          ([q, v]) => validQ.has(q) && (v === 'yes' || v === 'no')
        )
      );

      const escapeHtml = (value = '') =>
        String(value)
          .replace(/&/g, '&amp;')
          .replace(/</g, '&lt;')
          .replace(/>/g, '&gt;')
          .replace(/"/g, '&quot;');

      function answeredCount() {
        return items.filter((it) => answers[it.dataset.q]).length;
      }

      function recommendedLevel() {
        let level = 4;
        for (const item of items) {
          if (answers[item.dataset.q] === 'no') {
            level = Math.min(level, Number(item.dataset.level));
          }
        }
        return level;
      }

      function renderResult() {
        if (!resultEl) return;
        const level = recommendedLevel();
        const r = quizData.results[String(level)];
        if (!r) return;

        const onColor = level === 1 || level === 2 ? '#17332F' : '#FFFDF7';
        const firstLinks = (r.first || [])
          .map((f) => {
            const anchor = `bai-${String(f.id).replace(/\./g, '-')}`;
            return `<li><a href="#${anchor}" data-open-module="${escapeHtml(f.id)}"><span>${escapeHtml(
              f.id
            )}</span>${escapeHtml(f.label)}</a></li>`;
          })
          .join('');

        resultEl.innerHTML = `
          <div class="qr-result" style="--qr:${r.color};--qr-soft:${r.soft};--qr-ink:${r.ink};--qr-on:${onColor}">
            <p class="qr-kicker">Gợi ý chặng nên bắt đầu</p>
            <div class="qr-badge">
              <span class="qr-badge-num">${level}</span>
              <span class="qr-badge-label">Chặng ${level} · nên bắt đầu tại đây</span>
            </div>
            <h3>${escapeHtml(r.title)}</h3>
            <p class="qr-summary">${escapeHtml(r.summary)}</p>
            <div class="qr-section">
              <h4>3 bài đầu tiên nên thử</h4>
              <ul class="qr-first">${firstLinks}</ul>
            </div>
            <p class="qr-plan">${escapeHtml(r.plan)}</p>
            <div class="qr-actions">
              <a class="btn btn--primary btn--mini" href="#${escapeHtml(r.anchor)}">Đến Chặng ${level} <span aria-hidden="true">→</span></a>
              <button class="btn btn--mini btn--ghost" type="button" data-quiz-reset>Làm lại từ đầu</button>
            </div>
            <p class="qr-meta">Gợi ý dựa trên 12 câu trả lời · Không phải chẩn đoán y khoa.</p>
          </div>`;
      }

      function renderQuiz() {
        const answered = answeredCount();

        items.forEach((item) => {
          const value = answers[item.dataset.q];
          const yesBtn = $('.choice--yes', item);
          const noBtn = $('.choice--no', item);
          if (yesBtn) {
            yesBtn.classList.toggle('is-picked', value === 'yes');
            yesBtn.setAttribute('aria-pressed', String(value === 'yes'));
          }
          if (noBtn) {
            noBtn.classList.toggle('is-picked', value === 'no');
            noBtn.setAttribute('aria-pressed', String(value === 'no'));
          }
          item.classList.toggle('is-answered', Boolean(value));
        });

        if (countEl) countEl.textContent = `${answered}/${totalQ}`;
        setBar(barEl, pct(answered, totalQ));

        if (answered === totalQ) {
          renderResult();
        } else if (resultEl) {
          // Nếu chưa trả lời đủ (ví dụ sau khi xoá localStorage) → về trạng thái chờ
          if (!resultEl.querySelector('.quiz-result-empty')) {
            resultEl.innerHTML = emptyHTML;
          }
        }
      }

      quizRoot.addEventListener('click', (event) => {
        const reset = event.target.closest('[data-quiz-reset]');
        if (reset) {
          answers = {};
          store.remove(QUIZ_KEY);
          if (resultEl) resultEl.innerHTML = emptyHTML;
          renderQuiz();
          const firstChoice = $('.choice', quizRoot);
          if (firstChoice) firstChoice.focus({ preventScroll: false });
          return;
        }

        const choice = event.target.closest('.choice');
        if (!choice) return;
        const item = choice.closest('.quiz-item');
        if (!item) return;

        const q = item.dataset.q;
        const value = choice.dataset.choice;
        if (!q || (value !== 'yes' && value !== 'no')) return;

        answers[q] = value;
        store.set(QUIZ_KEY, answers);
        renderQuiz();
      });

      renderQuiz();
    }
  }

  /* --------------------------------- 5. In -------------------------------- */
  $$('[data-print]').forEach((btn) => {
    btn.addEventListener('click', () => window.print());
  });

  let closedBeforePrint = [];

  window.addEventListener('beforeprint', () => {
    closedBeforePrint = $$('details:not([open])');
    closedBeforePrint.forEach((d) => {
      d.open = true;
    });
  });

  window.addEventListener('afterprint', () => {
    closedBeforePrint.forEach((d) => {
      if (d.isConnected) d.open = false;
    });
    closedBeforePrint = [];
  });
})();
