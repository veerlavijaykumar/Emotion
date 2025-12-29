import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';

const app = express();
const PORT = 3001;

// Middleware
app.use(cors());
app.use(bodyParser.json());

// In-memory storage for student sessions and progress
const studentSessions = new Map();
const lessonContent = new Map();

// Initialize lesson content
function initializeLessons() {
  lessonContent.set('introduction', {
    id: 'introduction',
    title: 'Introduction to Programming',
    difficulty: 'beginner',
    content: [
      {
        type: 'explanation',
        text: 'Programming is the process of creating instructions for computers to follow. Let\'s start with the basics!'
      },
      {
        type: 'concept',
        title: 'What is a Variable?',
        text: 'A variable is like a container that stores information. Think of it as a labeled box where you can put different things.',
        example: 'let studentName = "Alex";'
      },
      {
        type: 'quiz',
        question: 'What does a variable do?',
        options: [
          'Stores information',
          'Deletes files',
          'Plays music',
          'Sends emails'
        ],
        correctAnswer: 0
      }
    ]
  });

  lessonContent.set('conditionals', {
    id: 'conditionals',
    title: 'Conditional Statements',
    difficulty: 'beginner',
    content: [
      {
        type: 'explanation',
        text: 'Conditional statements let your code make decisions! They work like "if-then" logic in everyday life.'
      },
      {
        type: 'concept',
        title: 'If Statements',
        text: 'An if statement checks if something is true, and only runs code when the condition is met.',
        example: 'if (temperature > 30) {\n  console.log("It\'s hot!");\n}'
      },
      {
        type: 'quiz',
        question: 'When does an if statement execute its code?',
        options: [
          'Always',
          'Never',
          'When the condition is true',
          'When the condition is false'
        ],
        correctAnswer: 2
      }
    ]
  });

  lessonContent.set('loops', {
    id: 'loops',
    title: 'Loops and Iteration',
    difficulty: 'intermediate',
    content: [
      {
        type: 'explanation',
        text: 'Loops help you repeat actions without writing the same code multiple times. They\'re incredibly powerful!'
      },
      {
        type: 'concept',
        title: 'For Loops',
        text: 'A for loop repeats code a specific number of times.',
        example: 'for (let i = 0; i < 5; i++) {\n  console.log("Count: " + i);\n}'
      },
      {
        type: 'quiz',
        question: 'What\'s the main purpose of a loop?',
        options: [
          'To delete code',
          'To repeat actions',
          'To create variables',
          'To style webpages'
        ],
        correctAnswer: 1
      }
    ]
  });
}

// Adaptive tutoring engine based on emotions
class AdaptiveTutoringEngine {
  constructor() {
    this.emotionThresholds = {
      confusion: 3,
      boredom: 2,
      engagement: 5,
      frustration: 2
    };
    
    this.adaptiveStrategies = {
      confused: [
        'Let me break this down into simpler steps...',
        'Here\'s another way to think about this concept...',
        'Let\'s review the previous section before moving forward.',
        'Would you like a practical example to clarify this?'
      ],
      bored: [
        'Ready for a challenge? Let\'s try something more advanced!',
        'How about a fun coding quiz to test your knowledge?',
        'Let\'s apply this to a real-world problem!',
        'Want to see an interesting use case of this concept?'
      ],
      engaged: [
        'You\'re doing great! Let\'s keep this momentum going!',
        'Excellent focus! Ready for the next topic?',
        'Your learning pace is perfect. Let\'s continue!',
        'Great job! This is the perfect time to learn something new.'
      ],
      frustrated: [
        'Take a deep breath! You\'re making progress.',
        'Let\'s take a small break and come back refreshed.',
        'This is challenging, but you can do it! Want a hint?',
        'Everyone struggles with this at first. You\'re not alone!'
      ],
      happy: [
        'Your positive energy is wonderful! Let\'s build on it!',
        'I can see you\'re enjoying this! That\'s the spirit!',
        'Keep that enthusiasm! Learning should be fun!',
        'Your happiness is contagious! Let\'s continue exploring!'
      ],
      neutral: [
        'Let\'s continue with the lesson at a steady pace.',
        'Ready to move forward?',
        'Here\'s what we\'ll learn next...',
        'Let\'s build on what you\'ve learned.'
      ]
    };
  }

  analyzeEmotionPattern(emotionHistory) {
    if (emotionHistory.length === 0) return 'neutral';
    
    const recentEmotions = emotionHistory.slice(-5);
    const emotionCounts = {};
    
    recentEmotions.forEach(e => {
      emotionCounts[e.emotion] = (emotionCounts[e.emotion] || 0) + 1;
    });
    
    const dominant = Object.entries(emotionCounts)
      .sort((a, b) => b[1] - a[1])[0];
    
    return dominant ? dominant[0] : 'neutral';
  }

  getAdaptiveResponse(dominantEmotion, context) {
    const strategies = this.adaptiveStrategies[dominantEmotion] || this.adaptiveStrategies.neutral;
    const randomIndex = Math.floor(Math.random() * strategies.length);
    
    return {
      message: strategies[randomIndex],
      action: this.determineAction(dominantEmotion, context),
      paceAdjustment: this.getPaceAdjustment(dominantEmotion),
      motivationalLevel: this.getMotivationalLevel(dominantEmotion)
    };
  }

  determineAction(emotion, context) {
    const actions = {
      confused: 'provide_hint',
      bored: 'increase_difficulty',
      engaged: 'continue_current_pace',
      frustrated: 'simplify_content',
      happy: 'positive_reinforcement',
      neutral: 'maintain_pace'
    };
    
    return actions[emotion] || 'maintain_pace';
  }

  getPaceAdjustment(emotion) {
    const adjustments = {
      confused: -0.3,
      bored: 0.4,
      engaged: 0.1,
      frustrated: -0.4,
      happy: 0.2,
      neutral: 0
    };
    
    return adjustments[emotion] || 0;
  }

  getMotivationalLevel(emotion) {
    const levels = {
      confused: 'supportive',
      bored: 'challenging',
      engaged: 'encouraging',
      frustrated: 'reassuring',
      happy: 'celebratory',
      neutral: 'informative'
    };
    
    return levels[emotion] || 'informative';
  }

  generateHint(lessonId, sectionIndex) {
    const hints = {
      'introduction': [
        'Think of variables as labeled storage boxes.',
        'Variables can hold different types of data: numbers, text, true/false values.',
        'You can change what\'s inside a variable anytime!'
      ],
      'conditionals': [
        'If statements are like asking "Is this true?"',
        'The code inside { } only runs when the condition is true.',
        'You can chain conditions with else if and else.'
      ],
      'loops': [
        'Loops save you from writing repetitive code.',
        'The loop counter (i) keeps track of how many times you\'ve looped.',
        'Make sure your loop has a way to stop, or it will run forever!'
      ]
    };
    
    const lessonHints = hints[lessonId] || ['Keep trying! You\'re on the right track.'];
    return lessonHints[sectionIndex % lessonHints.length];
  }
}

const tutorEngine = new AdaptiveTutoringEngine();

// Initialize lessons
initializeLessons();

// API Routes

// Get all available lessons
app.get('/api/lessons', (req, res) => {
  const lessons = Array.from(lessonContent.values()).map(lesson => ({
    id: lesson.id,
    title: lesson.title,
    difficulty: lesson.difficulty
  }));
  
  res.json({ lessons });
});

// Get specific lesson content
app.get('/api/lessons/:lessonId', (req, res) => {
  const { lessonId } = req.params;
  const lesson = lessonContent.get(lessonId);
  
  if (!lesson) {
    return res.status(404).json({ error: 'Lesson not found' });
  }
  
  res.json({ lesson });
});

// Create or update student session
app.post('/api/session/create', (req, res) => {
  const { studentId, lessonId } = req.body;
  
  if (!studentId || !lessonId) {
    return res.status(400).json({ error: 'Missing required fields' });
  }
  
  const sessionId = `${studentId}_${lessonId}_${Date.now()}`;
  
  studentSessions.set(sessionId, {
    sessionId,
    studentId,
    lessonId,
    startTime: new Date(),
    emotionHistory: [],
    currentSection: 0,
    score: 0,
    hints: 0,
    correctAnswers: 0,
    incorrectAnswers: 0,
    completedSections: []
  });
  
  res.json({ sessionId, message: 'Session created successfully' });
});

// Log emotion data
app.post('/api/emotion/log', (req, res) => {
  const { sessionId, emotion, confidence } = req.body;
  
  if (!sessionId || !emotion) {
    return res.status(400).json({ error: 'Missing required fields' });
  }
  
  const session = studentSessions.get(sessionId);
  
  if (!session) {
    return res.status(404).json({ error: 'Session not found' });
  }
  
  // Add emotion to history
  session.emotionHistory.push({
    emotion,
    confidence,
    timestamp: new Date(),
    section: session.currentSection
  });
  
  // Analyze emotion pattern
  const dominantEmotion = tutorEngine.analyzeEmotionPattern(session.emotionHistory);
  
  // Get adaptive response
  const adaptiveResponse = tutorEngine.getAdaptiveResponse(dominantEmotion, {
    lessonId: session.lessonId,
    section: session.currentSection
  });
  
  res.json({
    logged: true,
    dominantEmotion,
    adaptiveResponse
  });
});

// Get adaptive feedback
app.post('/api/feedback/adaptive', (req, res) => {
  const { sessionId } = req.body;
  
  const session = studentSessions.get(sessionId);
  
  if (!session) {
    return res.status(404).json({ error: 'Session not found' });
  }
  
  const dominantEmotion = tutorEngine.analyzeEmotionPattern(session.emotionHistory);
  const adaptiveResponse = tutorEngine.getAdaptiveResponse(dominantEmotion, {
    lessonId: session.lessonId,
    section: session.currentSection
  });
  
  // Generate hint if needed
  let hint = null;
  if (adaptiveResponse.action === 'provide_hint') {
    hint = tutorEngine.generateHint(session.lessonId, session.currentSection);
    session.hints++;
  }
  
  res.json({
    dominantEmotion,
    adaptiveResponse,
    hint,
    sessionStats: {
      score: session.score,
      hintsUsed: session.hints,
      correctAnswers: session.correctAnswers,
      incorrectAnswers: session.incorrectAnswers
    }
  });
});

// Submit quiz answer
app.post('/api/quiz/submit', (req, res) => {
  const { sessionId, answer, questionIndex } = req.body;
  
  const session = studentSessions.get(sessionId);
  
  if (!session) {
    return res.status(404).json({ error: 'Session not found' });
  }
  
  const lesson = lessonContent.get(session.lessonId);
  const quizItems = lesson.content.filter(item => item.type === 'quiz');
  
  if (questionIndex >= quizItems.length) {
    return res.status(400).json({ error: 'Invalid question index' });
  }
  
  const question = quizItems[questionIndex];
  const isCorrect = answer === question.correctAnswer;
  
  if (isCorrect) {
    session.correctAnswers++;
    session.score += 10;
  } else {
    session.incorrectAnswers++;
  }
  
  // Get motivational message based on current emotion
  const dominantEmotion = tutorEngine.analyzeEmotionPattern(session.emotionHistory);
  const feedback = isCorrect 
    ? '🎉 Excellent! You got it right!' 
    : '💡 Not quite, but great effort! Let\'s review this concept.';
  
  res.json({
    correct: isCorrect,
    feedback,
    score: session.score,
    dominantEmotion
  });
});

// Get session progress
app.get('/api/session/:sessionId/progress', (req, res) => {
  const { sessionId } = req.params;
  const session = studentSessions.get(sessionId);
  
  if (!session) {
    return res.status(404).json({ error: 'Session not found' });
  }
  
  const emotionDistribution = {};
  session.emotionHistory.forEach(e => {
    emotionDistribution[e.emotion] = (emotionDistribution[e.emotion] || 0) + 1;
  });
  
  res.json({
    sessionId,
    score: session.score,
    correctAnswers: session.correctAnswers,
    incorrectAnswers: session.incorrectAnswers,
    hintsUsed: session.hints,
    emotionDistribution,
    duration: new Date() - session.startTime,
    currentSection: session.currentSection
  });
});

// Get gamification stats
app.get('/api/gamification/:studentId', (req, res) => {
  const { studentId } = req.params;
  
  // Calculate stats across all sessions for this student
  const studentSessionsList = Array.from(studentSessions.values())
    .filter(s => s.studentId === studentId);
  
  const totalScore = studentSessionsList.reduce((sum, s) => sum + s.score, 0);
  const totalCorrect = studentSessionsList.reduce((sum, s) => sum + s.correctAnswers, 0);
  const totalIncorrect = studentSessionsList.reduce((sum, s) => sum + s.incorrectAnswers, 0);
  
  const level = Math.floor(totalScore / 100) + 1;
  const nextLevelScore = level * 100;
  
  const badges = [];
  if (totalCorrect >= 5) badges.push({ name: 'Quick Learner', icon: '🌟' });
  if (totalCorrect >= 10) badges.push({ name: 'Knowledge Seeker', icon: '📚' });
  if (totalScore >= 100) badges.push({ name: 'Century Club', icon: '💯' });
  if (studentSessionsList.length >= 3) badges.push({ name: 'Persistent', icon: '🎯' });
  
  res.json({
    level,
    totalScore,
    nextLevelScore,
    badges,
    accuracy: totalCorrect + totalIncorrect > 0 
      ? (totalCorrect / (totalCorrect + totalIncorrect) * 100).toFixed(1)
      : 0,
    sessionsCompleted: studentSessionsList.length
  });
});

// Chatbot endpoint - Adaptive conversational AI
app.post('/api/chat', (req, res) => {
  const { sessionId, message, currentEmotion } = req.body;
  
  const session = studentSessions.get(sessionId);
  
  if (!session) {
    return res.status(404).json({ error: 'Session not found' });
  }
  
  // Analyze the message and generate context-aware response
  const dominantEmotion = currentEmotion || tutorEngine.analyzeEmotionPattern(session.emotionHistory);
  
  let response = '';
  const messageLower = message.toLowerCase();
  
  // Intent detection
  if (messageLower.includes('help') || messageLower.includes('stuck') || messageLower.includes('don\'t understand')) {
    const hint = tutorEngine.generateHint(session.lessonId, session.currentSection);
    response = `I'm here to help! ${hint} Would you like me to explain it differently?`;
  } else if (messageLower.includes('next') || messageLower.includes('continue')) {
    response = 'Great! Let\'s move forward to the next section. You\'re making excellent progress!';
  } else if (messageLower.includes('quiz') || messageLower.includes('test')) {
    response = 'Ready to test your knowledge? Let me prepare a quiz for you!';
  } else if (messageLower.includes('break') || messageLower.includes('tired')) {
    response = 'Taking breaks is important! Step away for a bit and come back when you\'re refreshed. Your progress is saved.';
  } else {
    // Emotion-based responses
    const emotionResponses = {
      confused: 'I notice you might be struggling with this. Let me explain it in a different way...',
      frustrated: 'I understand this can be challenging. Take a deep breath - you\'re doing better than you think!',
      bored: 'Looking for more excitement? Let\'s try a hands-on coding challenge!',
      happy: 'I love your enthusiasm! Let\'s channel that energy into learning something amazing!',
      engaged: 'Your focus is impressive! This is exactly the mindset for learning.',
      neutral: 'I\'m here to help you learn. What would you like to explore?'
    };
    
    response = emotionResponses[dominantEmotion] || 'I\'m your virtual tutor, here to help you learn programming. How can I assist you?';
  }
  
  res.json({
    response,
    emotion: dominantEmotion,
    suggestions: [
      'Can you explain this concept again?',
      'I\'m ready for a quiz!',
      'Show me an example',
      'What should I learn next?'
    ]
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Emotion-Aware Tutor Server running on http://localhost:${PORT}`);
  console.log(`📚 Adaptive learning engine initialized`);
  console.log(`🎯 Ready to personalize education!`);
});
