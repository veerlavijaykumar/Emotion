import { useState, useRef, useEffect } from 'react';
import { Send, Bot, User } from 'lucide-react';
import apiService from '../services/api';
import './Chatbot.css';

export default function Chatbot({ sessionId, currentEmotion }) {
    const [messages, setMessages] = useState([
        {
            role: 'bot',
            content: '👋 Hi! I\'m your virtual tutor. I\'m here to help you learn and answer any questions you have!',
            timestamp: new Date(),
        },
    ]);
    const [inputMessage, setInputMessage] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const [suggestions, setSuggestions] = useState([
        'Can you explain this concept again?',
        'I\'m ready for a quiz!',
        'Show me an example',
        'What should I learn next?',
    ]);
    const messagesEndRef = useRef(null);
    const inputRef = useRef(null);

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    const handleSendMessage = async (messageText) => {
        const message = messageText || inputMessage;
        if (!message.trim() || !sessionId) return;

        // Add user message
        const userMessage = {
            role: 'user',
            content: message,
            timestamp: new Date(),
        };

        setMessages(prev => [...prev, userMessage]);
        setInputMessage('');
        setIsTyping(true);

        try {
            // Get bot response from API
            const response = await apiService.sendChatMessage(
                sessionId,
                message,
                currentEmotion
            );

            // Simulate typing delay
            setTimeout(() => {
                const botMessage = {
                    role: 'bot',
                    content: response.response,
                    emotion: response.emotion,
                    timestamp: new Date(),
                };

                setMessages(prev => [...prev, botMessage]);

                if (response.suggestions) {
                    setSuggestions(response.suggestions);
                }

                setIsTyping(false);
            }, 800);
        } catch (error) {
            console.error('Error sending message:', error);

            const errorMessage = {
                role: 'bot',
                content: 'I\'m having trouble connecting right now. Please try again!',
                timestamp: new Date(),
            };

            setMessages(prev => [...prev, errorMessage]);
            setIsTyping(false);
        }
    };

    const handleKeyPress = (e) => {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            handleSendMessage();
        }
    };

    const handleSuggestionClick = (suggestion) => {
        handleSendMessage(suggestion);
    };

    const getEmotionColor = (emotion) => {
        const colors = {
            happy: 'var(--emotion-happy)',
            engaged: 'var(--emotion-engaged)',
            neutral: 'var(--emotion-neutral)',
            confused: 'var(--emotion-confused)',
            bored: 'var(--emotion-bored)',
            frustrated: 'var(--emotion-frustrated)',
        };
        return colors[emotion] || 'var(--primary-500)';
    };

    return (
        <div className="chatbot-container glass-card">
            <div className="chatbot-header">
                <div className="header-content">
                    <div className="bot-avatar">
                        <Bot size={24} />
                    </div>
                    <div className="header-text">
                        <h3>Virtual Tutor</h3>
                        <p className="status-text">Always here to help</p>
                    </div>
                </div>
                {currentEmotion && (
                    <div
                        className="emotion-badge-small"
                        style={{ borderColor: getEmotionColor(currentEmotion) }}
                    >
                        <div
                            className="emotion-dot"
                            style={{ backgroundColor: getEmotionColor(currentEmotion) }}
                        />
                        <span>{currentEmotion}</span>
                    </div>
                )}
            </div>

            <div className="chatbot-messages">
                {messages.map((message, index) => (
                    <div
                        key={index}
                        className={`message ${message.role === 'user' ? 'user-message' : 'bot-message'} fade-in`}
                    >
                        <div className="message-avatar">
                            {message.role === 'user' ? (
                                <User size={20} />
                            ) : (
                                <Bot size={20} />
                            )}
                        </div>
                        <div className="message-content">
                            <p>{message.content}</p>
                            {message.emotion && (
                                <span
                                    className="message-emotion-tag"
                                    style={{ color: getEmotionColor(message.emotion) }}
                                >
                                    Responded to: {message.emotion}
                                </span>
                            )}
                        </div>
                    </div>
                ))}

                {isTyping && (
                    <div className="message bot-message fade-in">
                        <div className="message-avatar">
                            <Bot size={20} />
                        </div>
                        <div className="message-content typing-indicator">
                            <span></span>
                            <span></span>
                            <span></span>
                        </div>
                    </div>
                )}

                <div ref={messagesEndRef} />
            </div>

            {suggestions.length > 0 && (
                <div className="suggestions-container">
                    {suggestions.map((suggestion, index) => (
                        <button
                            key={index}
                            className="suggestion-chip"
                            onClick={() => handleSuggestionClick(suggestion)}
                        >
                            {suggestion}
                        </button>
                    ))}
                </div>
            )}

            <div className="chatbot-input-container">
                <input
                    ref={inputRef}
                    type="text"
                    className="chatbot-input"
                    placeholder="Ask me anything..."
                    value={inputMessage}
                    onChange={(e) => setInputMessage(e.target.value)}
                    onKeyPress={handleKeyPress}
                />
                <button
                    className="send-button"
                    onClick={() => handleSendMessage()}
                    disabled={!inputMessage.trim()}
                >
                    <Send size={20} />
                </button>
            </div>
        </div>
    );
}
