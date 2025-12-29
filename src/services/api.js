const API_BASE_URL = 'http://localhost:3001/api';

class APIService {
    async request(endpoint, options = {}) {
        try {
            const response = await fetch(`${API_BASE_URL}${endpoint}`, {
                headers: {
                    'Content-Type': 'application/json',
                    ...options.headers,
                },
                ...options,
            });

            if (!response.ok) {
                throw new Error(`API error: ${response.statusText}`);
            }

            return await response.json();
        } catch (error) {
            console.error('API request failed:', error);
            throw error;
        }
    }

    // Lessons
    async getLessons() {
        return this.request('/lessons');
    }

    async getLesson(lessonId) {
        return this.request(`/lessons/${lessonId}`);
    }

    // Session Management
    async createSession(studentId, lessonId) {
        return this.request('/session/create', {
            method: 'POST',
            body: JSON.stringify({ studentId, lessonId }),
        });
    }

    async getSessionProgress(sessionId) {
        return this.request(`/session/${sessionId}/progress`);
    }

    // Emotion Tracking
    async logEmotion(sessionId, emotion, confidence) {
        return this.request('/emotion/log', {
            method: 'POST',
            body: JSON.stringify({ sessionId, emotion, confidence }),
        });
    }

    // Adaptive Feedback
    async getAdaptiveFeedback(sessionId) {
        return this.request('/feedback/adaptive', {
            method: 'POST',
            body: JSON.stringify({ sessionId }),
        });
    }

    // Quiz
    async submitQuizAnswer(sessionId, answer, questionIndex) {
        return this.request('/quiz/submit', {
            method: 'POST',
            body: JSON.stringify({ sessionId, answer, questionIndex }),
        });
    }

    // Gamification
    async getGamificationStats(studentId) {
        return this.request(`/gamification/${studentId}`);
    }

    // Chatbot
    async sendChatMessage(sessionId, message, currentEmotion) {
        return this.request('/chat', {
            method: 'POST',
            body: JSON.stringify({ sessionId, message, currentEmotion }),
        });
    }
}

export default new APIService();
