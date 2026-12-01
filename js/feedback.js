(function () {
    const style = document.createElement('style');
    style.textContent = `
        .drom-fb-overlay {
            display: none;
            position: fixed;
            inset: 0;
            z-index: 100;
            background-color: rgba(10, 10, 10, 0.84);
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

        .drom-fb-card {
            box-sizing: border-box;
            background-color: #1e1e1e;
            border: 1px solid #2e2e2e;
            border-radius: 12px;
            padding: 28px 30px;
            width: 100%;
            max-width: 480px;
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

        .drom-fb-group {
            margin-bottom: 18px;
        }
        .drom-fb-label {
            display: block;
            font-size: 13.5px;
            font-weight: 500;
            color: #e0e0e0;
            margin-bottom: 8px;
            line-height: 1.35;
        }

        .drom-fb-options {
            display: flex;
            flex-direction: column;
            gap: 8px;
        }
        .drom-fb-option {
            display: flex;
            align-items: flex-start;
            gap: 10px;
            padding: 10px 12px;
            background-color: #262626;
            border: 1px solid #383838;
            border-radius: 8px;
            cursor: pointer;
            font-size: 13.5px;
            color: #e6e6e6;
            line-height: 1.35;
            transition: border-color 0.15s, background-color 0.15s;
        }
        .drom-fb-option:hover {
            background-color: #2c2c2c;
        }
        .drom-fb-option.selected {
            border-color: #d92b2b;
            background-color: rgba(217, 43, 43, 0.1);
        }
        .drom-fb-option input[type="radio"] {
            margin-top: 2px;
            accent-color: #d92b2b;
            cursor: pointer;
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

    const overlay = document.createElement('div');
    overlay.className = 'drom-fb-overlay';
    overlay.id = 'dromFbOverlay';
    overlay.innerHTML = `<div class="drom-fb-card" id="dromFbCard"></div>`;
    document.body.appendChild(overlay);

    const card = document.getElementById('dromFbCard');

    function closeModal() {
        overlay.classList.remove('open');
    }

    overlay.addEventListener('click', (e) => {
        if (e.target === overlay) closeModal();
    });

    // =========================================================================
    // СЦЕНАРИЙ 1: Страница отзыва (detail.html) — Квиз с авточерновиком
    // =========================================================================
    const quizTriggerBtns = document.querySelectorAll('.js-open-task-quiz-btn');
    if (quizTriggerBtns.length > 0) {
        const QUIZ_ANSWERS_KEY = 'drom_quiz_answers';
        const QUIZ_DRAFTS_KEY = 'drom_quiz_drafts';

        function getSavedQuizRecord(reviewId) {
            const all = JSON.parse(localStorage.getItem(QUIZ_ANSWERS_KEY) || '{}');
            return all[reviewId] || null;
        }

        function getQuizDraft(reviewId) {
            const drafts = JSON.parse(localStorage.getItem(QUIZ_DRAFTS_KEY) || '{}');
            return drafts[reviewId] || {};
        }

        function saveQuizDraft(reviewId, answersObj) {
            const drafts = JSON.parse(localStorage.getItem(QUIZ_DRAFTS_KEY) || '{}');
            drafts[reviewId] = answersObj;
            localStorage.setItem(QUIZ_DRAFTS_KEY, JSON.stringify(drafts));
        }

        function clearQuizDraft(reviewId) {
            const drafts = JSON.parse(localStorage.getItem(QUIZ_DRAFTS_KEY) || '{}');
            delete drafts[reviewId];
            localStorage.setItem(QUIZ_DRAFTS_KEY, JSON.stringify(drafts));
        }

        function markTriggerButtonsAsAnswered() {
            quizTriggerBtns.forEach((btn) => {
                btn.textContent = 'Ответ сохранён ✓';
                btn.classList.remove('bg-dromRed', 'hover:bg-[#b8181e]');
                btn.classList.add('bg-[#242428]', 'hover:bg-[#2e2e34]', 'border', 'border-neutral-700');
            });
        }

        document.addEventListener('drom:reviewLoaded', (e) => {
            if (e.detail && getSavedQuizRecord(e.detail.reviewId)) {
                markTriggerButtonsAsAnswered();
            }
        });
        if (window.CURRENT_REVIEW_CONTEXT && getSavedQuizRecord(window.CURRENT_REVIEW_CONTEXT.reviewId)) {
            markTriggerButtonsAsAnswered();
        }

        function openQuizModal() {
            const ctx = window.CURRENT_REVIEW_CONTEXT;
            if (!ctx) return;

            const savedRecord = getSavedQuizRecord(ctx.reviewId);
            const isLocked = Boolean(savedRecord);
            const currentAnswers = isLocked ? (savedRecord.answers || {}) : getQuizDraft(ctx.reviewId);

            const questionsHtml = ctx.questions.length > 0
                ? ctx.questions.map((q, qIdx) => `
                    <div class="drom-fb-group">
                        <label class="drom-fb-label">${qIdx + 1}. ${q.question}</label>
                        <div class="drom-fb-options">
                            ${(q.options || []).map((opt) => {
                                const isChecked = currentAnswers[q.id] === opt;
                                return `
                                    <label class="drom-fb-option ${isChecked ? 'selected' : ''}" style="${isLocked ? 'cursor: default; opacity: 0.9;' : ''}">
                                        <input
                                            type="radio"
                                            name="quiz_q_${q.id}"
                                            value="${opt.replace(/"/g, '&quot;')}"
                                            ${isChecked ? 'checked' : ''}
                                            ${isLocked ? 'disabled' : 'required'}
                                        />
                                        <span>${opt}</span>
                                    </label>
                                `;
                            }).join('')}
                        </div>
                    </div>
                `).join('')
                : `<div class="drom-fb-group">
                    <label class="drom-fb-label" for="quizFreeAnswer">Ваш ответ по заданию:</label>
                    <textarea id="quizFreeAnswer" class="drom-fb-textarea" rows="3" ${isLocked ? 'disabled' : 'required'} placeholder="Напишите ответ...">${currentAnswers.free || ''}</textarea>
                   </div>`;

            card.innerHTML = `
                <div class="drom-fb-top-row">
                    <div class="drom-fb-logo">ДРОМ</div>
                    <button type="button" class="drom-fb-close" id="dromFbCloseBtn">&times;</button>
                </div>

                <h2 class="drom-fb-title">${isLocked ? 'Ваш ответ зафиксирован' : 'Ответ на задание'}</h2>
                <p class="drom-fb-subtitle">
                    ${isLocked
                        ? 'Вы уже ответили на вопросы по этому отзыву. Изменение ответа недоступно.'
                        : 'Выберите подходящие варианты по прочитанному отзыву'}
                </p>

                <div class="drom-fb-task-box">
                    <span class="drom-fb-task-label">Ваше задание</span>
                    <p class="drom-fb-task-text">${ctx.task}</p>
                </div>

                <form id="dromQuizForm">
                    ${questionsHtml}
                    <div class="drom-fb-actions">
                        <button type="submit" class="drom-fb-submit" id="quizSubmitBtn" ${isLocked ? 'disabled' : ''}>
                            ${isLocked ? 'Ответ сохранён ✓' : 'Сохранить ответ'}
                        </button>
                    </div>
                    <div class="drom-fb-status" id="quizStatusText" style="color: ${isLocked ? '#7ee2a8' : '#ff8a8a'};">
                        ${isLocked ? 'Данные переданы. Можете вернуться к списку отзывов.' : ''}
                    </div>
                </form>
            `;

            document.getElementById('dromFbCloseBtn').addEventListener('click', closeModal);

            if (!isLocked) {
                function collectCurrentQuizValues() {
                    const draft = {};
                    ctx.questions.forEach((q) => {
                        const checked = card.querySelector(`input[name="quiz_q_${q.id}"]:checked`);
                        if (checked) draft[q.id] = checked.value;
                    });
                    const freeEl = document.getElementById('quizFreeAnswer');
                    if (freeEl && freeEl.value) draft.free = freeEl.value;
                    return draft;
                }

                // Автосохранение при выборе варианта
                card.querySelectorAll('.drom-fb-option input[type="radio"]').forEach((radio) => {
                    radio.addEventListener('change', () => {
                        const group = radio.closest('.drom-fb-options');
                        group.querySelectorAll('.drom-fb-option').forEach((el) => el.classList.remove('selected'));
                        radio.closest('.drom-fb-option').classList.add('selected');
                        saveQuizDraft(ctx.reviewId, collectCurrentQuizValues());
                    });
                });

                // Автосохранение при вводе свободного текста (если нет вариантов)
                const freeTextarea = document.getElementById('quizFreeAnswer');
                if (freeTextarea) {
                    freeTextarea.addEventListener('input', () => {
                        saveQuizDraft(ctx.reviewId, collectCurrentQuizValues());
                    });
                }

                document.getElementById('dromQuizForm').addEventListener('submit', async (e) => {
                    e.preventDefault();
                    const btn = document.getElementById('quizSubmitBtn');
                    const status = document.getElementById('quizStatusText');

                    const answers = collectCurrentQuizValues();

                    btn.disabled = true;
                    btn.textContent = 'Сохранение...';
                    card.querySelectorAll('input[type="radio"], textarea').forEach((el) => {
                        el.disabled = true;
                    });

                    // Переносим из черновика в финальные сохранённые ответы
                    clearQuizDraft(ctx.reviewId);
                    const allQuizAnswers = JSON.parse(localStorage.getItem(QUIZ_ANSWERS_KEY) || '{}');
                    allQuizAnswers[ctx.reviewId] = {
                        modelId: ctx.modelId,
                        mode: ctx.mode,
                        answers: answers,
                        answeredAt: new Date().toISOString()
                    };
                    localStorage.setItem(QUIZ_ANSWERS_KEY, JSON.stringify(allQuizAnswers));

                    if (window.DromTracker) {
                        DromTracker.recordQuizResult(ctx.mode, ctx.questions, answers);
                        try {
                            await DromTracker.syncSession();
                        } catch (err) {}
                    }

                    markTriggerButtonsAsAnswered();
                    btn.textContent = 'Ответ сохранён ✓';
                    status.style.color = '#7ee2a8';
                    status.textContent = 'Отлично! Ответ зафиксирован, теперь можно вернуться к списку отзывов.';
                });
            }

            overlay.classList.add('open');
        }

        quizTriggerBtns.forEach((btn) => {
            btn.addEventListener('click', openQuizModal);
        });
    }

    // =========================================================================
    // СЦЕНАРИЙ 2: Страница списка отзывов (review.html) — Финал с авточерновиком
    // =========================================================================
    const openFinalFeedbackBtn = document.getElementById('openFinalFeedbackBtn');
    if (openFinalFeedbackBtn) {
        const FINAL_DRAFT_KEY = 'drom_final_feedback_draft';

        function getSavedFinalFeedback() {
            const session = window.DromTracker && DromTracker.getSession();
            if (session && session.finalFeedback && session.finalFeedback.convenienceScore) {
                return session.finalFeedback;
            }
            return null;
        }

        function getFinalDraft() {
            try {
                return JSON.parse(localStorage.getItem(FINAL_DRAFT_KEY) || '{}');
            } catch {
                return {};
            }
        }

        function saveFinalDraft(data) {
            localStorage.setItem(FINAL_DRAFT_KEY, JSON.stringify(data));
        }

        function clearFinalDraft() {
            localStorage.removeItem(FINAL_DRAFT_KEY);
        }

        function markFinalButtonAsSent() {
            openFinalFeedbackBtn.textContent = 'Обратная связь отправлена ✓';
            openFinalFeedbackBtn.style.backgroundColor = '#242428';
            openFinalFeedbackBtn.style.border = '1px solid #3f3f46';
        }

        if (getSavedFinalFeedback()) {
            markFinalButtonAsSent();
        }

        openFinalFeedbackBtn.addEventListener('click', () => {
            if (openFinalFeedbackBtn.disabled) return;

            const savedFb = getSavedFinalFeedback();
            const isLocked = Boolean(savedFb);
            const currentData = isLocked ? savedFb : getFinalDraft();

            const formats = [
                { val: 'tags', label: 'С навигацией по тегам (второй отзыв)' },
                { val: 'plain', label: 'Обычный сплошной текст без тегов (первый отзыв)' },
                { val: 'equal', label: 'Оба варианта одинаково удобны' }
            ];

            const optionsHtml = formats.map((item) => {
                const isChecked = currentData.preferredFormat === item.val;
                return `
                    <label class="drom-fb-option ${isChecked ? 'selected' : ''}" style="${isLocked ? 'cursor: default; opacity: 0.9;' : ''}">
                        <input
                            type="radio"
                            name="preferredFormat"
                            value="${item.val}"
                            ${isChecked ? 'checked' : ''}
                            ${isLocked ? 'disabled' : 'required'}
                        />
                        <span>${item.label}</span>
                    </label>
                `;
            }).join('');

            const ratingBtnsHtml = [1, 2, 3, 4, 5].map((num) => {
                const isActive = String(currentData.convenienceScore || '') === String(num);
                return `
                    <button
                        type="button"
                        class="drom-fb-rate-btn ${isActive ? 'active' : ''}"
                        data-val="${num}"
                        ${isLocked ? 'disabled style="cursor: default;"' : ''}
                    >${num}</button>
                `;
            }).join('');

            card.innerHTML = `
                <div class="drom-fb-top-row">
                    <div class="drom-fb-logo">ДРОМ</div>
                    <button type="button" class="drom-fb-close" id="dromFbCloseBtn">&times;</button>
                </div>

                <h2 class="drom-fb-title" id="finalModalTitle">
                    ${isLocked ? 'Спасибо за участие!' : 'Обратная связь'}
                </h2>
                <p class="drom-fb-subtitle" id="finalModalSubtitle">
                    ${isLocked
                        ? 'Ваши ответы успешно сохранены и переданы. Повторная отправка не требуется.'
                        : 'Вы посмотрели оба варианта отображения отзывов. Поделитесь впечатлениями, чтобы помочь нам улучшить интерфейс.'}
                </p>

                <form id="dromFinalForm">
                    <div class="drom-fb-group">
                        <label class="drom-fb-label">1. Какой вариант отзыва показался удобнее?</label>
                        <div class="drom-fb-options">
                            ${optionsHtml}
                        </div>
                    </div>

                    <div class="drom-fb-group">
                        <label class="drom-fb-label">2. Оцените удобство поиска информации с тегами (от 1 до 5)</label>
                        <div class="drom-fb-rating" id="fbRatingGroup">
                            ${ratingBtnsHtml}
                        </div>
                        <input type="hidden" id="fbConvenienceScore" value="${currentData.convenienceScore || ''}" required />
                    </div>

                    <div class="drom-fb-group">
                        <label class="drom-fb-label" for="fbComment">3. Что понравилось или мешало при чтении?</label>
                        <textarea
                            id="fbComment"
                            class="drom-fb-textarea"
                            rows="2"
                            ${isLocked ? 'disabled' : ''}
                            placeholder="Напишите пару слов о вашем опыте..."
                        >${currentData.feedbackComment || ''}</textarea>
                    </div>

                    <div class="drom-fb-actions">
                        <button type="submit" class="drom-fb-submit" id="fbSubmitBtn" ${isLocked ? 'disabled' : ''}>
                            ${isLocked ? 'Отправлено ✓' : 'Отправить обратную связь'}
                        </button>
                        <button type="button" class="drom-fb-download-btn" id="fbDownloadJsonBtn" title="Скачать JSON">
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round">
                                <path d="M12 3v12"/>
                                <polyline points="7 10 12 15 17 10"/>
                                <line x1="5" y1="20" x2="19" y2="20"/>
                            </svg>
                        </button>
                    </div>

                    <div class="drom-fb-status" id="fbStatusText" style="color: ${isLocked ? '#7ee2a8' : '#ff8a8a'};">
                        ${isLocked ? 'Спасибо за помощь в улучшении Дрома!' : ''}
                    </div>
                </form>
            `;

            document.getElementById('dromFbCloseBtn').addEventListener('click', closeModal);

            const scoreInput = document.getElementById('fbConvenienceScore');
            const statusText = document.getElementById('fbStatusText');
            const commentEl = document.getElementById('fbComment');

            function persistFinalDraft() {
                const preferred = card.querySelector('input[name="preferredFormat"]:checked');
                saveFinalDraft({
                    preferredFormat: preferred ? preferred.value : '',
                    convenienceScore: scoreInput.value,
                    feedbackComment: commentEl.value
                });
            }

            document.getElementById('fbDownloadJsonBtn').addEventListener('click', () => {
                const preferred = card.querySelector('input[name="preferredFormat"]:checked');
                const sessionData = (window.DromTracker && DromTracker.getSession()) || {};

                const exportData = {
                    ...sessionData,
                    finalFeedback: {
                        preferredFormat: preferred ? preferred.value : '',
                        convenienceScore: scoreInput.value,
                        feedbackComment: commentEl.value
                    },
                    exportedAt: new Date().toISOString()
                };

                const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: 'application/json' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = `drom_ux_full_${Date.now()}.json`;
                a.click();
                URL.revokeObjectURL(url);
            });

            if (!isLocked) {
                card.querySelectorAll('.drom-fb-option input[type="radio"]').forEach((radio) => {
                    radio.addEventListener('change', () => {
                        card.querySelectorAll('.drom-fb-option').forEach((el) => el.classList.remove('selected'));
                        radio.closest('.drom-fb-option').classList.add('selected');
                        persistFinalDraft();
                    });
                });

                card.querySelectorAll('.drom-fb-rate-btn').forEach((btn) => {
                    btn.addEventListener('click', () => {
                        card.querySelectorAll('.drom-fb-rate-btn').forEach((b) => b.classList.remove('active'));
                        btn.classList.add('active');
                        scoreInput.value = btn.dataset.val;
                        statusText.textContent = '';
                        persistFinalDraft();
                    });
                });

                commentEl.addEventListener('input', persistFinalDraft);

                document.getElementById('dromFinalForm').addEventListener('submit', async (e) => {
                    e.preventDefault();

                    if (!scoreInput.value) {
                        statusText.style.color = '#ff8a8a';
                        statusText.textContent = 'Пожалуйста, выберите оценку от 1 до 5.';
                        return;
                    }

                    const submitBtn = document.getElementById('fbSubmitBtn');
                    const preferred = card.querySelector('input[name="preferredFormat"]:checked');

                    submitBtn.disabled = true;
                    submitBtn.textContent = 'Отправка...';
                    statusText.textContent = '';

                    card.querySelectorAll('input[type="radio"], .drom-fb-rate-btn, textarea').forEach((el) => {
                        el.disabled = true;
                        el.style.cursor = 'default';
                    });

                    try {
                        if (window.DromTracker) {
                            await DromTracker.submitFinalSession({
                                preferredFormat: preferred ? preferred.value : '',
                                convenienceScore: scoreInput.value,
                                feedbackComment: commentEl.value
                            });
                        }

                        clearFinalDraft();
                        markFinalButtonAsSent();
                        submitBtn.textContent = 'Отправлено ✓';
                        document.getElementById('finalModalTitle').textContent = 'Спасибо за участие!';
                        document.getElementById('finalModalSubtitle').textContent =
                            'Ваши ответы успешно сохранены и переданы. Повторная отправка не требуется.';
                        statusText.style.color = '#7ee2a8';
                        statusText.textContent = 'Спасибо за помощь в улучшении Дрома!';
                    } catch (err) {
                        submitBtn.disabled = false;
                        submitBtn.textContent = 'Отправить обратную связь';
                        card.querySelectorAll('input[type="radio"], .drom-fb-rate-btn, textarea').forEach((el) => {
                            el.disabled = false;
                            el.style.cursor = '';
                        });
                        statusText.style.color = '#ff8a8a';
                        statusText.textContent = 'Ошибка при отправке. Скачайте файл по иконке справа.';
                    }
                });
            }

            overlay.classList.add('open');
        });
    }
})();