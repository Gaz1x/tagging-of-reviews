(function () {
  const THEME_KEY = "drom_theme";

  function getSavedTheme() {
    return localStorage.getItem(THEME_KEY) || "dark";
  }

  function applyTheme(theme) {
    if (theme === "light") {
      document.documentElement.classList.add("theme-light");
    } else {
      document.documentElement.classList.remove("theme-light");
    }
    localStorage.setItem(THEME_KEY, theme);
    updateButtonIcon(theme);
  }

  const style = document.createElement("style");
  style.textContent = `
    /* Кнопка переключения темы в шапке */
    .drom-theme-btn {
      background: rgba(128, 128, 128, 0.14);
      border: 1px solid rgba(128, 128, 128, 0.28);
      color: inherit;
      width: 30px;
      height: 30px;
      border-radius: 7px;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      font-size: 14px;
      line-height: 1;
      flex-shrink: 0;
      transition: background-color 0.15s, border-color 0.15s;
    }
    .drom-theme-btn:hover {
      background: rgba(128, 128, 128, 0.25);
    }

    /* Плавающая кнопка только для index.html, где нет шапки */
    .drom-theme-floating {
      position: fixed;
      top: 16px;
      right: 16px;
      z-index: 100;
    }

    /* =========================================================
       СВЕТЛАЯ ТЕМА
       ========================================================= */
    html.theme-light body {
      background-color: #f4f5f7 !important;
      color: #1a1c20 !important;
    }

    /* Шапка на review.html и detail.html */
    html.theme-light .header,
    html.theme-light header.sticky,
    html.theme-light .border-b.sticky {
      background-color: #ffffff !important;
      border-color: #e2e5ea !important;
      color: #1a1c20 !important;
    }
    html.theme-light .header-subtitle,
    html.theme-light .change-mode-link {
      color: #4b5563 !important;
    }
    html.theme-light .change-mode-link:hover {
      color: #111827 !important;
    }

    /* Логотип ДРОМ всегда белый на красном */
    html.theme-light .header .logo,
    html.theme-light .header-left a,
    html.theme-light #logo-link,
    html.theme-light .bg-dromRed,
    html.theme-light .header .logo:hover,
    html.theme-light .header-left a:hover,
    html.theme-light #logo-link:hover,
    html.theme-light .bg-dromRed:hover {
      color: #ffffff !important;
    }

    /* Стартовая карточка на index.html */
    html.theme-light .card {
      background-color: #ffffff !important;
      border-color: #e2e5ea !important;
      box-shadow: 0 10px 28px rgba(0, 0, 0, 0.08) !important;
    }
    html.theme-light .card h1 {
      color: #111827 !important;
    }
    html.theme-light .subtitle,
    html.theme-light .field-label,
    html.theme-light .option-desc {
      color: #5a606c !important;
    }
    html.theme-light select,
    html.theme-light .radio-option,
    html.theme-light .task-box {
      background-color: #f8f9fa !important;
      border-color: #dcdfe6 !important;
      color: #1a1c20 !important;
    }
    html.theme-light .radio-option.selected {
      background-color: rgba(217, 43, 43, 0.06) !important;
      border-color: #d92b2b !important;
    }
    html.theme-light .option-title,
    html.theme-light .task-text {
      color: #1a1c20 !important;
    }

    /* Плашка инструкции на review.html */
    html.theme-light .instruction-banner {
      background-color: #ffffff !important;
      border-color: #e2e5ea !important;
      border-left-color: #d92323 !important;
      box-shadow: 0 4px 14px rgba(0, 0, 0, 0.05) !important;
    }
    html.theme-light .instruction-title,
    html.theme-light .instruction-progress strong {
      color: #111827 !important;
    }
    html.theme-light .instruction-text {
      color: #4b5563 !important;
    }
    html.theme-light .instruction-progress {
      color: #6b7280 !important;
    }
    html.theme-light .feedback-open-btn:disabled {
      background-color: #e5e7eb !important;
      color: #9ca3af !important;
    }

    /* Карточки списка отзывов на review.html */
    html.theme-light .review-card {
      border-color: #dcdfe6 !important;
      box-shadow: 0 4px 14px rgba(0, 0, 0, 0.06) !important;
    }
    html.theme-light .theme-teal {
      background: linear-gradient(180deg, #dce7e5 0%, #f3f6f6 55%, #ffffff 100%) !important;
    }
    html.theme-light .theme-brown {
      background: linear-gradient(180deg, #e8dfd6 0%, #f7f4f1 55%, #ffffff 100%) !important;
    }
    html.theme-light .theme-slate {
      background: linear-gradient(180deg, #e2e5ea 0%, #f4f5f7 55%, #ffffff 100%) !important;
    }
    html.theme-light .theme-blue {
      background: linear-gradient(180deg, #dce5f0 0%, #f3f6fa 55%, #ffffff 100%) !important;
    }
    html.theme-light .car-silhouette svg {
      stroke: #1f2937 !important;
    }
    html.theme-light .car-title {
      color: #111827 !important;
    }
    html.theme-light .car-excerpt {
      color: #4b5563 !important;
    }
    html.theme-light .tag-pill {
      background-color: #eef0f4 !important;
      border-color: #d5d9e2 !important;
      color: #374151 !important;
    }
    html.theme-light .viewed-badge {
      background-color: rgba(22, 163, 74, 0.12) !important;
      border-color: rgba(22, 163, 74, 0.35) !important;
      color: #15803d !important;
    }

    /* Блоки с заданием на detail.html (десктопный справа и мобильный снизу) */
    html.theme-light .task-banner-card {
      background-color: rgba(255, 255, 255, 0.96) !important;
      border-color: #e2e5ea !important;
      border-left-color: #db1d24 !important;
      box-shadow: 0 4px 16px rgba(0, 0, 0, 0.08) !important;
    }
    html.theme-light .js-review-task-text {
      color: #1f2937 !important;
    }

    /* Страница детального отзыва detail.html */
    html.theme-light #review-title,
    html.theme-light #review-rating,
    html.theme-light dd.text-neutral-200 {
      color: #111827 !important;
    }
    html.theme-light #review-text-body {
      color: #1f2937 !important;
      border-color: #e5e7eb !important;
    }
    html.theme-light #back-link {
      background-color: #f3f4f6 !important;
      border-color: #d1d5db !important;
      color: #111827 !important;
    }
    html.theme-light #back-link span {
      color: #111827 !important;
    }
    html.theme-light .bg-\\[\\#16171a\\],
    html.theme-light .bg-\\[\\#18181a\\],
    html.theme-light .bg-\\[\\#242426\\],
    html.theme-light .bg-panelBg {
      background-color: #ffffff !important;
      border-color: #e2e5ea !important;
    }

    /* Золотой маркер выделения текста в светлой теме */
  /* Остальные совпадения в светлой теме — мягкий бледно-жёлтый */
    html.theme-light #review-text-body span[data-tags].highlight-span {
      background-color: rgba(254, 240, 138, 0.45) !important;
      box-shadow: 0 0 0 2px rgba(254, 240, 138, 0.3) !important;
      color: #1f2937 !important;
    }

    /* Текущий активный фрагмент в светлой теме — яркий маркер */
    html.theme-light #review-text-body span[data-tags].highlight-span.active-match {
      background-color: #fde047 !important;
      box-shadow: 0 0 0 3px rgba(250, 204, 21, 0.85) !important;
      color: #000000 !important;
    }

    /* Кнопки-якоря тегов на десктопе и мобилке */
    html.theme-light #desktop-tags-box {
      background-color: #fffafa !important;
      border-color: rgba(219, 29, 36, 0.25) !important;
      border-top-color: #db1d24 !important;
      box-shadow: 0 4px 14px rgba(219, 29, 36, 0.06) !important;
    }
    html.theme-light #desktop-tags-box span.text-white {
      color: #111827 !important;
    }

    html.theme-light .tag-jump-btn,
    html.theme-light #desktop-tags-list button,
    html.theme-light #mobile-tags-list button {
      background-color: #ffffff !important;
      border-color: rgba(219, 29, 36, 0.35) !important;
      color: #111827 !important;
      box-shadow: 0 1px 2px rgba(219, 29, 36, 0.05) !important;
    }
    html.theme-light .tag-jump-btn:hover,
    html.theme-light #desktop-tags-list button:hover,
    html.theme-light #mobile-tags-list button:hover {
      background-color: #fef2f2 !important;
      border-color: #db1d24 !important;
    }
    /* Активный выбранный тег в светлой теме */
    .tag-jump-btn.is-active span:last-child,
    html.theme-light .tag-jump-btn.is-active span:last-child {
      color: #ffffff !important;
    }
    html.theme-light .tag-jump-btn.is-active,
    html.theme-light #desktop-tags-list button.is-active,
    html.theme-light #mobile-tags-list button.is-active {
      background-color: #db1d24 !important;
      border-color: #db1d24 !important;
      color: #ffffff !important;
      font-weight: 700 !important;
    }

    /* Мобильная липкая панель тегов в светлой теме */
    html.theme-light #mobile-tags-bar {
      background-color: rgba(255, 248, 248, 0.97) !important;
      border-top-color: #db1d24 !important;
      border-bottom-color: rgba(219, 29, 36, 0.25) !important;
      box-shadow: 0 3px 10px rgba(0, 0, 0, 0.06) !important;
    }
    html.theme-light #mobile-tags-caption {
      color: #111827 !important;
    }

    /* Модальные окна (ответ на задание и итоговая обратная связь из feedback.js) */
    html.theme-light .drom-fb-card {
      background-color: #ffffff !important;
      border-color: #e2e5ea !important;
      color: #1a1c20 !important;
      box-shadow: 0 12px 32px rgba(0, 0, 0, 0.14) !important;
    }
    html.theme-light .drom-fb-title,
    html.theme-light .drom-fb-label {
      color: #111827 !important;
    }
    html.theme-light .drom-fb-subtitle {
      color: #5a606c !important;
    }
    html.theme-light .drom-fb-task-box,
    html.theme-light .drom-fb-option,
    html.theme-light .drom-fb-textarea,
    html.theme-light .drom-fb-rate-btn {
      background-color: #f8f9fa !important;
      border-color: #dcdfe6 !important;
      color: #1a1c20 !important;
    }
    html.theme-light .drom-fb-task-text {
      color: #1a1c20 !important;
    }
    html.theme-light .drom-fb-option:hover,
    html.theme-light .drom-fb-rate-btn:hover {
      background-color: #eef0f4 !important;
    }
    html.theme-light .drom-fb-option.selected {
      background-color: rgba(217, 43, 43, 0.06) !important;
      border-color: #d92b2b !important;
    }
    html.theme-light .drom-fb-rate-btn.active {
      background-color: #d92b2b !important;
      border-color: #d92b2b !important;
      color: #ffffff !important;
    }
    html.theme-light .drom-fb-close {
      color: #6b7280 !important;
    }
    html.theme-light .drom-fb-close:hover {
      color: #111827 !important;
    }
  `;
  document.head.appendChild(style);

  let themeBtn = null;

  function updateButtonIcon(theme) {
    if (!themeBtn) return;
    themeBtn.textContent = theme === "light" ? "🌙" : "☀️";
    themeBtn.title = theme === "light" ? "Включить тёмную тему" : "Включить светлую тему";
  }

  function mountThemeButton() {
    themeBtn = document.createElement("button");
    themeBtn.type = "button";
    themeBtn.className = "drom-theme-btn";
    updateButtonIcon(getSavedTheme());

    themeBtn.addEventListener("click", () => {
      const next = getSavedTheme() === "light" ? "dark" : "light";
      applyTheme(next);
    });

    const headerContainer =
      document.querySelector(".header-inner") ||
      document.querySelector("header > div");

    if (headerContainer) {
      headerContainer.appendChild(themeBtn);
    } else {
      themeBtn.classList.add("drom-theme-floating");
      document.body.appendChild(themeBtn);
    }
  }

  applyTheme(getSavedTheme());

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountThemeButton);
  } else {
    mountThemeButton();
  }
})();