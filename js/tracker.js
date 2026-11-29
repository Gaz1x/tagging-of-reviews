const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbyZM0jb6cnIFrWzz4LHBT4QWDgLzetRdEiWNuE_qddO1YzFrj6kq4FzMVXTg2hXzGb5ww/exec';
const STORAGE_KEY = 'drom_ux_test_session';

const DromTracker = {
    // Получить текущую сессию из sessionStorage
    getSession() {
        const raw = sessionStorage.getItem(STORAGE_KEY);
        return raw ? JSON.parse(raw) : null;
    },

    // Сохранить сессию
    saveSession(session) {
        sessionStorage.setItem(STORAGE_KEY, JSON.stringify(session));
    },

    // 1. Старт теста (вызывать при нажатии "Перейти к отзывам" на index.html)
    startSession(mode) {
        const now = Date.now();
        const session = {
            mode: mode,
            device: window.innerWidth < 1024 ? 'mobile' : 'desktop',
            startTimestamp: now,
            startTime: new Date(now).toLocaleString('ru-RU'),
            viewedReviews: [], // массив ID отзывов
            clickedTags: [],   // массив названий тегов
            ctrlFCount: 0
        };
        this.saveSession(session);
    },

    // 2. Фиксация открытия отзыва (вызывать при загрузке detail.html)
    trackReviewView(reviewId) {
        const session = this.getSession();
        if (!session || !reviewId) return;
        session.viewedReviews.push(reviewId);
        this.saveSession(session);
    },

    // 3. Фиксация клика по тегу (вызывать в scrollToAndHighlight)
    trackTagClick(tagName) {
        const session = this.getSession();
        if (!session || !tagName) return;
        session.clickedTags.push(tagName);
        this.saveSession(session);
    },

    // 4. Фиксация нажатий Ctrl+F / Cmd+F (запускается автоматически на всех страницах)
    initCtrlFListener() {
        document.addEventListener('keydown', (e) => {
            if ((e.ctrlKey || e.metaKey) && e.code === 'KeyF') {
                const session = this.getSession();
                if (!session) return;
                session.ctrlFCount += 1;
                this.saveSession(session);
            }
        });
    },

    // 5. Финальная отправка в Google Таблицу (вызывать при нажатии "Ответить на задание")
    async submitResult({ taskAnswer, convenienceScore, feedbackComment }) {
        const session = this.getSession() || {
            mode: new URLSearchParams(window.location.search).get('mode') || 'unknown',
            device: window.innerWidth < 1024 ? 'mobile' : 'desktop',
            startTimestamp: Date.now(),
            startTime: new Date().toLocaleString('ru-RU'),
            viewedReviews: [],
            clickedTags: [],
            ctrlFCount: 0
        };

        const endTimestamp = Date.now();
        const durationSec = Math.max(1, Math.round((endTimestamp - session.startTimestamp) / 1000));

        const payload = {
            mode: session.mode,
            device: session.device,
            startTime: session.startTime,
            endTime: new Date(endTimestamp).toLocaleString('ru-RU'),
            durationSec: durationSec,
            viewedReviewsCount: session.viewedReviews.length,
            viewedReviewsList: session.viewedReviews.join(', '),
            tagClicksCount: session.clickedTags.length,
            clickedTagsList: session.clickedTags.join(', '),
            ctrlFCount: session.ctrlFCount,
            taskAnswer: taskAnswer,
            convenienceScore: convenienceScore,
            feedbackComment: feedbackComment
        };

        await fetch(GOOGLE_SCRIPT_URL, {
            method: 'POST',
            mode: 'no-cors',
            headers: { 'Content-Type': 'text/plain;charset=utf-8' },
            body: JSON.stringify(payload)
        });

        // Очищаем сессию после успешной отправки
        sessionStorage.removeItem(STORAGE_KEY);
    }
};

window.DromTracker = DromTracker;

// Автоматически включаем отслеживание Ctrl+F на любой странице, где подключен скрипт
DromTracker.initCtrlFListener();