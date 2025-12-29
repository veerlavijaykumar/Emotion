import * as faceapi from 'face-api.js';

class EmotionDetectionService {
    constructor() {
        this.modelsLoaded = false;
        this.isDetecting = false;
        this.detectionInterval = null;
        this.emotionHistory = [];
        this.maxHistoryLength = 10;
    }

    async loadModels() {
        if (this.modelsLoaded) return true;

        try {
            const MODEL_URL = '/models';

            await Promise.all([
                faceapi.nets.tinyFaceDetector.loadFromUri(MODEL_URL),
                faceapi.nets.faceLandmark68Net.loadFromUri(MODEL_URL),
                faceapi.nets.faceRecognitionNet.loadFromUri(MODEL_URL),
                faceapi.nets.faceExpressionNet.loadFromUri(MODEL_URL)
            ]);

            this.modelsLoaded = true;
            console.log('✅ Face-API models loaded successfully');
            return true;
        } catch (error) {
            console.error('❌ Error loading models:', error);
            return false;
        }
    }

    async detectEmotion(videoElement) {
        if (!this.modelsLoaded) {
            console.warn('Models not loaded yet');
            return null;
        }

        try {
            const detections = await faceapi
                .detectSingleFace(videoElement, new faceapi.TinyFaceDetectorOptions())
                .withFaceLandmarks()
                .withFaceExpressions();

            if (!detections) {
                return null;
            }

            const expressions = detections.expressions;
            const emotion = this.mapExpressionToEmotion(expressions);

            // Add to history
            this.addToHistory(emotion);

            return {
                emotion: emotion.name,
                confidence: emotion.confidence,
                expressions: expressions,
                dominantEmotion: this.getDominantEmotion()
            };
        } catch (error) {
            console.error('Detection error:', error);
            return null;
        }
    }

    mapExpressionToEmotion(expressions) {
        // Map face-api.js expressions to our emotion categories
        const emotionMapping = {
            happy: 'happy',
            sad: 'frustrated',
            angry: 'frustrated',
            fearful: 'confused',
            disgusted: 'bored',
            surprised: 'engaged',
            neutral: 'neutral'
        };

        // Get the expression with highest confidence
        let maxExpression = 'neutral';
        let maxValue = 0;

        Object.entries(expressions).forEach(([expression, value]) => {
            if (value > maxValue) {
                maxValue = value;
                maxExpression = expression;
            }
        });

        // Additional logic to detect confusion and boredom
        const mappedEmotion = emotionMapping[maxExpression] || 'neutral';

        // Check for confusion patterns (low confidence in general, mix of emotions)
        const emotionCount = Object.values(expressions).filter(v => v > 0.2).length;
        if (emotionCount > 3 && maxValue < 0.5) {
            return { name: 'confused', confidence: 0.6 };
        }

        // Check for boredom (sustained neutral with low engagement)
        const recentNeutral = this.emotionHistory.slice(-5).filter(e => e.name === 'neutral').length;
        if (maxExpression === 'neutral' && recentNeutral >= 4) {
            return { name: 'bored', confidence: 0.65 };
        }

        // Check for engagement (positive expressions, focused)
        if ((expressions.happy > 0.3 && expressions.surprised > 0.2) || expressions.happy > 0.6) {
            return { name: 'engaged', confidence: Math.max(expressions.happy, expressions.surprised) };
        }

        return { name: mappedEmotion, confidence: maxValue };
    }

    addToHistory(emotion) {
        this.emotionHistory.push({
            ...emotion,
            timestamp: Date.now()
        });

        // Keep only recent history
        if (this.emotionHistory.length > this.maxHistoryLength) {
            this.emotionHistory.shift();
        }
    }

    getDominantEmotion() {
        if (this.emotionHistory.length === 0) return 'neutral';

        const emotionCounts = {};
        this.emotionHistory.forEach(e => {
            emotionCounts[e.name] = (emotionCounts[e.name] || 0) + 1;
        });

        return Object.entries(emotionCounts)
            .sort((a, b) => b[1] - a[1])[0][0];
    }

    startContinuousDetection(videoElement, callback, interval = 2000) {
        if (this.isDetecting) {
            console.warn('Detection already running');
            return;
        }

        this.isDetecting = true;

        this.detectionInterval = setInterval(async () => {
            const result = await this.detectEmotion(videoElement);
            if (result && callback) {
                callback(result);
            }
        }, interval);

        console.log('🎭 Started continuous emotion detection');
    }

    stopContinuousDetection() {
        if (this.detectionInterval) {
            clearInterval(this.detectionInterval);
            this.detectionInterval = null;
            this.isDetecting = false;
            console.log('⏹️ Stopped emotion detection');
        }
    }

    getEmotionStats() {
        if (this.emotionHistory.length === 0) {
            return {};
        }

        const stats = {};
        this.emotionHistory.forEach(e => {
            stats[e.name] = (stats[e.name] || 0) + 1;
        });

        // Convert to percentages
        const total = this.emotionHistory.length;
        Object.keys(stats).forEach(key => {
            stats[key] = ((stats[key] / total) * 100).toFixed(1);
        });

        return stats;
    }

    clearHistory() {
        this.emotionHistory = [];
    }

    getEmotionTrend() {
        if (this.emotionHistory.length < 3) return 'stable';

        const recent = this.emotionHistory.slice(-3);
        const positiveEmotions = ['happy', 'engaged'];
        const negativeEmotions = ['frustrated', 'confused', 'bored'];

        const recentPositive = recent.filter(e => positiveEmotions.includes(e.name)).length;
        const recentNegative = recent.filter(e => negativeEmotions.includes(e.name)).length;

        if (recentPositive > recentNegative) return 'improving';
        if (recentNegative > recentPositive) return 'declining';
        return 'stable';
    }
}

export default new EmotionDetectionService();
