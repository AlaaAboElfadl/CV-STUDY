(function () {
  "use strict";

  const STORAGE_KEY = "cv_study_site_state_v1";

  const SLIDE_IMAGE_MAP = {
    "chapter-1": {
      "": { dir: "assets/slides/chapter1", fileLabel: "chapter1.pdf", maxPages: 42 }
    },
    "chapter-2": {
      "": { dir: "assets/slides/chapter2", fileLabel: "chapter 2.pdf", maxPages: 32 }
    },
    "chapter-3-1": {
      "": { dir: "assets/slides/chapter3", fileLabel: "chapter3.pdf", maxPages: 34 }
    },
    "chapter-3-2": {
      "": { dir: "assets/slides/chapter3_2", fileLabel: "Chapter 3-2.pdf", maxPages: 34 }
    },
    "section-1": {
      "": { dir: "assets/slides/sec1_pptx", fileLabel: "CV_section_1.pptx", maxPages: 16 }
    },
    "section-3": {
      "": { dir: "assets/slides/sec3_pdf", fileLabel: "CV_section_3.pdf", maxPages: 16 }
    },
    "section-5": {
      "": { dir: "assets/slides/sec5_pdf", fileLabel: "CV_section_5.pdf", maxPages: 62 }
    },
    "section-6": {
      "": { dir: "assets/slides/sec6_pdf", fileLabel: "CV_section_6.pdf", maxPages: 76 }
    },
    "section-7": {
      "": { dir: "assets/slides/sec7_pdf", fileLabel: "CV_section_7.pdf", maxPages: 30 }
    },
    "section-8": {
      PPTX: { dir: "assets/slides/sec8_pptx", fileLabel: "ANN_CV_section_8.pptx", maxPages: 16 },
      Math: { dir: "assets/slides/sec8_math", fileLabel: "nn_for_back_math.pdf", maxPages: 63 }
    },
    "section-9": {
      CNN: { dir: "assets/slides/sec9_cnn", fileLabel: "CNN.pdf", maxPages: 10 },
      VGG: { dir: "assets/slides/sec9_vgg", fileLabel: "transfer_learning_vgg.pptx", maxPages: 11 }
    },
    "section-10": {
      ResNet: { dir: "assets/slides/sec10_resnet", fileLabel: "ResNet.pdf", maxPages: 37 },
      MobileNet: { dir: "assets/slides/sec10_mobilenet", fileLabel: "MobileNet.pdf", maxPages: 17 }
    }
  };

  window.SLIDE_IMAGE_MAP = SLIDE_IMAGE_MAP;

  function loadState() {
    const defaults = {
      theme: "light",
      view: "dashboard",
      activeModuleId: null,
      readingMode: "all", // "all" | "focus"
      showViewer: true,
      focusIndex: {},     // { [moduleId]: idx }
      doneSlides: {},     // { "moduleId::idx": true }
      quizAnswers: {},    // { "moduleId::qIdx": optIdx }
      qbAnswers: {},      // { "qIdx": optIdx }
      fcStatus: {},       // { "moduleId::fcIdx": "known" | "review" }
      lastLocation: null  // { view, moduleId, slideIdx }
    };
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaults;
      const parsed = JSON.parse(raw);
      return Object.assign(defaults, parsed);
    } catch (e) {
      return defaults;
    }
  }

  const state = loadState();

  // Ephemeral UI state (not persisted)
  const ui = {
    searchQuery: "",
    activeSlideIdx: 0,
    viewerPageOffset: 0,
    fcMode: "flip",       // "flip" | "list"
    fcFilter: "all",      // "all" | "secondOrder" | "review"
    fcIndex: 0,
    fcFlipped: false,
    hubModuleFilter: "all",
    qbCategory: "all",
    lightboxPages: [],
    lightboxIndex: 0,
    lightboxTitle: "",
    scrollRaf: null
  };

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // Ignore storage quota errors
    }
  }

  // Normalize & sort modules
  function getModules() {
    const list = (window.COURSE_DATA && Array.isArray(window.COURSE_DATA.modules))
      ? window.COURSE_DATA.modules.slice()
      : [];
    const typeRank = { lecture: 0, section: 1 };
    list.sort((a, b) => {
      const ta = typeRank[a.type] ?? 2;
      const tb = typeRank[b.type] ?? 2;
      if (ta !== tb) return ta - tb;
      return (a.order || 0) - (b.order || 0);
    });
    return list;
  }

  function getQuestionBank() {
    return (window.COURSE_DATA && Array.isArray(window.COURSE_DATA.questionBank))
      ? window.COURSE_DATA.questionBank
      : [];
  }

  function getModuleById(id) {
    return getModules().find((m) => m.id === id) || null;
  }

  // Safe HTML escaping + inline markdown parser (`term` and **bold**)
  function escapeHtml(str) {
    if (str === null || str === undefined) return "";
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatInline(text) {
    if (!text) return "";
    let s = escapeHtml(text);
    // Inline code / English terms: `term`
    s = s.replace(/`([^`]+)`/g, '<code class="en-term" dir="ltr">$1</code>');
    // Bold: **text**
    s = s.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    return s;
  }

  // Resolve slideNum -> array of { page, src, fileLabel }
  function resolveSlideImages(moduleId, slideNum) {
    const modMap = SLIDE_IMAGE_MAP[moduleId];
    if (!modMap || !slideNum) return [];
    const clean = String(slideNum).trim();
    const prefixes = Object.keys(modMap).filter((k) => k !== "");
    const prefixPattern = prefixes.length > 0 ? `(?:(${prefixes.join("|")})\\s+)?` : "";
    const regex = new RegExp(`^${prefixPattern}(\\d+)(?:\\s*-\\s*(\\d+))?$`);
    const m = clean.match(regex);
    if (!m) return [];

    let prefix = "";
    let startPage;
    let endPage;
    if (prefixes.length > 0) {
      prefix = m[1] || "";
      startPage = parseInt(m[2], 10);
      endPage = m[3] ? parseInt(m[3], 10) : startPage;
    } else {
      startPage = parseInt(m[1], 10);
      endPage = m[2] ? parseInt(m[2], 10) : startPage;
    }

    const cfg = modMap[prefix];
    if (!cfg) return [];
    const pages = [];
    const lo = Math.max(1, Math.min(startPage, endPage));
    const hi = Math.min(cfg.maxPages, Math.max(startPage, endPage));
    for (let p = lo; p <= hi; p++) {
      pages.push({
        page: p,
        src: `${cfg.dir}/p${p}.jpg`,
        fileLabel: cfg.fileLabel
      });
    }
    return pages;
  }

  window.resolveSlideImages = resolveSlideImages;

  function moduleHasImages(moduleId) {
    return Boolean(SLIDE_IMAGE_MAP[moduleId]);
  }

  // Progress helpers
  function slideKey(modId, idx) {
    return `${modId}::${idx}`;
  }

  function getModuleSlideProgress(mod) {
    const total = (mod.slides || []).length;
    let done = 0;
    for (let i = 0; i < total; i++) {
      if (state.doneSlides[slideKey(mod.id, i)]) done++;
    }
    return { done, total, pct: total ? Math.round((done / total) * 100) : 0 };
  }

  function getGlobalProgress() {
    const mods = getModules();
    let total = 0;
    let done = 0;
    mods.forEach((m) => {
      const p = getModuleSlideProgress(m);
      total += p.total;
      done += p.done;
    });
    return { done, total, pct: total ? Math.round((done / total) * 100) : 0 };
  }

  function getModuleQuizStats(mod) {
    const quiz = mod.quiz || [];
    let answered = 0;
    let correct = 0;
    quiz.forEach((q, idx) => {
      const ans = state.quizAnswers[`${mod.id}::${idx}`];
      if (ans !== undefined) {
        answered++;
        if (ans === q.correct) correct++;
      }
    });
    return { answered, correct, total: quiz.length };
  }

  // Theme
  function applyTheme() {
    document.documentElement.setAttribute("data-theme", state.theme === "dark" ? "dark" : "light");
    const label = state.theme === "dark" ? "الوضع الفاتح" : "الوضع الداكن";
    const btn1 = document.getElementById("themeToggleLabel");
    const btn2 = document.getElementById("topbarThemeBtn");
    if (btn1) btn1.textContent = label;
    if (btn2) btn2.textContent = label;
  }

  function toggleTheme() {
    state.theme = state.theme === "dark" ? "light" : "dark";
    saveState();
    applyTheme();
  }

  // Sidebar & Navigation
  function renderSidebar() {
    const mods = getModules();
    const lectures = mods.filter((m) => m.type === "lecture");
    const sections = mods.filter((m) => m.type === "section");
    const qb = getQuestionBank();
    const gp = getGlobalProgress();

    document.getElementById("globalProgressPct").textContent = `${gp.pct}%`;
    document.getElementById("globalProgressFill").style.width = `${gp.pct}%`;
    document.getElementById("globalProgressMeta").textContent = `${gp.done} / ${gp.total} سلايد`;

    const nav = document.getElementById("sidebarNav");
    const activeView = state.view;
    const activeId = state.activeModuleId;

    let html = "";
    html += `<div class="nav-group">
      <div class="nav-group-title">التنقل السريع</div>
      <button class="nav-item ${activeView === "dashboard" ? "active" : ""}" data-nav="dashboard">
        <span class="nav-item-label">الصفحة الرئيسية</span>
      </button>
      <button class="nav-item ${activeView === "flashcards" ? "active" : ""}" data-nav="flashcards">
        <span class="nav-item-label">بطاقات المراجعة (Flashcards)</span>
        <span class="nav-item-badge">${mods.reduce((s, m) => s + (m.flashcards || []).length, 0)}</span>
      </button>`;

    if (qb.length > 0) {
      html += `<button class="nav-item ${activeView === "qbank" ? "active" : ""}" data-nav="qbank">
        <span class="nav-item-label">بنك أسئلة الفاينل</span>
        <span class="nav-item-badge">${qb.length}</span>
      </button>`;
    }
    html += `</div>`;

    if (lectures.length > 0) {
      html += `<div class="nav-group"><div class="nav-group-title">المحاضرات (${lectures.length})</div>`;
      lectures.forEach((m) => {
        const p = getModuleSlideProgress(m);
        const isDone = p.total > 0 && p.done === p.total;
        html += `<button class="nav-item ${activeView === "module" && activeId === m.id ? "active" : ""}" data-mod="${escapeHtml(m.id)}">
          <span class="nav-item-label">${escapeHtml(m.shortLabel)}: ${escapeHtml(m.arabicTitle)}</span>
          <span class="nav-item-badge ${isDone ? "done" : ""}">${p.done}/${p.total}</span>
        </button>`;
      });
      html += `</div>`;
    }

    if (sections.length > 0) {
      html += `<div class="nav-group"><div class="nav-group-title">السكاشن (${sections.length})</div>`;
      sections.forEach((m) => {
        const p = getModuleSlideProgress(m);
        const isDone = p.total > 0 && p.done === p.total;
        html += `<button class="nav-item ${activeView === "module" && activeId === m.id ? "active" : ""}" data-mod="${escapeHtml(m.id)}">
          <span class="nav-item-label">${escapeHtml(m.shortLabel)}: ${escapeHtml(m.arabicTitle)}</span>
          <span class="nav-item-badge ${isDone ? "done" : ""}">${p.done}/${p.total}</span>
        </button>`;
      });
      html += `</div>`;
    }

    nav.innerHTML = html;

    nav.querySelectorAll("[data-nav]").forEach((btn) => {
      btn.addEventListener("click", () => {
        ui.searchQuery = "";
        document.getElementById("globalSearchInput").value = "";
        navigateTo(btn.getAttribute("data-nav"));
        closeMobileSidebar();
      });
    });

    nav.querySelectorAll("[data-mod]").forEach((btn) => {
      btn.addEventListener("click", () => {
        ui.searchQuery = "";
        document.getElementById("globalSearchInput").value = "";
        openModule(btn.getAttribute("data-mod"));
        closeMobileSidebar();
      });
    });
  }

  function closeMobileSidebar() {
    if (window.innerWidth <= 900) {
      document.getElementById("appLayout").classList.add("sidebar-collapsed");
    }
  }

  function navigateTo(view) {
    state.view = view;
    if (view !== "module") state.activeModuleId = null;
    ui.fcIndex = 0;
    ui.fcFlipped = false;
    saveState();
    render();
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function openModule(moduleId, targetSlideIdx) {
    const mod = getModuleById(moduleId);
    if (!mod) return;
    state.view = "module";
    state.activeModuleId = moduleId;
    const savedIdx = state.focusIndex[moduleId] || 0;
    const idx = typeof targetSlideIdx === "number" ? targetSlideIdx : savedIdx;
    const clampedIdx = Math.max(0, Math.min(idx, (mod.slides || []).length - 1));
    ui.activeSlideIdx = clampedIdx;
    ui.viewerPageOffset = 0;
    ui.fcIndex = 0;
    ui.fcFlipped = false;
    ui.fcFilter = "all";
    state.focusIndex[moduleId] = clampedIdx;
    state.lastLocation = { view: "module", moduleId, slideIdx: clampedIdx };
    saveState();
    render();

    if (typeof targetSlideIdx === "number" && state.readingMode === "all") {
      setTimeout(() => scrollToSlideCard(clampedIdx), 40);
    } else {
      window.scrollTo({ top: 0, behavior: "instant" });
    }
  }

  // Dashboard View
  function renderDashboard(container) {
    const mods = getModules();
    const lectures = mods.filter((m) => m.type === "lecture");
    const sections = mods.filter((m) => m.type === "section");
    const qb = getQuestionBank();
    const gp = getGlobalProgress();
    const totalFc = mods.reduce((s, m) => s + (m.flashcards || []).length, 0);
    const totalQuiz = mods.reduce((s, m) => s + (m.quiz || []).length, 0);

    let resumeHtml = "";
    if (state.lastLocation && state.lastLocation.moduleId) {
      const lm = getModuleById(state.lastLocation.moduleId);
      if (lm) {
        resumeHtml = `<button class="btn btn-primary" id="resumeBtn" type="button">كمّل من آخر مكان: ${escapeHtml(lm.shortLabel)} — ${escapeHtml(lm.arabicTitle)}</button>`;
      }
    }

    let html = `
      <section class="hero-card">
        <div class="hero-kicker">منصة مذاكرة تفاعلية — تعمل بالكامل بدون إنترنت</div>
        <h2>مادة الرؤية بالحاسب (Computer Vision)</h2>
        <p>كل محاضرات وسكاشن ونوتبوكس المادة مشروحة كقصة واحدة متصلة بأسلوب الدكتور المصري، مع عارض السلايد الأصلي المتزامن جمب الشرح، وتنبيهات لتريكات الامتحان، وبطاقات مراجعة وكويز في آخر كل وحدة.</p>
        <div class="hero-actions">
          ${resumeHtml}
          <button class="btn btn-secondary" id="dashFcBtn" type="button">بطاقات المراجعة (${totalFc})</button>
          ${qb.length > 0 ? `<button class="btn btn-secondary" id="dashQbBtn" type="button">بنك أسئلة الفاينل (${qb.length})</button>` : ""}
        </div>
      </section>

      <section class="stats-strip">
        <div class="stat-box">
          <div class="stat-val">${gp.pct}%</div>
          <div class="stat-lbl">نسبة الإنجاز (${gp.done} / ${gp.total} سلايد)</div>
        </div>
        <div class="stat-box">
          <div class="stat-val">${lectures.length} + ${sections.length}</div>
          <div class="stat-lbl">محاضرات + سكاشن عملية ونظرية</div>
        </div>
        <div class="stat-box">
          <div class="stat-val">${totalFc}</div>
          <div class="stat-lbl">بطاقة مراجعة (Flashcards)</div>
        </div>
        <div class="stat-box">
          <div class="stat-val">${totalQuiz + qb.length}</div>
          <div class="stat-lbl">سؤال كويز وبنك أسئلة</div>
        </div>
      </section>
    `;

    function renderGroup(title, list) {
      if (!list.length) return "";
      let out = `<div class="section-heading"><h3>${title}</h3><span>${list.length} وحدات</span></div><div class="module-grid">`;
      list.forEach((m) => {
        const p = getModuleSlideProgress(m);
        const q = getModuleQuizStats(m);
        out += `
          <article class="module-card" data-open-mod="${escapeHtml(m.id)}">
            <div class="module-card-top">
              <span class="badge">${escapeHtml(m.shortLabel)}</span>
              <span class="badge ${p.pct === 100 ? "badge-ok" : "badge-muted"}">${p.pct}% (${p.done}/${p.total})</span>
            </div>
            <h4>${escapeHtml(m.arabicTitle)}</h4>
            <div class="module-card-en">${escapeHtml(m.title)}</div>
            <div class="progress-track"><div class="progress-fill" style="width:${p.pct}%"></div></div>
            <div class="module-card-meta">
              <span>${(m.slides || []).length} بطاقة شرح</span>
              <span>${(m.flashcards || []).length} Flashcards</span>
              <span>كويز: ${q.answered > 0 ? `${q.correct}/${q.total}` : `${q.total} سؤال`}</span>
            </div>
          </article>
        `;
      });
      out += `</div>`;
      return out;
    }

    html += renderGroup("المحاضرات (Lectures)", lectures);
    html += renderGroup("السكاشن (Sections)", sections);

    container.innerHTML = html;

    const resumeBtn = document.getElementById("resumeBtn");
    if (resumeBtn) {
      resumeBtn.addEventListener("click", () => {
        openModule(state.lastLocation.moduleId, state.lastLocation.slideIdx || 0);
      });
    }
    const dashFcBtn = document.getElementById("dashFcBtn");
    if (dashFcBtn) dashFcBtn.addEventListener("click", () => navigateTo("flashcards"));
    const dashQbBtn = document.getElementById("dashQbBtn");
    if (dashQbBtn) dashQbBtn.addEventListener("click", () => navigateTo("qbank"));

    container.querySelectorAll("[data-open-mod]").forEach((el) => {
      el.addEventListener("click", () => openModule(el.getAttribute("data-open-mod")));
    });
  }

  // Render single slide HTML card
  function buildSlideCardHtml(mod, slide, idx, isActive) {
    const done = Boolean(state.doneSlides[slideKey(mod.id, idx)]);
    const slidePages = resolveSlideImages(mod.id, slide.slideNum);
    let html = `<article class="slide-card ${done ? "is-done" : ""} ${isActive ? "active-synced" : ""}" id="slide-card-${idx}" data-slide-idx="${idx}">`;

    html += `<div class="slide-card-head">
      <div class="slide-badges">
        <span class="slide-num-badge">سلايد ${escapeHtml(slide.slideNum)}</span>
        ${slide.tag ? `<span class="badge badge-muted">${escapeHtml(slide.tag)}</span>` : ""}
      </div>
      <div style="display:flex;gap:6px;flex-wrap:wrap;">
        ${slidePages.length > 0 ? `<button class="btn btn-sm btn-secondary" type="button" data-open-lightbox="${idx}">عرض السلايد</button>` : ""}
        <button class="btn btn-sm ${done ? "btn-ok" : "btn-ghost"}" type="button" data-toggle-done="${idx}">
          ${done ? "تم الفهم" : "علّم كمفهوم"}
        </button>
      </div>
    </div>`;

    html += `<h3>${formatInline(slide.title)}</h3>`;

    if (slide.callback) {
      html += `<div class="callout callout-callback">
        <div class="callout-title">فاكر اللي شرحناه قبل كده؟</div>
        <div>${formatInline(slide.callback)}</div>
      </div>`;
    }

    if (slide.summary) {
      html += `<div class="slide-summary">${formatInline(slide.summary)}</div>`;
    }

    if (Array.isArray(slide.explanation) && slide.explanation.length > 0) {
      html += `<div class="slide-body">`;
      slide.explanation.forEach((p) => {
        html += `<p>${formatInline(p)}</p>`;
      });
      html += `</div>`;
    }

    if (Array.isArray(slide.points) && slide.points.length > 0) {
      html += `<ul class="slide-points">`;
      slide.points.forEach((pt) => {
        html += `<li>${formatInline(pt)}</li>`;
      });
      html += `</ul>`;
    }

    if (slide.formula) {
      html += `<div class="formula-block">${escapeHtml(slide.formula)}</div>`;
    }

    if (slide.table && Array.isArray(slide.table.headers) && Array.isArray(slide.table.rows)) {
      html += `<div class="data-table-wrap"><table class="data-table"><thead><tr>`;
      slide.table.headers.forEach((h) => {
        html += `<th>${formatInline(h)}</th>`;
      });
      html += `</tr></thead><tbody>`;
      slide.table.rows.forEach((row) => {
        html += `<tr>`;
        row.forEach((cell) => {
          html += `<td>${formatInline(cell)}</td>`;
        });
        html += `</tr>`;
      });
      html += `</tbody></table></div>`;
    }

    if (slide.code && slide.code.snippet) {
      html += `<div class="code-block">
        <div class="code-caption">
          <span>${formatInline(slide.code.caption || "كود عملي")}</span>
          <span dir="ltr">${escapeHtml(slide.code.lang || "python")}</span>
        </div>
        <pre>${escapeHtml(slide.code.snippet)}</pre>
      </div>`;
    }

    if (slide.example) {
      html += `<div class="callout callout-example">
        <div class="callout-title">مثال محلول خطوة بخطوة</div>
        <div>${formatInline(slide.example)}</div>
      </div>`;
    }

    if (slide.workNote) {
      html += `<div class="callout callout-work">
        <div class="callout-title">ربط بالشغل الحقيقي</div>
        <div>${formatInline(slide.workNote)}</div>
      </div>`;
    }

    if (slide.examTrap) {
      html += `<div class="callout callout-trap">
        <div class="callout-title">تريكة امتحان — متكرفش دي</div>
        <div>${formatInline(slide.examTrap)}</div>
      </div>`;
    }

    html += `</article>`;
    return html;
  }

  // Update ONLY the sticky viewer card in-place (zero full re-render, zero flicker)
  function updateStickyViewerInPlace(mod, slideIdx, pageOffset) {
    const viewerCard = document.getElementById("stickyViewerCard");
    if (!viewerCard || !mod) return;
    const slides = mod.slides || [];
    const slide = slides[slideIdx];
    if (!slide) return;

    ui.activeSlideIdx = slideIdx;
    const pages = resolveSlideImages(mod.id, slide.slideNum);
    const offset = Math.max(0, Math.min(pageOffset || 0, Math.max(0, pages.length - 1)));
    ui.viewerPageOffset = offset;

    // Highlight active card & active jump pill without re-rendering
    document.querySelectorAll(".slide-card.active-synced").forEach((el) => el.classList.remove("active-synced"));
    const activeCard = document.getElementById(`slide-card-${slideIdx}`);
    if (activeCard) activeCard.classList.add("active-synced");

    document.querySelectorAll(".jump-pill.active").forEach((el) => el.classList.remove("active"));
    const activePill = document.querySelector(`.jump-pill[data-jump-idx="${slideIdx}"]`);
    if (activePill) activePill.classList.add("active");

    const titleEl = document.getElementById("viewerTitle");
    const subEl = document.getElementById("viewerSub");
    const stageEl = document.getElementById("viewerStage");
    const controlsEl = document.getElementById("viewerControls");

    if (pages.length === 0) {
      titleEl.textContent = `سلايد ${slide.slideNum}`;
      subEl.textContent = "Notebook / Code";
      stageEl.innerHTML = `<div class="viewer-fallback">
        <strong>جزء عملي (Notebook / Script)</strong>
        البطاقة دي بتشرح كود وتطبيق عملي من ملفات النوتبوك أو السكربتات، ومفيش لها صفحة PDF مقابلة. ركّز في الكود والشرح على اليمين.
      </div>`;
      controlsEl.innerHTML = "";
      return;
    }

    const activePage = pages[offset];
    titleEl.textContent = `سلايد ${slide.slideNum} — صفحة ${activePage.page}`;
    subEl.textContent = activePage.fileLabel;

    // Update image without destroying wrapper if already an img
    let img = stageEl.querySelector("img");
    if (!img) {
      stageEl.innerHTML = `<img id="viewerSlideImg" src="" alt="سلايد أصلي">`;
      img = stageEl.querySelector("img");
      img.addEventListener("click", () => {
        openLightbox(
          resolveSlideImages(mod.id, (mod.slides[ui.activeSlideIdx] || {}).slideNum),
          ui.viewerPageOffset,
          `${mod.shortLabel} — سلايد ${(mod.slides[ui.activeSlideIdx] || {}).slideNum}`
        );
      });
    }
    if (img.getAttribute("src") !== activePage.src) {
      img.setAttribute("src", activePage.src);
    }
    img.setAttribute("alt", `${activePage.fileLabel} - صفحة ${activePage.page}`);

    let ctrlHtml = "";
    if (pages.length > 1) {
      ctrlHtml += `<div class="viewer-subpages">`;
      pages.forEach((pg, i) => {
        ctrlHtml += `<button class="subpage-btn ${i === offset ? "active" : ""}" type="button" data-subpage="${i}">صفحة ${pg.page}</button>`;
      });
      ctrlHtml += `</div>`;
    }

    ctrlHtml += `<div class="viewer-nav-row">
      <div style="display:flex;gap:6px;">
        <button class="btn btn-sm" type="button" id="viewerPrevPageBtn" ${offset === 0 ? "disabled" : ""}>الصفحة السابقة</button>
        <button class="btn btn-sm" type="button" id="viewerNextPageBtn" ${offset >= pages.length - 1 ? "disabled" : ""}>الصفحة التالية</button>
      </div>
      <button class="btn btn-secondary btn-sm" type="button" id="viewerZoomBtn">تكبير</button>
    </div>`;

    controlsEl.innerHTML = ctrlHtml;

    controlsEl.querySelectorAll("[data-subpage]").forEach((btn) => {
      btn.addEventListener("click", () => {
        updateStickyViewerInPlace(mod, slideIdx, parseInt(btn.getAttribute("data-subpage"), 10));
      });
    });

    const prevBtn = document.getElementById("viewerPrevPageBtn");
    const nextBtn = document.getElementById("viewerNextPageBtn");
    const zoomBtn = document.getElementById("viewerZoomBtn");
    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        if (ui.viewerPageOffset > 0) updateStickyViewerInPlace(mod, slideIdx, ui.viewerPageOffset - 1);
      });
    }
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        if (ui.viewerPageOffset < pages.length - 1) updateStickyViewerInPlace(mod, slideIdx, ui.viewerPageOffset + 1);
      });
    }
    if (zoomBtn) {
      zoomBtn.addEventListener("click", () => {
        openLightbox(pages, ui.viewerPageOffset, `${mod.shortLabel} — سلايد ${slide.slideNum}`);
      });
    }
  }

  function scrollToSlideCard(idx) {
    const el = document.getElementById(`slide-card-${idx}`);
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY - 72;
    window.scrollTo({ top, behavior: "smooth" });
  }

  // Module View
  function renderModuleView(container, mod) {
    const hasImages = moduleHasImages(mod.id);
    const slides = mod.slides || [];
    const prog = getModuleSlideProgress(mod);
    const focusIdx = Math.max(0, Math.min(state.focusIndex[mod.id] || 0, Math.max(0, slides.length - 1)));
    ui.activeSlideIdx = state.readingMode === "focus" ? focusIdx : Math.min(ui.activeSlideIdx, Math.max(0, slides.length - 1));

    const contentArea = document.getElementById("mainContent");
    if (hasImages && state.showViewer) {
      contentArea.classList.add("wide-split");
    } else {
      contentArea.classList.remove("wide-split");
    }

    let html = `
      <section class="module-header">
        <div class="module-header-top">
          <div>
            <span class="badge">${escapeHtml(mod.shortLabel)}</span>
            <span class="badge badge-muted">${prog.done} / ${prog.total} مفهوم (${prog.pct}%)</span>
          </div>
          <button class="btn btn-ghost btn-sm" id="backToDashBtn" type="button">الرجوع للرئيسية</button>
        </div>
        <h2>${escapeHtml(mod.arabicTitle)}</h2>
        <div class="module-en-subtitle">${escapeHtml(mod.title)}</div>
        <div class="source-files-list">
          ${(mod.sourceFiles || []).map((f) => `<span class="source-chip">${escapeHtml(f)}</span>`).join("")}
        </div>
        <p class="module-overview">${formatInline(mod.overview)}</p>
        ${mod.workExample ? `<div class="callout callout-work"><div class="callout-title">ربط بالشغل الحقيقي</div><div>${formatInline(mod.workExample)}</div></div>` : ""}
        ${Array.isArray(mod.keyTakeaways) && mod.keyTakeaways.length ? `
          <div class="takeaways-box">
            <h4>أهم نقط لازم تطلع بيها للفاينل</h4>
            <ul>${mod.keyTakeaways.map((t) => `<li>${formatInline(t)}</li>`).join("")}</ul>
          </div>` : ""}
      </section>

      <section class="module-toolbar">
        <div class="toolbar-group">
          <div class="segmented" role="group" aria-label="وضع القراءة">
            <button type="button" id="modeAllBtn" class="${state.readingMode === "all" ? "active" : ""}">كل السلايدز</button>
            <button type="button" id="modeFocusBtn" class="${state.readingMode === "focus" ? "active" : ""}">وضع التركيز — سلايد بسلايد</button>
          </div>
          ${hasImages ? `<button class="btn btn-sm btn-secondary" type="button" id="toggleViewerBtn">${state.showViewer ? "إخفاء سلايد الـ PDF" : "إظهار سلايد الـ PDF جمب الشرح"}</button>` : ""}
        </div>
        <div class="toolbar-group">
          <a class="btn btn-sm btn-ghost" href="#module-flashcards">Flashcards (${(mod.flashcards || []).length})</a>
          <a class="btn btn-sm btn-ghost" href="#module-quiz">الكويز (${(mod.quiz || []).length})</a>
          <button class="btn btn-sm btn-ok" type="button" id="markAllDoneBtn">تحديد الكل كمفهوم</button>
        </div>
      </section>

      <section class="jump-bar" aria-label="الانتقال السريع للسلايدز">
        ${slides.map((s, i) => {
          const isDone = Boolean(state.doneSlides[slideKey(mod.id, i)]);
          const isAct = i === ui.activeSlideIdx;
          return `<button type="button" class="jump-pill ${isDone ? "done" : ""} ${isAct ? "active" : ""}" data-jump-idx="${i}">${escapeHtml(s.slideNum)}</button>`;
        }).join("")}
      </section>
    `;

    const splitClass = hasImages ? (state.showViewer ? "module-split" : "module-split viewer-hidden") : "module-split viewer-hidden";
    html += `<div class="${splitClass}" id="moduleSplit">`;

    // Slides Column (Right in RTL)
    html += `<div class="slides-column">`;
    if (state.readingMode === "focus" && slides.length > 0) {
      html += `
        <div class="focus-nav">
          <button class="btn btn-sm" type="button" id="focusPrevBtn" ${focusIdx === 0 ? "disabled" : ""}>السلايد السابق (سهم يمين)</button>
          <span class="focus-hint">سلايد ${focusIdx + 1} من ${slides.length}</span>
          <button class="btn btn-sm btn-primary" type="button" id="focusNextBtn" ${focusIdx >= slides.length - 1 ? "disabled" : ""}>السلايد التالي (سهم شمال)</button>
        </div>
      `;
      html += buildSlideCardHtml(mod, slides[focusIdx], focusIdx, true);
      html += `
        <div class="focus-nav">
          <button class="btn btn-sm" type="button" id="focusPrevBtn2" ${focusIdx === 0 ? "disabled" : ""}>السلايد السابق</button>
          <span class="focus-hint">استخدم أسهم الكيبورد للتنقل السريع</span>
          <button class="btn btn-sm btn-primary" type="button" id="focusNextBtn2" ${focusIdx >= slides.length - 1 ? "disabled" : ""}>السلايد التالي</button>
        </div>
      `;
    } else {
      slides.forEach((s, i) => {
        html += buildSlideCardHtml(mod, s, i, i === ui.activeSlideIdx);
      });
    }
    html += `</div>`;

    // Sticky Viewer Column (Left in RTL)
    html += `<aside class="viewer-column">
      <div class="viewer-card" id="stickyViewerCard">
        <div class="viewer-header">
          <div class="viewer-title" id="viewerTitle">السلايد الأصلي</div>
          <div class="viewer-sub" id="viewerSub"></div>
        </div>
        <div class="viewer-stage" id="viewerStage"></div>
        <div class="viewer-controls" id="viewerControls"></div>
      </div>
    </aside>`;

    html += `</div>`; // end module-split

    // Module Flashcards + Quiz containers
    html += `<section class="panel-section" id="module-flashcards"></section>`;
    html += `<section class="panel-section" id="module-quiz"></section>`;

    container.innerHTML = html;

    // Bind Header & Toolbar events
    document.getElementById("backToDashBtn").addEventListener("click", () => navigateTo("dashboard"));

    document.getElementById("modeAllBtn").addEventListener("click", () => {
      state.readingMode = "all";
      saveState();
      render();
    });

    document.getElementById("modeFocusBtn").addEventListener("click", () => {
      state.readingMode = "focus";
      state.focusIndex[mod.id] = ui.activeSlideIdx;
      saveState();
      render();
    });

    const toggleViewerBtn = document.getElementById("toggleViewerBtn");
    if (toggleViewerBtn) {
      toggleViewerBtn.addEventListener("click", () => {
        state.showViewer = !state.showViewer;
        saveState();
        render();
      });
    }

    document.getElementById("markAllDoneBtn").addEventListener("click", () => {
      slides.forEach((_, i) => {
        state.doneSlides[slideKey(mod.id, i)] = true;
      });
      saveState();
      render();
    });

    // Jump pills
    container.querySelectorAll("[data-jump-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = parseInt(btn.getAttribute("data-jump-idx"), 10);
        state.focusIndex[mod.id] = idx;
        state.lastLocation = { view: "module", moduleId: mod.id, slideIdx: idx };
        saveState();
        if (state.readingMode === "focus") {
          render();
        } else {
          updateStickyViewerInPlace(mod, idx, 0);
          scrollToSlideCard(idx);
        }
      });
    });

    // Slide card click -> sync viewer immediately; done toggle button
    container.querySelectorAll(".slide-card").forEach((card) => {
      card.addEventListener("click", (e) => {
        if (e.target.closest("button")) return;
        const idx = parseInt(card.getAttribute("data-slide-idx"), 10);
        if (hasImages && state.showViewer) {
          updateStickyViewerInPlace(mod, idx, 0);
        }
      });
    });

    container.querySelectorAll("[data-open-lightbox]").forEach((btn) => {
      btn.addEventListener("click", (e) => {
        e.stopPropagation();
        const idx = parseInt(btn.getAttribute("data-open-lightbox"), 10);
        const s = slides[idx];
        if (!s) return;
        const pages = resolveSlideImages(mod.id, s.slideNum);
        if (pages.length > 0) {
          openLightbox(pages, 0, `${mod.shortLabel} — سلايد ${s.slideNum}`);
        }
      });
    });

    container.querySelectorAll("[data-toggle-done]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = parseInt(btn.getAttribute("data-toggle-done"), 10);
        const k = slideKey(mod.id, idx);
        if (state.doneSlides[k]) delete state.doneSlides[k];
        else state.doneSlides[k] = true;
        saveState();
        // Update button, card, pill, and sidebar without jumping scroll
        const isDone = Boolean(state.doneSlides[k]);
        btn.textContent = isDone ? "تم الفهم" : "علّم كمفهوم";
        btn.className = `btn btn-sm ${isDone ? "btn-ok" : "btn-ghost"}`;
        const card = document.getElementById(`slide-card-${idx}`);
        if (card) card.classList.toggle("is-done", isDone);
        const pill = container.querySelector(`.jump-pill[data-jump-idx="${idx}"]`);
        if (pill) pill.classList.toggle("done", isDone);
        renderSidebar();
      });
    });

    // Focus navigation buttons
    function stepFocus(delta) {
      const next = Math.max(0, Math.min(slides.length - 1, (state.focusIndex[mod.id] || 0) + delta));
      state.focusIndex[mod.id] = next;
      ui.activeSlideIdx = next;
      ui.viewerPageOffset = 0;
      state.lastLocation = { view: "module", moduleId: mod.id, slideIdx: next };
      saveState();
      render();
    }

    ["focusPrevBtn", "focusPrevBtn2"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.addEventListener("click", () => stepFocus(-1));
    });
    ["focusNextBtn", "focusNextBtn2"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.addEventListener("click", () => stepFocus(1));
    });

    // Initialize sticky viewer
    if (hasImages && state.showViewer) {
      updateStickyViewerInPlace(mod, ui.activeSlideIdx, ui.viewerPageOffset);
    }

    // Render embedded Flashcards & Quiz
    renderFlashcardsWidget(document.getElementById("module-flashcards"), [
      { mod, cards: mod.flashcards || [] }
    ], false);

    renderQuizWidget(document.getElementById("module-quiz"), mod);
  }

  // Flashcards Widget (works for both per-module and Global Flashcards Hub)
  function renderFlashcardsWidget(el, modGroups, isGlobalHub) {
    if (!el) return;
    let allCards = [];
    modGroups.forEach((grp) => {
      (grp.cards || []).forEach((c, idx) => {
        allCards.push({
          key: `${grp.mod.id}::${idx}`,
          modId: grp.mod.id,
          modLabel: `${grp.mod.shortLabel}: ${grp.mod.arabicTitle}`,
          card: c
        });
      });
    });

    if (isGlobalHub && ui.hubModuleFilter !== "all") {
      allCards = allCards.filter((item) => item.modId === ui.hubModuleFilter);
    }

    let filtered = allCards.filter((item) => {
      if (ui.fcFilter === "secondOrder") return Boolean(item.card.secondOrder);
      if (ui.fcFilter === "review") return state.fcStatus[item.key] === "review";
      return true;
    });

    if (ui.fcIndex >= filtered.length) ui.fcIndex = 0;

    const knownCount = allCards.filter((i) => state.fcStatus[i.key] === "known").length;
    const reviewCount = allCards.filter((i) => state.fcStatus[i.key] === "review").length;
    const soCount = allCards.filter((i) => i.card.secondOrder).length;

    let html = `
      <div class="panel-head">
        <div>
          <h3>${isGlobalHub ? "مركز بطاقات المراجعة (Flashcards Hub)" : "بطاقات المراجعة السريعة (Flashcards)"}</h3>
          <div style="font-size:12.5px;color:var(--text-muted);margin-top:2px;">عرفتها تمام: ${knownCount} | محتاج مراجعة: ${reviewCount} | الإجمالي: ${allCards.length}</div>
        </div>
        <div class="segmented">
          <button type="button" data-fc-mode="flip" class="${ui.fcMode === "flip" ? "active" : ""}">وضع التقليب (Flip)</button>
          <button type="button" data-fc-mode="list" class="${ui.fcMode === "list" ? "active" : ""}">جدول مراجعة (List)</button>
        </div>
      </div>
    `;

    if (isGlobalHub) {
      const mods = getModules();
      html += `<div class="filter-row">
        <button type="button" class="filter-pill ${ui.hubModuleFilter === "all" ? "active" : ""}" data-hub-mod="all">كل المادة (${mods.reduce((s, m) => s + (m.flashcards || []).length, 0)})</button>
        ${mods.map((m) => `<button type="button" class="filter-pill ${ui.hubModuleFilter === m.id ? "active" : ""}" data-hub-mod="${escapeHtml(m.id)}">${escapeHtml(m.shortLabel)}</button>`).join("")}
      </div>`;
    }

    html += `<div class="filter-row">
      <button type="button" class="filter-pill ${ui.fcFilter === "all" ? "active" : ""}" data-fc-filter="all">الكل (${allCards.length})</button>
      <button type="button" class="filter-pill ${ui.fcFilter === "secondOrder" ? "active" : ""}" data-fc-filter="secondOrder">تفكير عميق — Second-Order (${soCount})</button>
      <button type="button" class="filter-pill ${ui.fcFilter === "review" ? "active" : ""}" data-fc-filter="review">محتاج أراجعها تاني (${reviewCount})</button>
    </div>`;

    if (filtered.length === 0) {
      html += `<div class="empty-state">مفيش بطاقات مطابقة للفلتر ده حالياً.</div>`;
    } else if (ui.fcMode === "list") {
      html += `<div class="data-table-wrap"><table class="data-table"><thead><tr>
        <th style="width:38%">السؤال (Front)</th>
        <th style="width:44%">الإجابة (Back)</th>
        <th style="width:18%">الحالة</th>
      </tr></thead><tbody>`;
      filtered.forEach((item) => {
        const st = state.fcStatus[item.key];
        html += `<tr>
          <td>
            <div style="margin-bottom:4px;">
              <span class="badge badge-muted">${escapeHtml(item.card.type || "مراجعة")}</span>
              ${item.card.secondOrder ? `<span class="badge">Second-Order</span>` : ""}
              ${item.card.contextDependent ? `<span class="badge badge-warn">معنى حسب السياق</span>` : ""}
            </div>
            ${formatInline(item.card.front)}
          </td>
          <td>${formatInline(item.card.back)}</td>
          <td>
            <div style="display:flex;flex-direction:column;gap:5px;">
              <button type="button" class="btn btn-sm ${st === "known" ? "btn-ok" : "btn-ghost"}" data-fc-mark="known" data-fc-key="${escapeHtml(item.key)}">عرفتها تمام</button>
              <button type="button" class="btn btn-sm ${st === "review" ? "btn-warn" : "btn-ghost"}" data-fc-mark="review" data-fc-key="${escapeHtml(item.key)}">محتاج أراجعها تاني</button>
            </div>
          </td>
        </tr>`;
      });
      html += `</tbody></table></div>`;
    } else {
      const cur = filtered[ui.fcIndex];
      const st = state.fcStatus[cur.key];
      html += `
        <div class="flashcard-stage" id="flashcardStage" tabindex="0" role="button" aria-label="اضغط لقلب البطاقة">
          <div class="fc-meta-row">
            <span class="fc-side-tag">${ui.fcFlipped ? "الإجابة (Back)" : "السؤال (Front)"} — بطاقة ${ui.fcIndex + 1} من ${filtered.length}</span>
            <div style="display:flex;flex-wrap:wrap;gap:6px;">
              ${isGlobalHub ? `<span class="badge badge-muted">${escapeHtml(cur.modLabel)}</span>` : ""}
              <span class="badge badge-muted">${escapeHtml(cur.card.type || "مراجعة")}</span>
              ${cur.card.secondOrder ? `<span class="badge">Second-Order</span>` : ""}
              ${cur.card.contextDependent ? `<span class="badge badge-warn">معنى حسب السياق</span>` : ""}
            </div>
          </div>
          <div class="fc-text">${formatInline(ui.fcFlipped ? cur.card.back : cur.card.front)}</div>
          <div class="fc-hint">اضغط على البطاقة أو اضغط مسافة (Space) لقلب الوجه</div>
        </div>
        <div class="fc-controls">
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="btn btn-sm" id="fcPrevBtn" ${ui.fcIndex === 0 ? "disabled" : ""}>البطاقة السابقة</button>
            <button type="button" class="btn btn-sm btn-secondary" id="fcFlipBtn">${ui.fcFlipped ? "اعرض السؤال" : "اعرض الإجابة"}</button>
            <button type="button" class="btn btn-sm" id="fcNextBtn" ${ui.fcIndex >= filtered.length - 1 ? "disabled" : ""}>البطاقة التالية</button>
          </div>
          <div style="display:flex;gap:8px;flex-wrap:wrap;">
            <button type="button" class="btn btn-sm ${st === "known" ? "btn-ok" : "btn-ghost"}" data-fc-mark="known" data-fc-key="${escapeHtml(cur.key)}">عرفتها تمام</button>
            <button type="button" class="btn btn-sm ${st === "review" ? "btn-warn" : "btn-ghost"}" data-fc-mark="review" data-fc-key="${escapeHtml(cur.key)}">محتاج أراجعها تاني</button>
          </div>
        </div>
      `;
    }

    el.innerHTML = html;

    el.querySelectorAll("[data-fc-mode]").forEach((btn) => {
      btn.addEventListener("click", () => {
        ui.fcMode = btn.getAttribute("data-fc-mode");
        renderFlashcardsWidget(el, modGroups, isGlobalHub);
      });
    });

    el.querySelectorAll("[data-fc-filter]").forEach((btn) => {
      btn.addEventListener("click", () => {
        ui.fcFilter = btn.getAttribute("data-fc-filter");
        ui.fcIndex = 0;
        ui.fcFlipped = false;
        renderFlashcardsWidget(el, modGroups, isGlobalHub);
      });
    });

    el.querySelectorAll("[data-hub-mod]").forEach((btn) => {
      btn.addEventListener("click", () => {
        ui.hubModuleFilter = btn.getAttribute("data-hub-mod");
        ui.fcIndex = 0;
        ui.fcFlipped = false;
        renderFlashcardsWidget(el, modGroups, isGlobalHub);
      });
    });

    el.querySelectorAll("[data-fc-mark]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.getAttribute("data-fc-key");
        const mark = btn.getAttribute("data-fc-mark");
        if (state.fcStatus[key] === mark) delete state.fcStatus[key];
        else state.fcStatus[key] = mark;
        saveState();
        renderFlashcardsWidget(el, modGroups, isGlobalHub);
      });
    });

    const stage = document.getElementById("flashcardStage");
    if (stage) {
      stage.addEventListener("click", () => {
        ui.fcFlipped = !ui.fcFlipped;
        renderFlashcardsWidget(el, modGroups, isGlobalHub);
      });
    }
    const flipBtn = document.getElementById("fcFlipBtn");
    if (flipBtn) {
      flipBtn.addEventListener("click", () => {
        ui.fcFlipped = !ui.fcFlipped;
        renderFlashcardsWidget(el, modGroups, isGlobalHub);
      });
    }
    const prevBtn = document.getElementById("fcPrevBtn");
    if (prevBtn) {
      prevBtn.addEventListener("click", () => {
        if (ui.fcIndex > 0) {
          ui.fcIndex--;
          ui.fcFlipped = false;
          renderFlashcardsWidget(el, modGroups, isGlobalHub);
        }
      });
    }
    const nextBtn = document.getElementById("fcNextBtn");
    if (nextBtn) {
      nextBtn.addEventListener("click", () => {
        if (ui.fcIndex < filtered.length - 1) {
          ui.fcIndex++;
          ui.fcFlipped = false;
          renderFlashcardsWidget(el, modGroups, isGlobalHub);
        }
      });
    }
  }

  // Per-Module Interactive Quiz
  function renderQuizWidget(el, mod) {
    if (!el) return;
    const quiz = mod.quiz || [];
    const stats = getModuleQuizStats(mod);

    let html = `
      <div class="panel-head">
        <div>
          <h3>كويز تفاعلي على ${escapeHtml(mod.shortLabel)}</h3>
          <div style="font-size:12.5px;color:var(--text-muted);margin-top:2px;">النتيجة: ${stats.correct} صح من ${stats.total} (أجبت على ${stats.answered})</div>
        </div>
        <div style="display:flex;gap:8px;align-items:center;">
          <span class="badge ${stats.answered === stats.total && stats.total > 0 ? "badge-ok" : ""}">${stats.correct} / ${stats.total}</span>
          <button type="button" class="btn btn-sm btn-ghost" id="resetQuizBtn">إعادة الكويز</button>
        </div>
      </div>
    `;

    quiz.forEach((item, qIdx) => {
      const k = `${mod.id}::${qIdx}`;
      const chosen = state.quizAnswers[k];
      const answered = chosen !== undefined;
      html += `<div class="quiz-item">
        <div class="quiz-q">سؤال ${qIdx + 1}: ${formatInline(item.q)}</div>
        <div class="quiz-options">`;
      (item.options || []).forEach((opt, optIdx) => {
        let cls = "quiz-opt";
        if (answered) {
          if (optIdx === item.correct) cls += " correct";
          else if (optIdx === chosen && chosen !== item.correct) cls += " wrong";
        }
        html += `<button type="button" class="${cls}" data-q="${qIdx}" data-opt="${optIdx}" ${answered ? "disabled" : ""}>${formatInline(opt)}</button>`;
      });
      html += `</div>`;
      if (answered) {
        const ok = chosen === item.correct;
        html += `<div class="quiz-feedback ${ok ? "ok" : "err"}">
          <strong>${ok ? "إجابة صحيحة — تمام!" : "إجابة غير صحيحة — راجع السبب:"}</strong><br>
          ${formatInline(item.explanation)}
        </div>`;
      }
      html += `</div>`;
    });

    el.innerHTML = html;

    el.querySelectorAll("[data-q]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const qIdx = parseInt(btn.getAttribute("data-q"), 10);
        const optIdx = parseInt(btn.getAttribute("data-opt"), 10);
        state.quizAnswers[`${mod.id}::${qIdx}`] = optIdx;
        saveState();
        renderQuizWidget(el, mod);
      });
    });

    const resetBtn = document.getElementById("resetQuizBtn");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        quiz.forEach((_, qIdx) => delete state.quizAnswers[`${mod.id}::${qIdx}`]);
        saveState();
        renderQuizWidget(el, mod);
      });
    }
  }

  // Global Flashcards Hub View
  function renderFlashcardsHub(container) {
    document.getElementById("mainContent").classList.remove("wide-split");
    container.innerHTML = `<section class="panel-section" style="margin-top:0;" id="globalFcHost"></section>`;
    const groups = getModules().map((mod) => ({ mod, cards: mod.flashcards || [] }));
    renderFlashcardsWidget(document.getElementById("globalFcHost"), groups, true);
  }

  // Interactive Question Bank View
  function renderQuestionBankView(container) {
    document.getElementById("mainContent").classList.remove("wide-split");
    const qb = getQuestionBank();
    const categories = Array.from(new Set(qb.map((q) => q.category || "عام")));

    const indexed = qb.map((item, idx) => ({ item, idx }));
    const visible = ui.qbCategory === "all"
      ? indexed
      : indexed.filter((x) => (x.item.category || "عام") === ui.qbCategory);

    let answered = 0;
    let correct = 0;
    visible.forEach(({ item, idx }) => {
      const a = state.qbAnswers[String(idx)];
      if (a !== undefined) {
        answered++;
        if (a === item.correct) correct++;
      }
    });

    let html = `<section class="panel-section" style="margin-top:0;">
      <div class="panel-head">
        <div>
          <h3>بنك أسئلة الفاينل التفاعلي</h3>
          <div style="font-size:12.5px;color:var(--text-muted);margin-top:2px;">النتيجة في القسم الحالي: ${correct} صح من ${visible.length} (أجبت على ${answered})</div>
        </div>
        <div style="display:flex;gap:8px;align-items:center;">
          <span class="badge">${correct} / ${visible.length}</span>
          <button type="button" class="btn btn-sm btn-ghost" id="resetQbBtn">إعادة تصفير البنك</button>
        </div>
      </div>

      <div class="filter-row">
        <button type="button" class="filter-pill ${ui.qbCategory === "all" ? "active" : ""}" data-qb-cat="all">الكل (${qb.length})</button>
        ${categories.map((cat) => {
          const count = qb.filter((q) => (q.category || "عام") === cat).length;
          return `<button type="button" class="filter-pill ${ui.qbCategory === cat ? "active" : ""}" data-qb-cat="${escapeHtml(cat)}">${escapeHtml(cat)} (${count})</button>`;
        }).join("")}
      </div>
    `;

    visible.forEach(({ item, idx }, displayIdx) => {
      const chosen = state.qbAnswers[String(idx)];
      const isAns = chosen !== undefined;
      html += `<div class="quiz-item">
        <div style="margin-bottom:6px;"><span class="badge badge-muted">${escapeHtml(item.category || "عام")}</span></div>
        <div class="quiz-q">سؤال ${displayIdx + 1}: ${formatInline(item.q)}</div>
        <div class="quiz-options">`;
      (item.options || []).forEach((opt, optIdx) => {
        let cls = "quiz-opt";
        if (isAns) {
          if (optIdx === item.correct) cls += " correct";
          else if (optIdx === chosen && chosen !== item.correct) cls += " wrong";
        }
        html += `<button type="button" class="${cls}" data-qb-idx="${idx}" data-qb-opt="${optIdx}" ${isAns ? "disabled" : ""}>${formatInline(opt)}</button>`;
      });
      html += `</div>`;
      if (isAns) {
        const ok = chosen === item.correct;
        html += `<div class="quiz-feedback ${ok ? "ok" : "err"}">
          <strong>${ok ? "إجابة صحيحة — ممتاز!" : "إجابة غير صحيحة — راجع التفسير:"}</strong><br>
          ${formatInline(item.explanation)}
        </div>`;
      }
      html += `</div>`;
    });

    html += `</section>`;
    container.innerHTML = html;

    container.querySelectorAll("[data-qb-cat]").forEach((btn) => {
      btn.addEventListener("click", () => {
        ui.qbCategory = btn.getAttribute("data-qb-cat");
        renderQuestionBankView(container);
      });
    });

    container.querySelectorAll("[data-qb-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = btn.getAttribute("data-qb-idx");
        const opt = parseInt(btn.getAttribute("data-qb-opt"), 10);
        state.qbAnswers[idx] = opt;
        saveState();
        renderQuestionBankView(container);
      });
    });

    const resetBtn = document.getElementById("resetQbBtn");
    if (resetBtn) {
      resetBtn.addEventListener("click", () => {
        state.qbAnswers = {};
        saveState();
        renderQuestionBankView(container);
      });
    }
  }

  // Global Instant Search View
  function renderSearchView(container, query) {
    document.getElementById("mainContent").classList.remove("wide-split");
    const q = query.trim().toLowerCase();
    const results = [];

    getModules().forEach((mod) => {
      (mod.slides || []).forEach((s, idx) => {
        const hay = [
          s.title,
          s.summary,
          (s.explanation || []).join(" "),
          (s.points || []).join(" "),
          s.formula || "",
          s.callback || "",
          s.example || "",
          s.workNote || "",
          s.examTrap || ""
        ].join(" ").toLowerCase();

        if (hay.includes(q)) {
          results.push({
            modId: mod.id,
            slideIdx: idx,
            meta: `${mod.shortLabel} — ${mod.arabicTitle} — سلايد ${s.slideNum}`,
            title: s.title,
            snippet: s.summary || (s.explanation && s.explanation[0]) || ""
          });
        }
      });
    });

    let html = `<section class="panel-section" style="margin-top:0;">
      <div class="panel-head">
        <h3>نتائج البحث عن: "${escapeHtml(query)}"</h3>
        <span class="badge">${results.length} نتيجة</span>
      </div>`;

    if (results.length === 0) {
      html += `<div class="empty-state">مفيش نتائج مطابقة. جرّب كلمة تانية بالعربي أو المصطلح الإنجليزي.</div>`;
    } else {
      results.slice(0, 60).forEach((r) => {
        html += `<div class="search-result-card" data-sr-mod="${escapeHtml(r.modId)}" data-sr-idx="${r.slideIdx}">
          <div class="search-result-meta">${escapeHtml(r.meta)}</div>
          <div style="font-weight:600;margin-bottom:4px;">${formatInline(r.title)}</div>
          <div style="font-size:13.5px;color:var(--text-secondary);">${formatInline(r.snippet)}</div>
        </div>`;
      });
    }
    html += `</section>`;
    container.innerHTML = html;

    container.querySelectorAll("[data-sr-mod]").forEach((card) => {
      card.addEventListener("click", () => {
        const modId = card.getAttribute("data-sr-mod");
        const idx = parseInt(card.getAttribute("data-sr-idx"), 10);
        ui.searchQuery = "";
        document.getElementById("globalSearchInput").value = "";
        openModule(modId, idx);
      });
    });
  }

  // Lightbox controls
  function openLightbox(pages, startIndex, title) {
    if (!pages || !pages.length) return;
    ui.lightboxPages = pages;
    ui.lightboxIndex = Math.max(0, Math.min(startIndex || 0, pages.length - 1));
    ui.lightboxTitle = title || "السلايد";
    const modal = document.getElementById("lightboxModal");
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    renderLightboxFrame();
  }

  function renderLightboxFrame() {
    const pages = ui.lightboxPages;
    if (!pages.length) return;
    const pg = pages[ui.lightboxIndex];
    document.getElementById("lightboxTitle").textContent = `${ui.lightboxTitle} — ${pg.fileLabel} (صفحة ${pg.page})`;
    document.getElementById("lightboxImg").src = pg.src;
    document.getElementById("lightboxCounter").textContent = `${ui.lightboxIndex + 1} / ${pages.length}`;
    document.getElementById("lightboxPrevBtn").disabled = ui.lightboxIndex === 0;
    document.getElementById("lightboxNextBtn").disabled = ui.lightboxIndex >= pages.length - 1;
  }

  function closeLightbox() {
    const modal = document.getElementById("lightboxModal");
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
  }

  // Scroll auto-sync (lightweight requestAnimationFrame)
  function onScrollSync() {
    if (state.view !== "module" || state.readingMode !== "all" || !state.showViewer || ui.searchQuery.trim()) return;
    const mod = getModuleById(state.activeModuleId);
    if (!mod || !moduleHasImages(mod.id)) return;
    if (ui.scrollRaf) return;

    ui.scrollRaf = window.requestAnimationFrame(() => {
      ui.scrollRaf = null;
      const cards = document.querySelectorAll(".slide-card[data-slide-idx]");
      if (!cards.length) return;
      const anchorY = 140;
      let bestIdx = 0;
      let bestDist = Infinity;
      cards.forEach((card) => {
        const rect = card.getBoundingClientRect();
        const dist = Math.abs(rect.top - anchorY);
        if (rect.top <= anchorY + 80 && rect.bottom >= 70) {
          if (dist < bestDist) {
            bestDist = dist;
            bestIdx = parseInt(card.getAttribute("data-slide-idx"), 10);
          }
        }
      });
      if (bestDist === Infinity) {
        // Fallback: closest card top to anchorY
        cards.forEach((card) => {
          const dist = Math.abs(card.getBoundingClientRect().top - anchorY);
          if (dist < bestDist) {
            bestDist = dist;
            bestIdx = parseInt(card.getAttribute("data-slide-idx"), 10);
          }
        });
      }
      if (bestIdx !== ui.activeSlideIdx) {
        updateStickyViewerInPlace(mod, bestIdx, 0);
      }
    });
  }

  // Master Render
  function render() {
    applyTheme();
    renderSidebar();
    const container = document.getElementById("mainContent");
    const crumb = document.getElementById("topbarCrumb");

    if (ui.searchQuery.trim().length > 0) {
      crumb.textContent = "نتائج البحث";
      renderSearchView(container, ui.searchQuery);
      return;
    }

    if (state.view === "module" && state.activeModuleId) {
      const mod = getModuleById(state.activeModuleId);
      if (mod) {
        crumb.textContent = `${mod.shortLabel} — ${mod.arabicTitle}`;
        renderModuleView(container, mod);
        return;
      }
    }

    if (state.view === "flashcards") {
      crumb.textContent = "بطاقات المراجعة (Flashcards Hub)";
      renderFlashcardsHub(container);
      return;
    }

    if (state.view === "qbank") {
      crumb.textContent = "بنك أسئلة الفاينل";
      renderQuestionBankView(container);
      return;
    }

    crumb.textContent = "الصفحة الرئيسية";
    container.classList.remove("wide-split");
    renderDashboard(container);
  }

  // Global Event Listeners
  function initEvents() {
    document.getElementById("themeToggleBtn").addEventListener("click", toggleTheme);
    document.getElementById("topbarThemeBtn").addEventListener("click", toggleTheme);

    const layout = document.getElementById("appLayout");
    if (window.innerWidth <= 900) layout.classList.add("sidebar-collapsed");

    document.getElementById("sidebarToggleBtn").addEventListener("click", () => {
      layout.classList.toggle("sidebar-collapsed");
    });
    document.getElementById("sidebarCloseBtn").addEventListener("click", () => {
      layout.classList.add("sidebar-collapsed");
    });
    document.getElementById("sidebarBackdrop").addEventListener("click", () => {
      layout.classList.add("sidebar-collapsed");
    });

    document.getElementById("globalSearchInput").addEventListener("input", (e) => {
      ui.searchQuery = e.target.value;
      render();
    });

    // Lightbox events
    document.getElementById("lightboxCloseBtn").addEventListener("click", closeLightbox);
    document.getElementById("lightboxBackdrop").addEventListener("click", closeLightbox);
    document.getElementById("lightboxPrevBtn").addEventListener("click", () => {
      if (ui.lightboxIndex > 0) {
        ui.lightboxIndex--;
        renderLightboxFrame();
      }
    });
    document.getElementById("lightboxNextBtn").addEventListener("click", () => {
      if (ui.lightboxIndex < ui.lightboxPages.length - 1) {
        ui.lightboxIndex++;
        renderLightboxFrame();
      }
    });

    // Keyboard shortcuts: Esc (lightbox), RTL Arrows (Focus Mode), Space (Flashcard flip)
    document.addEventListener("keydown", (e) => {
      const modal = document.getElementById("lightboxModal");
      if (modal.classList.contains("open")) {
        if (e.key === "Escape") closeLightbox();
        else if (e.key === "ArrowLeft" && ui.lightboxIndex < ui.lightboxPages.length - 1) {
          ui.lightboxIndex++;
          renderLightboxFrame();
        } else if (e.key === "ArrowRight" && ui.lightboxIndex > 0) {
          ui.lightboxIndex--;
          renderLightboxFrame();
        }
        return;
      }

      const tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : "";
      if (tag === "input" || tag === "textarea") return;

      // Space flips flashcard when stage exists and not focused on a button
      if (e.code === "Space" && tag !== "button") {
        const fcStage = document.getElementById("flashcardStage");
        if (fcStage) {
          e.preventDefault();
          fcStage.click();
          return;
        }
      }

      // RTL Focus Mode arrows: ArrowLeft = Next, ArrowRight = Prev
      if (state.view === "module" && state.readingMode === "focus" && !ui.searchQuery.trim()) {
        const mod = getModuleById(state.activeModuleId);
        if (!mod) return;
        const maxIdx = (mod.slides || []).length - 1;
        const curIdx = state.focusIndex[mod.id] || 0;
        if (e.key === "ArrowLeft" && curIdx < maxIdx) {
          e.preventDefault();
          state.focusIndex[mod.id] = curIdx + 1;
          ui.activeSlideIdx = curIdx + 1;
          ui.viewerPageOffset = 0;
          saveState();
          render();
        } else if (e.key === "ArrowRight" && curIdx > 0) {
          e.preventDefault();
          state.focusIndex[mod.id] = curIdx - 1;
          ui.activeSlideIdx = curIdx - 1;
          ui.viewerPageOffset = 0;
          saveState();
          render();
        }
      }
    });

    window.addEventListener("scroll", onScrollSync, { passive: true });

    // Touch Swipe Gestures for Mobile (Lightbox, Focus Mode, Flashcards)
    let touchStartX = 0;
    let touchStartY = 0;
    let touchTarget = null;
    document.addEventListener("touchstart", (e) => {
      if (!e.touches || e.touches.length !== 1) return;
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
      touchTarget = e.target;
    }, { passive: true });

    document.addEventListener("touchend", (e) => {
      if (!e.changedTouches || e.changedTouches.length !== 1 || !touchTarget) return;
      const dx = e.changedTouches[0].clientX - touchStartX;
      const dy = e.changedTouches[0].clientY - touchStartY;
      const target = touchTarget;
      touchTarget = null;
      if (Math.abs(dx) < 60 || Math.abs(dx) < Math.abs(dy) * 1.4) return;
      // Ignore horizontal swipes inside scrollable code/table/jump-bar containers
      if (target.closest(".jump-bar, .data-table-wrap, pre, .formula-block")) return;

      const modal = document.getElementById("lightboxModal");
      if (modal && modal.classList.contains("open")) {
        if (dx < 0 && ui.lightboxIndex < ui.lightboxPages.length - 1) {
          ui.lightboxIndex++;
          renderLightboxFrame();
        } else if (dx > 0 && ui.lightboxIndex > 0) {
          ui.lightboxIndex--;
          renderLightboxFrame();
        }
        return;
      }

      if (target.closest("#flashcardStage")) {
        const nextBtn = document.getElementById("fcNextBtn");
        const prevBtn = document.getElementById("fcPrevBtn");
        if (dx < 0 && nextBtn && !nextBtn.disabled) nextBtn.click();
        else if (dx > 0 && prevBtn && !prevBtn.disabled) prevBtn.click();
        return;
      }

      if (state.view === "module" && state.readingMode === "focus" && target.closest(".slides-column")) {
        const nextBtn = document.getElementById("focusNextBtn");
        const prevBtn = document.getElementById("focusPrevBtn");
        if (dx < 0 && nextBtn && !nextBtn.disabled) nextBtn.click();
        else if (dx > 0 && prevBtn && !prevBtn.disabled) prevBtn.click();
      }
    }, { passive: true });

    initPWAOfflineSupport();
  }

  // PWA Service Worker + One-Tap Offline Slide Pre-Cache (only over http/https)
  function initPWAOfflineSupport() {
    if (typeof location === "undefined" || (location.protocol !== "http:" && location.protocol !== "https:")) {
      return;
    }
    if (typeof navigator !== "undefined" && "serviceWorker" in navigator) {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    }
    if (typeof caches === "undefined") return;
    const btn = document.getElementById("offlineCacheBtn");
    const lbl = document.getElementById("offlineCacheLabel");
    if (!btn || !lbl) return;

    const allSlideUrls = [];
    Object.values(SLIDE_IMAGE_MAP).forEach((prefixMap) => {
      Object.values(prefixMap).forEach((cfg) => {
        for (let p = 1; p <= cfg.maxPages; p++) {
          allSlideUrls.push(`./${cfg.dir}/p${p}.jpg`);
        }
      });
    });

    btn.style.display = "block";
    lbl.textContent = `حفظ كل السلايدز للأوفلاين (${allSlideUrls.length})`;

    btn.addEventListener("click", async () => {
      btn.disabled = true;
      let done = 0;
      const total = allSlideUrls.length;
      try {
        const cache = await caches.open("cv-study-pwa-v1");
        const batchSize = 8;
        for (let i = 0; i < total; i += batchSize) {
          const slice = allSlideUrls.slice(i, i + batchSize);
          await Promise.all(
            slice.map(async (u) => {
              const hit = await cache.match(u);
              if (!hit) {
                const res = await fetch(u);
                if (res && res.ok) await cache.put(u, res);
              }
              done++;
            })
          );
          lbl.textContent = `جاري الحفظ للأوفلاين... ${done} / ${total}`;
        }
        lbl.textContent = `تم حفظ كل السلايدز أوفلاين (${total}/${total})`;
      } catch (err) {
        lbl.textContent = `تم حفظ ${done}/${total} — أعد المحاولة مع النت`;
        btn.disabled = false;
      }
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initEvents();
    render();
  });
})();
