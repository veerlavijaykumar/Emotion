import { useEffect, useRef, useState } from 'react';
import emotionDetectionService from '../services/emotionDetection';
import './WebcamFeed.css';

export default function WebcamFeed({ onEmotionDetected, isActive }) {
    const videoRef = useRef(null);
    const [stream, setStream] = useState(null);
    const [modelsLoaded, setModelsLoaded] = useState(false);
    const [currentEmotion, setCurrentEmotion] = useState(null);
    const [error, setError] = useState(null);

    useEffect(() => {
        initializeWebcam();
        loadModels();

        return () => {
            stopWebcam();
        };
    }, []);

    useEffect(() => {
        if (isActive && modelsLoaded && videoRef.current) {
            startDetection();
        } else {
            stopDetection();
        }

        return () => stopDetection();
    }, [isActive, modelsLoaded]);

    const loadModels = async () => {
        const loaded = await emotionDetectionService.loadModels();
        setModelsLoaded(loaded);
    };

    const initializeWebcam = async () => {
        try {
            const mediaStream = await navigator.mediaDevices.getUserMedia({
                video: { width: 640, height: 480 },
                audio: false,
            });

            if (videoRef.current) {
                videoRef.current.srcObject = mediaStream;
                setStream(mediaStream);
            }
        } catch (err) {
            console.error('Error accessing webcam:', err);
            setError('Unable to access webcam. Please grant camera permissions.');
        }
    };

    const stopWebcam = () => {
        if (stream) {
            stream.getTracks().forEach(track => track.stop());
        }
        emotionDetectionService.stopContinuousDetection();
    };

    const startDetection = () => {
        if (!videoRef.current) return;

        emotionDetectionService.startContinuousDetection(
            videoRef.current,
            (result) => {
                setCurrentEmotion(result);
                if (onEmotionDetected) {
                    onEmotionDetected(result);
                }
            },
            2000 // Check every 2 seconds
        );
    };

    const stopDetection = () => {
        emotionDetectionService.stopContinuousDetection();
    };

    const getEmotionColor = (emotion) => {
        const colors = {
            happy: '#FFC107',
            engaged: '#22C55E',
            neutral: '#0EA5E9',
            confused: '#A855F7',
            bored: '#FB923C',
            frustrated: '#EF4444',
        };
        return colors[emotion] || '#64748B';
    };

    const getEmotionEmoji = (emotion) => {
        const emojis = {
            happy: '😊',
            engaged: '🎯',
            neutral: '😐',
            confused: '🤔',
            bored: '😑',
            frustrated: '😤',
        };
        return emojis[emotion] || '🙂';
    };

    return (
        <div className="webcam-container">
            <div className="webcam-feed-wrapper">
                <video
                    ref={videoRef}
                    autoPlay
                    muted
                    playsInline
                    className="webcam-video"
                />

                {!modelsLoaded && (
                    <div className="loading-overlay">
                        <div className="loading-spinner"></div>
                        <p>Loading emotion detection models...</p>
                    </div>
                )}

                {error && (
                    <div className="error-overlay">
                        <p>{error}</p>
                    </div>
                )}

                {currentEmotion && isActive && (
                    <div
                        className="emotion-overlay"
                        style={{ borderColor: getEmotionColor(currentEmotion.emotion) }}
                    >
                        <div className="emotion-indicator-live">
                            <span className="emotion-emoji">
                                {getEmotionEmoji(currentEmotion.emotion)}
                            </span>
                            <div className="emotion-details">
                                <span className="emotion-name">
                                    {currentEmotion.emotion}
                                </span>
                                <div className="confidence-bar">
                                    <div
                                        className="confidence-fill"
                                        style={{
                                            width: `${currentEmotion.confidence * 100}%`,
                                            backgroundColor: getEmotionColor(currentEmotion.emotion)
                                        }}
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>

            <div className="webcam-status">
                <div className={`status-dot ${isActive ? 'active' : ''}`}></div>
                <span className="status-text">
                    {isActive ? 'Monitoring emotions' : 'Detection paused'}
                </span>
            </div>
        </div>
    );
}
