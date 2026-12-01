(function () {
    const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbw-DT8H4sWsQAlKdViBYKUbMqphjq2n3dL3dHtvJKWXoaTW1DeywdzPHjAdzUHR4S-b_Q/exec';
    const SESSION_KEY = 'drom_paired_ux_session';

    function createEmptyReviewStats() {
        return {
            reviewId: '',
            openedAt: null,
            answeredAt: null,
            durationSec: 0,
            ctrlFCount: 0,
            clickedTags: [],
            correctCount: 0,
            totalQuestions: 0,
            answersSummary: ''
        };
    }

    const DromTracker = {
        activeMode: null,

        getSession() {
            try {
                const raw = sessionStorage.getItem(SESSION_KEY);
                return raw ? JSON.parse(raw) : null;
            } catch {
                return null;
            }
        },

        saveSession(session) {
            sessionStorage.setItem(SESSION_KEY, JSON.stringify(session));
        },

        startSession(modelId) {
            // Очищаем черновики и прогресс от предыдущего прохождения
            localStorage.removeItem('drom_quiz_drafts');
            localStorage.removeItem('drom_final_feedback_draft');
            localStorage.removeItem('drom_quiz_answers');
            localStorage.removeItem(`drom_viewed_${modelId}`);

            const now = Date.now();
            const session = {
                sessionId: `sess_${now}`,
                modelId: modelId,
                device: window.innerWidth < 1024 ? 'mobile' : 'desktop',
                startedAt: now,
                finalFeedback: {
                    preferredFormat: '',
                    convenienceScore: '',
                    feedbackComment: ''
                },
                plain: createEmptyReviewStats(),
                tags: createEmptyReviewStats()
            };
            this.saveSession(session);
        },

        enterReview(modelId, reviewId, mode) {
            let session = this.getSession();
            if (!session || session.modelId !== modelId) {
                this.startSession(modelId);
                session = this.getSession();
            }

            const bucketKey = mode === 'tags' ? 'tags' : 'plain';
            this.activeMode = bucketKey;

            const bucket = session[bucketKey];
            bucket.reviewId = reviewId;
            if (!bucket.openedAt) {
                bucket.openedAt = Date.now();
            }
            this.saveSession(session);
        },

        trackTagClick(tagName) {
            const session = this.getSession();
            if (!session || !tagName) return;
            session.tags.clickedTags.push(tagName);
            this.saveSession(session);
        },

        initCtrlFListener() {
            document.addEventListener('keydown', (e) => {
                if ((e.ctrlKey || e.metaKey) && e.code === 'KeyF') {
                    const session = this.getSession();
                    if (!session || !this.activeMode) return;
                    session[this.activeMode].ctrlFCount += 1;
                    this.saveSession(session);
                }
            });
        },

        recordQuizResult(mode, questions, userAnswersMap) {
            const session = this.getSession();
            if (!session) return;

            const bucketKey = mode === 'tags' ? 'tags' : 'plain';
            const bucket = session[bucketKey];
            const now = Date.now();

            bucket.answeredAt = now;
            if (bucket.openedAt) {
                bucket.durationSec = Math.max(1, Math.round((now - bucket.openedAt) / 1000));
            }

            let correct = 0;
            const summaryParts = [];

            (questions || []).forEach((q, idx) => {
                const chosen = userAnswersMap[q.id] || '';
                const isRight = q.correctOption ? chosen === q.correctOption : null;
                if (isRight === true) correct += 1;

                const mark = isRight === true ? '✓' : (isRight === false ? '✗' : '');
                summaryParts.push(`В${idx + 1}: ${chosen} ${mark}`.trim());
            });

            bucket.correctCount = correct;
            bucket.totalQuestions = (questions || []).length;
            bucket.answersSummary = summaryParts.join(' | ');

            this.saveSession(session);
        },

        buildPayload(session) {
            const now = Date.now();
            const totalDurationSec = Math.max(1, Math.round((now - session.startedAt) / 1000));
            const fb = session.finalFeedback || {};

            return {
                sessionId: session.sessionId,
                finishedAt: new Date(now).toLocaleString('ru-RU'),
                device: session.device,
                modelId: session.modelId,
                totalDurationSec: totalDurationSec,

                plainDurationSec: session.plain.durationSec,
                plainCtrlFCount: session.plain.ctrlFCount,
                plainScore: session.plain.totalQuestions
                    ? `${session.plain.correctCount} из ${session.plain.totalQuestions}`
                    : '',
                plainAnswersText: session.plain.answersSummary,

                tagsDurationSec: session.tags.durationSec,
                tagsCtrlFCount: session.tags.ctrlFCount,
                tagClicksCount: session.tags.clickedTags.length,
                clickedTagsList: session.tags.clickedTags.join(', '),
                tagsScore: session.tags.totalQuestions
                    ? `${session.tags.correctCount} из ${session.tags.totalQuestions}`
                    : '',
                tagsAnswersText: session.tags.answersSummary,

                preferredFormat: fb.preferredFormat || '',
                convenienceScore: fb.convenienceScore || '',
                feedbackComment: fb.feedbackComment || ''
            };
        },

        // Тихая фоновая синхронизация (вызывается сразу после ответа на любой квиз)
        async syncSession() {
            const session = this.getSession();
            if (!session) return;

            const payload = this.buildPayload(session);
            await fetch(GOOGLE_SCRIPT_URL, {
                method: 'POST',
                mode: 'no-cors',
                keepalive: true, // гарантирует отправку, даже если пользователь сразу уйдёт со страницы
                headers: { 'Content-Type': 'text/plain;charset=utf-8' },
                body: JSON.stringify(payload)
            });
        },

        // Финальная отправка с данными анкеты обратной связи
        async submitFinalSession({ preferredFormat, convenienceScore, feedbackComment }) {
            const session = this.getSession();
            if (!session) throw new Error('Сессия не найдена');

            session.finalFeedback = {
                preferredFormat,
                convenienceScore,
                feedbackComment
            };
            this.saveSession(session);

            await this.syncSession();
        }
    };

    window.DromTracker = DromTracker;
    DromTracker.initCtrlFListener();
})();