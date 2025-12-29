import { useState, useEffect } from 'react';
import { Book, Award, TrendingUp, Lightbulb, CheckCircle, XCircle } from 'lucide-react';
import WebcamFeed from '../components/WebcamFeed';
import Chatbot from '../components/Chatbot';
import apiService from '../services/api';
import './LearningPage.css';

export default function LearningPage() {
    const [studentId] = useState('student_' + Math.random().toString(36).substr(2, 9));
    const [sessionId, setSessionId] = useState(null);
    const [selectedLesson, setSelectedLesson] = useState(null);
    const [lessons, setLessons] = useState([]);
    const [currentSection, setCurrentSection] = useState(0);
    const [currentEmotion, setCurrentEmotion] = useState(null);
    const [adaptiveFeedback, setAdaptiveFeedback] = useState(null);
    const [score, setScore] = useState(0);
    const [showHint, setShowHint] = useState(false);
    const [quizAnswer, setQuizAnswer] = useState(null);
    const [quizResult, setQuizResult] = useState(null);
    const [gamificationStats, setGamificationStats] = useState(null);

    useEffect(() => {
        loadLessons();
        loadGamificationStats();
    }, []);

    useEffect(() => {
        if (sessionId && currentEmotion) {
            logEmotion();
        }
    }, [currentEmotion]);

    const loadLessons = async () => {
        try {
            const response = await apiService.getLessons();
            setLessons(response.lessons);
        } catch (error) {
            console.error('Error loading lessons:', error);
        }
    };

    const loadGamificationStats = async () => {
        try {
            const stats = await apiService.getGamificationStats(studentId);
            setGamificationStats(stats);
        } catch (error) {
            console.error('Error loading gamification stats:', error);
        }
    };

    const startLesson = async (lesson) => {
        try {
            const response = await apiService.createSession(studentId, lesson.id);
            setSessionId(response.sessionId);

            const lessonData = await apiService.getLesson(lesson.id);
            setSelectedLesson(lessonData.lesson);
            setCurrentSection(0);
            setQuizAnswer(null);
            setQuizResult(null);
        } catch (error) {
            console.error('Error starting lesson:', error);
        }
    };

    const logEmotion = async () => {
        try {
            const response = await apiService.logEmotion(
                sessionId,
                currentEmotion.emotion,
                currentEmotion.confidence
            );

            setAdaptiveFeedback(response.adaptiveResponse);
        } catch (error) {
            console.error('Error logging emotion:', error);
        }
    };

    const handleEmotionDetected = (emotionData) => {
        setCurrentEmotion(emotionData);
    };

    const requestHint = async () => {
        try {
            const feedback = await apiService.getAdaptiveFeedback(sessionId);
            if (feedback.hint) {
                setShowHint(true);
                setAdaptiveFeedback(feedback.adaptiveResponse);
            }
        } catch (error) {
            console.error('Error getting hint:', error);
        }
    };

    const submitQuiz = async (answerIndex) => {
        setQuizAnswer(answerIndex);

        try {
            const currentContent = selectedLesson.content[currentSection];
            const quizItems = selectedLesson.content.filter(c => c.type === 'quiz');
            const currentQuizIndex = quizItems.findIndex(q => q === currentContent);

            const result = await apiService.submitQuizAnswer(
                sessionId,
                answerIndex,
                currentQuizIndex
            );

            setQuizResult(result);
            setScore(result.score);

            // Reload gamification stats
            setTimeout(() => {
                loadGamificationStats();
            }, 500);
        } catch (error) {
            console.error('Error submitting quiz:', error);
        }
    };

    const nextSection = () => {
        if (currentSection < selectedLesson.content.length - 1) {
            setCurrentSection(currentSection + 1);
            setQuizAnswer(null);
            setQuizResult(null);
            setShowHint(false);
        }
    };

    const previousSection = () => {
        if (currentSection > 0) {
            setCurrentSection(currentSection - 1);
            setQuizAnswer(null);
            setQuizResult(null);
            setShowHint(false);
        }
    };

    const renderContent = () => {
        if (!selectedLesson) return null;

        const content = selectedLesson.content[currentSection];

        switch (content.type) {
            case 'explanation':
                return (
                    <div className="content-card explanation-card fade-in">
                        <div className="card-icon">
                            <Book size={32} />
                        </div>
                        <p className="explanation-text">{content.text}</p>
                    </div>
                );

            case 'concept':
                return (
                    <div className="content-card concept-card fade-in">
                        <div className="concept-header">
                            <div className="card-icon">
                                <Lightbulb size={32} />
                            </div>
                            <h3>{content.title}</h3>
                        </div>
                        <p className="concept-text">{content.text}</p>
                        {content.example && (
                            <div className="code-example">
                                <div className="code-example-header">Example:</div>
                                <pre><code>{content.example}</code></pre>
                            </div>
                        )}
                    </div>
                );

            case 'quiz':
                return (
                    <div className="content-card quiz-card fade-in">
                        <div className="quiz-header">
                            <div className="card-icon">
                                <Award size={32} />
                            </div>
                            <h3>Quiz Time!</h3>
                        </div>
                        <p className="quiz-question">{content.question}</p>
                        <div className="quiz-options">
                            {content.options.map((option, index) => (
                                <button
                                    key={index}
                                    className={`quiz-option ${quizAnswer === index
                                            ? quizResult?.correct
                                                ? 'correct'
                                                : 'incorrect'
                                            : ''
                                        }`}
                                    onClick={() => submitQuiz(index)}
                                    disabled={quizAnswer !== null}
                                >
                                    <span className="option-letter">
                                        {String.fromCharCode(65 + index)}
                                    </span>
                                    <span className="option-text">{option}</span>
                                    {quizAnswer === index && (
                                        <span className="option-icon">
                                            {quizResult?.correct ? (
                                                <CheckCircle size={20} />
                                            ) : (
                                                <XCircle size={20} />
                                            )}
                                        </span>
                                    )}
                                </button>
                            ))}
                        </div>
                        {quizResult && (
                            <div className={`quiz-feedback ${quizResult.correct ? 'success' : 'error'}`}>
                                {quizResult.feedback}
                            </div>
                        )}
                    </div>
                );

            default:
                return null;
        }
    };

    return (
        <div className="learning-page">
            <header className="page-header">
                <div className="header-content-main">
                    <h1 className="page-title">
                        <span className="gradient-text">Emotion-Aware</span> Virtual Tutor
                    </h1>
                    <p className="page-subtitle">Personalized learning that adapts to you</p>
                </div>

                {gamificationStats && (
                    <div className="gamification-panel glass-card">
                        <div className="stats-row">
                            <div className="stat-item">
                                <TrendingUp size={20} />
                                <div>
                                    <div className="stat-value">Level {gamificationStats.level}</div>
                                    <div className="stat-label">Your Level</div>
                                </div>
                            </div>
                            <div className="stat-item">
                                <Award size={20} />
                                <div>
                                    <div className="stat-value">{gamificationStats.totalScore}</div>
                                    <div className="stat-label">Total Points</div>
                                </div>
                            </div>
                            <div className="stat-item">
                                <CheckCircle size={20} />
                                <div>
                                    <div className="stat-value">{gamificationStats.accuracy}%</div>
                                    <div className="stat-label">Accuracy</div>
                                </div>
                            </div>
                        </div>
                        {gamificationStats.badges && gamificationStats.badges.length > 0 && (
                            <div className="badges-row">
                                {gamificationStats.badges.map((badge, index) => (
                                    <div key={index} className="badge-item" title={badge.name}>
                                        <span className="badge-icon">{badge.icon}</span>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                )}
            </header>

            {!selectedLesson ? (
                <div className="lesson-selection">
                    <h2 className="section-title">Choose Your Lesson</h2>
                    <div className="lessons-grid">
                        {lessons.map((lesson) => (
                            <button
                                key={lesson.id}
                                className="lesson-card glass-card"
                                onClick={() => startLesson(lesson)}
                            >
                                <div className="lesson-icon">
                                    <Book size={32} />
                                </div>
                                <h3>{lesson.title}</h3>
                                <span className={`difficulty-badge badge-${lesson.difficulty}`}>
                                    {lesson.difficulty}
                                </span>
                            </button>
                        ))}
                    </div>
                </div>
            ) : (
                <div className="learning-interface">
                    <div className="main-content">
                        <div className="lesson-header glass-card">
                            <div>
                                <h2>{selectedLesson.title}</h2>
                                <div className="progress-info">
                                    Section {currentSection + 1} of {selectedLesson.content.length}
                                </div>
                            </div>
                            <div className="score-display">
                                <Award size={24} />
                                <span className="score-value">{score} pts</span>
                            </div>
                        </div>

                        {adaptiveFeedback && (
                            <div className="adaptive-feedback glass-card slide-in-left">
                                <div className="feedback-icon">💡</div>
                                <div className="feedback-content">
                                    <div className="feedback-title">Adaptive Tutor Says:</div>
                                    <p>{adaptiveFeedback.message}</p>
                                    <div className="feedback-meta">
                                        <span className="feedback-mood">
                                            Mood: {adaptiveFeedback.motivationalLevel}
                                        </span>
                                    </div>
                                </div>
                            </div>
                        )}

                        {renderContent()}

                        <div className="navigation-controls">
                            <button
                                className="btn btn-outline"
                                onClick={previousSection}
                                disabled={currentSection === 0}
                            >
                                ← Previous
                            </button>

                            <button
                                className="btn btn-ghost"
                                onClick={requestHint}
                            >
                                💡 Get Hint
                            </button>

                            <button
                                className="btn btn-primary"
                                onClick={nextSection}
                                disabled={currentSection === selectedLesson.content.length - 1}
                            >
                                Next →
                            </button>
                        </div>
                    </div>

                    <div className="sidebar">
                        <WebcamFeed
                            onEmotionDetected={handleEmotionDetected}
                            isActive={true}
                        />

                        <Chatbot
                            sessionId={sessionId}
                            currentEmotion={currentEmotion?.emotion}
                        />
                    </div>
                </div>
            )}
        </div>
    );
}
