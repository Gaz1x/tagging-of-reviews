(function () {
    const style = document.createElement('style');
    style.textContent = `
        /* Кнопка вызова формы внутри шапки */
        .drom-fb-header-btn {
            display: inline-flex;
            align-items: center;
            gap: 6px;
            background-color: #d92b2b;
            color: #ffffff;
            border: none;
            border-radius: 6px;
            padding: 6px 12px;
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
            font-size: 12.5px;
            font-weight: 600;
            white-space: nowrap;
            cursor: pointer;
            transition: background-color 0.15s ease;
        }
        .drom-fb-header-btn:hover {
            background-color: #b82222;
        }
        @media (max-width: 480px) {
            .drom-fb-header-btn {
                padding: 5px 10px;
                font-size: 12px;
            }
            .drom-fb-btn-full { display: none; }
            .drom-fb-btn-short { display: inline; }
        }
        @media (min-width: 481px) {
            .drom-fb-btn-full { display: inline; }
            .drom-fb-btn-short { display: none; }
        }

        /* Затемнение фона модального окна */
        .drom-fb-overlay {
            display: none;
            position: fixed;
            inset: 0;
            z-index: 100;
            background-color: rgba(10, 10, 10, 0.82);
            backdrop-filter: blur(4px);
            align-items: center;
            justify-content: center;
            padding: 20px;
            overflow-y: auto;
            font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
        }
        .drom-fb-overlay.open {
            display: flex;
        }

        /* Карточка модального окна 1-в-1 как в index.html */
        .drom-fb-card {
            box-sizing: border-box;
            background-color: #1e1e1e;
            border: 1px solid #2e2e2e;
            border-radius: 12px;
            padding: 28px 30px;
            width: 100%;
            max-width: 460px;
            max-height: 92vh;
            overflow-y: auto;
            color: #e6e6e6;
            box-shadow: 0 12px 32px rgba(0, 0, 0, 0.55);
            position: relative;
        }

        .drom-fb-top-row {
            display: flex;
            align-items: center;
            justify-content: space-between;
            margin-bottom: 14px;
        }

        .drom-fb-logo {
            display: inline-block;
            background-color: #d92b2b;
            color: #ffffff;
            font-weight: 800;
            font-size: 15px;
            letter-spacing: 0.5px;
            padding: 4px 10px;
            border-radius: 4px;
        }

        .drom-fb-close {
            background: transparent;
            border: none;
            color: #888888;
            font-size: 24px;
            line-height: 1;
            cursor: pointer;
            padding: 2px 6px;
            transition: color 0.15s;
        }
        .drom-fb-close:hover {
            color: #ffffff;
        }

        .drom-fb-title {
            font-size: 20px;
            font-weight: 600;
            color: #ffffff;
            margin: 0 0 6px 0;
        }

        .drom-fb-subtitle {
            font-size: 13.5px;
            color: #999999;
            margin: 0 0 18px 0;
            line-height: 1.4;
        }

        /* Блок напоминания задания */
        .drom-fb-task-box {
            background-color: #262626;
            border: 1px solid #383838;
            border-left: 3px solid #d92b2b;
            border-radius: 8px;
            padding: 12px 14px;
            margin-bottom: 18px;
        }
        .drom-fb-task-label {
            display: block;
            font-size: 11px;
            font-weight: 700;
            text-transform: uppercase;
            letter-spacing: 0.6px;
            color: #d92b2b;
            margin-bottom: 5px;
        }
        .drom-fb-task-text {
            font-size: 13px;
            color: #e6e6e6;
            line-height: 1.45;
            margin: 0;
        }

        /* Поля ввода */
        .drom-fb-group {
            margin-bottom: 18px;
        }
        .drom-fb-label {
            display: block;
            font-size: 13px;
            color: #cccccc;
            margin-bottom: 8px;
        }
        .drom-fb-textarea {
            box-sizing: border-box;
            width: 100%;
            background-color: #262626;
            border: 1px solid #383838;
            border-radius: 8px;
            padding: 11px 13px;
            color: #ffffff;
            font-size: 14px;
            font-family: inherit;
            outline: none;
            resize: vertical;
            transition: border-color 0.15s;
        }
        .drom-fb-textarea::placeholder {
            color: #777777;
        }
        .drom-fb-textarea:focus {
            border-color: #d92b2b;
        }

        /* Круглые кнопки оценки 1–5 */
        .drom-fb-rating {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 10px;
            padding: 4px 0;
        }
        .drom-fb-rate-btn {
            width: 46px;
            height: 46px;
            border-radius: 50%;
            background-color: #2c2c2c;
            border: 1px solid #3a3a3a;
            color: #e6e6e6;
            font-size: 16px;
            font-weight: 700;
            cursor: pointer;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            transition: background-color 0.15s, border-color 0.15s, transform 0.1s;
        }
        .drom-fb-rate-btn:hover {
            background-color: #363636;
            border-color: #555555;
        }
        .drom-fb-rate-btn.active {
            background-color: #d92b2b;
            border-color: #d92b2b;
            color: #ffffff;
            transform: scale(1.05);
        }

        /* Ряд кнопок внизу: Отправить + иконка скачивания JSON */
        .drom-fb-actions {
            display: flex;
            align-items: center;
            gap: 10px;
            margin-top: 20px;
        }
        .drom-fb-submit {
            flex: 1;
            padding: 13px 16px;
            background-color: #d92b2b;
            color: #ffffff;
            border: none;
            border-radius: 8px;
            font-size: 15px;
            font-weight: 600;
            cursor: pointer;
            transition: background-color 0.15s;
        }
        .drom-fb-submit:hover {
            background-color: #b82222;
        }
        .drom-fb-submit:disabled {
            background-color: #383838;
            color: #777777;
            cursor: not-allowed;
        }

        .drom-fb-download-btn {
            width: 46px;
            height: 46px;
            flex-shrink: 0;
            background-color: rgba(217, 43, 43, 0.12);
            border: 1px solid rgba(217, 43, 43, 0.35);
            color: #d92b2b;
            border-radius: 8px;
            cursor: pointer;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            transition: background-color 0.15s, border-color 0.15s, color 0.15s;
        }
        .drom-fb-download-btn:hover {
            background-color: rgba(217, 43, 43, 0.22);
            border-color: #d92b2b;
            color: #ff5c5c;
        }

        .drom-fb-status {
            margin-top: 10px;
            font-size: 12.5px;
            text-align: center;
            color: #ff8a8a;
            min-height: 16px;
        }
    `;
    document.head.appendChild(style);

    const savedTask =
        localStorage.getItem('drom_user_task') ||
        'Изучите отзывы владельцев и ответьте на поставленный вопрос.';

    // Кнопка в шапке
    const openBtn = document.createElement('button');
    openBtn.type = 'button';
    openBtn.className = 'drom-fb-header-btn';
    openBtn.id = 'dromFbOpenBtn';
    openBtn.innerHTML = `
        <span class="drom-fb-btn-full">Ответить на задание</span>
        <span class="drom-fb-btn-short">Ответить</span>
    `;

    // Встраиваем кнопку в шапку рядом со ссылкой "Сменить режим"
    const changeModeLink = document.querySelector(
        'a[href*="index.html"].change-mode-link, div.sticky a[href*="index.html"]'
    );
    if (changeModeLink && changeModeLink.parentElement) {
        const parent = changeModeLink.parentElement;
        if (parent.classList.contains('header-inner')) {
            const rightGroup = document.createElement('div');
            rightGroup.style.cssText = 'display:flex; align-items:center; gap:12px;';
            rightGroup.appendChild(openBtn);
            rightGroup.appendChild(changeModeLink);
            parent.appendChild(rightGroup);
        } else {
            parent.insertBefore(openBtn, changeModeLink);
        }
    }

    // Разметка модального окна
    const modalWrapper = document.createElement('div');
    modalWrapper.innerHTML = `
        <div class="drom-fb-overlay" id="dromFbOverlay">
            <div class="drom-fb-card">
                <div class="drom-fb-top-row">
                    <div class="drom-fb-logo">ДРОМ</div>
                    <button type="button" class="drom-fb-close" id="dromFbCloseBtn" aria-label="Закрыть">&times;</button>
                </div>

                <h2 class="drom-fb-title">Итоги тестирования</h2>
                <p class="drom-fb-subtitle">Пожалуйста, ответьте на вопросы по заданию, чтобы завершить тест</p>

                <div class="drom-fb-task-box">
                    <span class="drom-fb-task-label">Ваше задание</span>
                    <p class="drom-fb-task-text">${savedTask}</p>
                </div>

                <form id="dromFbForm">
                    <div class="drom-fb-group">
                        <label class="drom-fb-label" for="fbTaskAnswer">1. Ответ на задание</label>
                        <textarea
                            id="fbTaskAnswer"
                            class="drom-fb-textarea"
                            rows="3"
                            required
                            placeholder="Напишите, что удалось выяснить по отзывам..."
                        ></textarea>
                    </div>

                    <div class="drom-fb-group">
                        <label class="drom-fb-label">2. Насколько удобно было искать информацию?</label>
                        <div class="drom-fb-rating" id="fbRatingGroup">
                            <button type="button" class="drom-fb-rate-btn" data-val="1">1</button>
                            <button type="button" class="drom-fb-rate-btn" data-val="2">2</button>
                            <button type="button" class="drom-fb-rate-btn" data-val="3">3</button>
                            <button type="button" class="drom-fb-rate-btn" data-val="4">4</button>
                            <button type="button" class="drom-fb-rate-btn" data-val="5">5</button>
                        </div>
                        <input type="hidden" id="fbConvenienceScore" required />
                    </div>

                    <div class="drom-fb-group">
                        <label class="drom-fb-label" for="fbComment">3. Что понравилось или мешало при чтении?</label>
                        <textarea
                            id="fbComment"
                            class="drom-fb-textarea"
                            rows="2"
                            placeholder="Поделитесь впечатлениями..."
                        ></textarea>
                    </div>

                    <div class="drom-fb-actions">
                        <button type="submit" class="drom-fb-submit" id="fbSubmitBtn">
                            Отправить ответ
                        </button>
                        <button type="button" class="drom-fb-download-btn" id="fbDownloadJsonBtn" title="Скачать JSON">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                                <path d="M12 3v12"/>
                                <polyline points="7 10 12 15 17 10"/>
                                <line x1="5" y1="20" x2="19" y2="20"/>
                            </svg>
                        </button>
                    </div>

                    <div class="drom-fb-status" id="fbStatusText"></div>
                </form>
            </div>
        </div>
    `;
    document.body.appendChild(modalWrapper);

    const overlay = document.getElementById('dromFbOverlay');
    const closeBtn = document.getElementById('dromFbCloseBtn');
    const form = document.getElementById('dromFbForm');
    const submitBtn = document.getElementById('fbSubmitBtn');
    const downloadBtn = document.getElementById('fbDownloadJsonBtn');
    const statusText = document.getElementById('fbStatusText');
    const scoreInput = document.getElementById('fbConvenienceScore');

    openBtn.addEventListener('click', () => {
        overlay.classList.add('open');
    });

    closeBtn.addEventListener('click', () => {
        overlay.classList.remove('open');
    });

    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) {
            overlay.classList.remove('open');
        }
    });

    // Выбор оценки 1–5
    document.querySelectorAll('.drom-fb-rate-btn').forEach((btn) => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.drom-fb-rate-btn').forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');
            scoreInput.value = btn.dataset.val;
            statusText.textContent = '';
        });
    });

    // Скачивание JSON с метриками и ответами
    downloadBtn.addEventListener('click', () => {
        const session = (window.DromTracker && DromTracker.getSession()) || {};
        const exportData = {
            ...session,
            taskAnswer: document.getElementById('fbTaskAnswer').value,
            convenienceScore: scoreInput.value,
            feedbackComment: document.getElementById('fbComment').value,
            exportedAt: new Date().toISOString()
        };

        const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `drom_ux_result_${Date.now()}.json`;
        a.click();
        URL.revokeObjectURL(url);
    });

    // Отправка в Google Таблицу
    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        if (!scoreInput.value) {
            statusText.style.color = '#ff8a8a';
            statusText.textContent = 'Пожалуйста, выберите оценку от 1 до 5.';
            return;
        }

        submitBtn.disabled = true;
        submitBtn.textContent = 'Отправка...';
        statusText.textContent = '';

        try {
            if (window.DromTracker) {
                await DromTracker.submitResult({
                    taskAnswer: document.getElementById('fbTaskAnswer').value,
                    convenienceScore: scoreInput.value,
                    feedbackComment: document.getElementById('fbComment').value
                });
            }
            submitBtn.textContent = 'Ответ отправлен ✓';
            statusText.style.color = '#7ee2a8';
            statusText.textContent = 'Спасибо! Ваши ответы сохранены.';
        } catch (err) {
            submitBtn.disabled = false;
            submitBtn.textContent = 'Отправить ответ';
            statusText.style.color = '#ff8a8a';
            statusText.textContent = 'Ошибка при отправке. Скачайте JSON по иконке справа.';
        }
    });
})();