/* Shared header + sidebar for the docs site.
   Each page sets <body data-active="..."> to highlight the current entry.
   Page paths are computed relative to the docs site root. */

(function () {
  const VERSION = '0.5.0';
  const UPDATED = '2026-07-03';
  const ROOT = computeRoot();
  function computeRoot() {
    // If we're at /docs/<name>.html → ../  (root is parent)
    // If we're at /index.html        → ./
    const path = location.pathname;
    if (/\/docs\//.test(path)) return '../';
    return './';
  }

  const NAV = [
    {
      group: 'はじめに',
      groupLabel: 'INTRODUCTION',
      items: [
        { id: 'home',      num: '00', href: 'index.html',           label: 'ホーム' },
        { id: 'getting-started', num: '01', href: 'docs/getting-started.html', label: 'はじめに' },
        { id: 'principles', num: '02', href: 'docs/principles.html', label: 'デザイン原則' },
      ],
    },
    {
      group: 'スタイル',
      groupLabel: 'STYLES',
      items: [
        { id: 'colors',       num: '03', href: 'docs/colors.html',       label: 'カラー' },
        { id: 'typography',   num: '04', href: 'docs/typography.html',   label: 'タイポグラフィ' },
        { id: 'spacing',      num: '05', href: 'docs/spacing.html',      label: 'スペーシング・形' },
        { id: 'iconography',  num: '06', href: 'docs/iconography.html',  label: 'アイコン' },
      ],
    },
    {
      group: 'コンポーネント',
      groupLabel: 'COMPONENTS',
      items: [
        { id: 'components',   num: '07', href: 'docs/components.html',   label: 'コンポーネント一覧' },
      ],
    },
    {
      group: 'リソース',
      groupLabel: 'RESOURCES',
      items: [
        { id: 'voice',        num: '08', href: 'docs/voice.html',        label: '声と調子' },
        { id: 'changelog',    num: '09', href: 'docs/changelog.html',    label: '変更履歴' },
      ],
    },
  ];

  const active = document.body.dataset.active || '';

  // ── Header ────────────────────────────────────────
  const header = document.createElement('header');
  header.className = 'doc-header';
  header.innerHTML = `
    <button class="doc-nav-toggle" aria-label="ナビゲーションを開く" aria-expanded="false" aria-controls="doc-sidebar">☰</button>
    <a class="lockup" href="${ROOT}index.html" style="display:flex;align-items:center;">
      <img src="${ROOT}assets/pragmateches-logo.png" alt="Pragmateches" style="height:28px;width:auto;">
      <span style="font-family:var(--font-sans);font-size:11px;font-weight:600;color:var(--text-2);letter-spacing:0.06em;text-transform:uppercase;margin-left:14px;border-left:1px solid var(--border);padding-left:14px;">Design System</span>
    </a>
    <div class="h-spacer"></div>
    <div class="h-meta">
      <span class="ver">v${VERSION}</span>
      <span>updated ${UPDATED}</span>
    </div>
  `;

  // ── Sidebar ───────────────────────────────────────
  const sidebar = document.createElement('nav');
  sidebar.className = 'doc-sidebar';
  sidebar.id = 'doc-sidebar';
  sidebar.setAttribute('aria-label', 'ドキュメントナビゲーション');
  sidebar.innerHTML = NAV.map(g => `
    <div class="doc-sidebar-group">
      <div class="doc-sidebar-group-label">${g.groupLabel} / ${g.group}</div>
      ${g.items.map(it => `
        <a class="doc-sidebar-link ${it.id === active ? 'is-active' : ''}" href="${ROOT}${it.href}"${it.id === active ? ' aria-current="page"' : ''}>
          <span class="num">${it.num}</span>
          <span>${it.label}</span>
        </a>`).join('')}
    </div>
  `).join('');

  // ── Mount: wrap existing <main> in shell ──────────
  const main = document.querySelector('main.doc-main') || document.body.querySelector('main');
  if (!main) return;
  if (!main.id) main.id = 'main';

  // Skip-to-content link (keyboard accessibility)
  const skip = document.createElement('a');
  skip.className = 'skip-link';
  skip.href = '#main';
  skip.textContent = '本文へスキップ';

  const shell = document.createElement('div');
  shell.className = 'doc-shell';
  // header + sidebar + main are placed in grid via CSS area
  document.body.insertBefore(shell, document.body.firstChild);
  document.body.insertBefore(skip, document.body.firstChild);
  shell.appendChild(header);
  shell.appendChild(sidebar);
  shell.appendChild(main);

  // ── Mobile drawer nav: backdrop + toggle ──────────
  const backdrop = document.createElement('div');
  backdrop.className = 'doc-sidebar-backdrop';
  backdrop.hidden = true;
  shell.appendChild(backdrop);

  const navToggle = header.querySelector('.doc-nav-toggle');
  function setSidebarOpen(open) {
    sidebar.classList.toggle('is-open', open);
    backdrop.hidden = !open;
    if (navToggle) {
      navToggle.setAttribute('aria-expanded', String(open));
      navToggle.setAttribute('aria-label', open ? 'ナビゲーションを閉じる' : 'ナビゲーションを開く');
    }
  }
  if (navToggle) {
    navToggle.addEventListener('click', () => {
      setSidebarOpen(!sidebar.classList.contains('is-open'));
    });
  }
  backdrop.addEventListener('click', () => setSidebarOpen(false));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && sidebar.classList.contains('is-open')) setSidebarOpen(false);
  });

  // ── Version/updated placeholders (e.g. index.html hero) ──
  document.querySelectorAll('[data-ds-version]').forEach(el => { el.textContent = 'v' + VERSION; });
  document.querySelectorAll('[data-ds-updated]').forEach(el => { el.textContent = UPDATED; });

  // ── Code block copy buttons ────────────────────────
  if (navigator.clipboard && navigator.clipboard.writeText) {
    document.querySelectorAll('.doc-code').forEach(codeEl => {
      const wrap = document.createElement('div');
      wrap.className = 'doc-code-wrap';
      codeEl.parentNode.insertBefore(wrap, codeEl);
      wrap.appendChild(codeEl);

      const btn = document.createElement('button');
      btn.className = 'doc-copy';
      btn.type = 'button';
      btn.setAttribute('aria-label', 'コードをコピー');
      btn.textContent = 'コピー';
      btn.addEventListener('click', () => {
        navigator.clipboard.writeText(codeEl.textContent).then(() => {
          btn.textContent = '✓ コピー済み';
          setTimeout(() => { btn.textContent = 'コピー'; }, 1600);
        });
      });
      wrap.appendChild(btn);
    });
  }

  // ── Page TOC (on-this-page, 4+ sections only) ──────
  const tocSections = Array.from(main.querySelectorAll('section.doc-section[id]'));
  if (tocSections.length >= 4) {
    const toc = document.createElement('nav');
    toc.className = 'doc-toc';
    toc.setAttribute('aria-label', 'このページの目次');
    toc.innerHTML = `<div class="doc-toc-label">ON THIS PAGE</div>` + tocSections.map(sec => {
      const titleEl = sec.querySelector('.doc-section-title');
      let text = '';
      if (titleEl) {
        const clone = titleEl.cloneNode(true);
        const en = clone.querySelector('.en');
        if (en) en.remove();
        text = clone.textContent.trim();
      }
      return `<a class="doc-toc-link" href="#${sec.id}">${text}</a>`;
    }).join('');
    document.body.appendChild(toc);

    const tocLinks = Array.from(toc.querySelectorAll('.doc-toc-link'));
    const tocObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        const link = toc.querySelector(`.doc-toc-link[href="#${entry.target.id}"]`);
        if (!link) return;
        if (entry.isIntersecting) {
          tocLinks.forEach(l => l.classList.remove('is-active'));
          link.classList.add('is-active');
        }
      });
    }, { rootMargin: '-80px 0px -70% 0px' });
    tocSections.forEach(sec => tocObserver.observe(sec));
  }

  // ── HEX click-to-copy (table mono cells) ───────────
  if (navigator.clipboard && navigator.clipboard.writeText) {
    document.querySelectorAll('.doc-table .mono').forEach(el => {
      const text = el.textContent.trim();
      if (!/^#[0-9a-fA-F]{6}$/.test(text)) return;
      el.style.cursor = 'pointer';
      el.title = 'クリックでコピー';
      el.tabIndex = 0;
      const doCopy = () => {
        navigator.clipboard.writeText(text).then(() => {
          el.textContent = '✓ copied';
          setTimeout(() => { el.textContent = text; }, 1200);
        });
      };
      el.addEventListener('click', doCopy);
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') doCopy();
      });
    });
  }
})();
