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
      transition: background-color 0.15s, border-color 0.15s;
    }
    .drom-theme-btn:hover {
      background: rgba(128, 128, 128, 0.25);
    }

    /* Плавающая кнопка для index.html, где нет шапки */
    .drom-theme-floating {
      position: fixed;
      top: 16px;
      right: 16px;
      z-index: 100;
    }

    /* =========================================================
       СВЕТЛАЯ ТЕМА (в стиле классического десктопного Дрома)
       ========================================================= */
    html.theme-light body {
      background-color: #f4f5f7 !important;
      color: #1a1c20 !important;
    }

    /* Шапка на review.html и detail.html */
    html.theme-light .header,
    html.theme-light .border-b.sticky {
      background-color: #ffffff !important;
      border-color: #e2e5ea !important;
      color: #1a1c20 !important;
    }
    html.theme-light .header-subtitle,
    html.theme-light .change-mode-link,
    html.theme-light a[href="../index.html"] {
      color: #4b5563 !important;
    }
    html.theme-light .change-mode-link:hover,
    html.theme-light a[href="../index.html"]:hover {
      color: #111827 !important;
    }

/* Красим в серый ТОЛЬКО правую ссылку "Сменить режим", не трогая логотип слева */
    html.theme-light .header-subtitle,
    html.theme-light .change-mode-link,
    html.theme-light .ux-fb-header-group a[href="../index.html"] {
      color: #4b5563 !important;
    }
    html.theme-light .change-mode-link:hover,
    html.theme-light .ux-fb-header-group a[href="../index.html"]:hover {
      color: #111827 !important;
    }

    /* Любой логотип/бейджик ДРОМ в шапке всегда оставляем белым */
    html.theme-light .header .logo,
    html.theme-light .header-left a,
    html.theme-light #logo-link {
      color: #ffffff !important;
    }

    /* Любой логотип/бейджик ДРОМ в шапке всегда оставляем белым (в том числе при наведении) */
    html.theme-light .header .logo,
    html.theme-light .header-left a,
    html.theme-light #logo-link,
    html.theme-light .bg-dromRed,
    html.theme-light .header .logo:hover,
    html.theme-light .header-left a:hover,
    html.theme-light #logo-link:hover,
    html.theme-light .bg-dromRed:hover,
    html.theme-light .bg-dromRed:focus {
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

    /* Страница детального отзыва detail.html (Tailwind-классы) */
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
    html.theme-light .bg-\\[\\#18181a\\],
    html.theme-light .bg-\\[\\#242426\\],
    html.theme-light .bg-panelBg {
      background-color: #ffffff !important;
      border-color: #e2e5ea !important;
    }
    html.theme-light #desktop-tags-list button,
    html.theme-light #mobile-tags-list button {
      color: #374151 !important;
    }
    html.theme-light #desktop-tags-list button:hover {
      background-color: #f3f4f6 !important;
      color: #111827 !important;
    }
    html.theme-light #mobile-tags-bar {
      background-color: rgba(244, 245, 247, 0.95) !important;
      border-color: #e2e5ea !important;
    }
    html.theme-light #mobile-tags-list button {
      background-color: #ffffff !important;
      border-color: #d1d5db !important;
    }

    /* Модальное окно ответа на задание */
    html.theme-light .ux-fb-modal {
      background: #ffffff !important;
      border-color: #e2e5ea !important;
      color: #1a1c20 !important;
    }
    html.theme-light .ux-fb-title,
    html.theme-light .ux-fb-label {
      color: #111827 !important;
    }
    html.theme-light .ux-fb-task,
    html.theme-light .ux-fb-textarea,
    html.theme-light .ux-fb-rate-btn,
    html.theme-light .ux-fb-badge,
    html.theme-light .ux-fb-export,
    html.theme-light .ux-fb-close {
      background: #f4f5f7 !important;
      border-color: #d5d9e2 !important;
      color: #1f2937 !important;
    }
    html.theme-light .ux-fb-rate-btn.active {
      background: #2b87db !important;
      color: #ffffff !important;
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

    // Ищем правую группу в шапке (рядом с "Сменить режим")
    const headerGroup =
      document.querySelector(".ux-fb-header-group") ||
      document.querySelector(".change-mode-link")?.parentElement ||
      document.querySelector('a[href="../index.html"]')?.parentElement;

    if (headerGroup) {
      headerGroup.appendChild(themeBtn);
    } else {
      // Для index.html ставим аккуратную кнопку в правом верхнем углу
      themeBtn.classList.add("drom-theme-floating");
      document.body.appendChild(themeBtn);
    }
  }

  // Применяем тему сразу при загрузке скрипта, чтобы не было мигания
  applyTheme(getSavedTheme());

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountThemeButton);
  } else {
    mountThemeButton();
  }
})();