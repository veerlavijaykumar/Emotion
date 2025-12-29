# 🎓 Emotion-Aware Virtual Tutor

An intelligent, adaptive learning platform that uses facial emotion recognition to personalize the educational experience in real-time. Built with React, Node.js, and Deep Learning.

![Project Banner](https://img.shields.io/badge/AI-Powered-blue) ![React](https://img.shields.io/badge/React-18-61DAFB) ![Node.js](https://img.shields.io/badge/Node.js-Express-green)

## 🌟 Features

### 🎭 Real-Time Emotion Detection
- Facial expression analysis using face-api.js and CNN models
- Detects 6 emotional states: Happy, Engaged, Neutral, Confused, Bored, Frustrated
- Continuous monitoring with 2-second intervals
- Advanced emotion mapping logic that goes beyond basic expressions

### 🧠 Adaptive Learning Engine
- Dynamic content delivery based on emotional state
- Automatic pace adjustment (speeds up when bored, slows down when confused)
- Context-aware hints and motivational prompts
- Emotion-responsive feedback system

### 💬 Intelligent Chatbot
- Emotion-aware conversational AI
- Intent detection for common student queries
- Dynamic response generation based on current emotional state
- Suggestion chips for quick interactions

### 📊 Gamification & Progress Tracking
- Level-based progression system
- Achievement badges (Quick Learner, Knowledge Seeker, Century Club, Persistent)
- Real-time score tracking
- Accuracy percentage calculations
- Comprehensive progress dashboards

### 📚 Interactive Lessons
- Multiple lesson types: explanations, concepts with examples, quizzes
- Code examples with syntax highlighting
- Instant quiz feedback
- Hint system for struggling students

## 🏗️ Architecture

### Frontend (React + Vite)
```
src/
├── components/
│   ├── WebcamFeed.jsx       # Webcam + emotion detection
│   └── Chatbot.jsx           # Emotion-aware chatbot
├── pages/
│   └── LearningPage.jsx      # Main learning interface
├── services/
│   ├── emotionDetection.js   # Face-API integration
│   └── api.js                # Backend API client
└── App.jsx                   # Landing page + routing
```

### Backend (Node.js + Express)
```
server/
├── server.js                 # API server + adaptive engine
└── package.json
```

### Key Technologies
- **Frontend**: React 18, Vite, face-api.js, recharts, lucide-react
- **Backend**: Node.js, Express, CORS
- **ML/DL**: TensorFlow.js (via face-api.js), CNN models (FER-2013 based)
- **Styling**: Custom CSS with design system, glassmorphism, animations

## 🚀 Getting Started

### Prerequisites
- Node.js 20.19+ or 22.12+ (for Vite 7)
- Webcam access
- Modern browser (Chrome, Firefox, Edge)

### Installation

1. **Clone or navigate to the project**
   ```bash
   cd /Users/vijaykumar/Desktop/ProjectK
   ```

2. **Install frontend dependencies**
   ```bash
   npm install
   ```

3. **Install backend dependencies**
   ```bash
   cd server
   npm install
   cd ..
   ```

4. **Download face-api.js models**
   ```bash
   chmod +x setup-models.sh
   ./setup-models.sh
   ```

### Running the Application

**Terminal 1 - Start Backend Server:**
```bash
cd server
npm start
```
Server will run on `http://localhost:3001`

**Terminal 2 - Start Frontend:**
```bash
npm run dev
```
App will open at `http://localhost:5173`

## 📖 Usage Guide

1. **Landing Page**: Click "Start Learning" to begin
2. **Lesson Selection**: Choose from available programming lessons
3. **Grant Permissions**: Allow webcam access for emotion detection
4. **Learning**: 
   - The system monitors your emotions in real-time
   - Content adapts based on your emotional state
   - Use the chatbot for questions
   - Click "Get Hint" when stuck
5. **Quizzes**: Test your knowledge with interactive quizzes
6. **Track Progress**: View your level, score, and badges in the dashboard

## 🎨 Design Philosophy

### Premium Dark Theme
- Modern glassmorphism effects
- Vibrant gradient accents
- Smooth micro-animations
- Responsive across all devices

### Emotion-Based UI
- Each emotion has unique color coding
- Real-time visual feedback
- Pulsing indicators for active states
- Smooth transitions between states

## 🧪 Adaptive Tutoring Logic

### Emotion Analysis
```javascript
confused → Provide hints, break down concepts, slow pace (-30%)
bored → Increase difficulty, suggest challenges, speed up (+40%)
engaged → Continue current pace, positive reinforcement (+10%)
frustrated → Simplify content, reassurance, slow pace (-40%)
happy → Celebrate success, maintain momentum (+20%)
neutral → Maintain steady pace (0%)
```

### Response Strategies
- **Supportive**: For confused students
- **Challenging**: For bored students  
- **Encouraging**: For engaged students
- **Reassuring**: For frustrated students
- **Celebratory**: For happy students

## 📊 Technical Highlights

### Emotion Detection Pipeline
1. Video frame capture every 2 seconds
2. Face detection using Tiny Face Detector
3. Landmark detection (68-point facial landmarks)
4. Expression classification (7 base expressions)
5. Custom emotion mapping to 6 learning-relevant states
6. Pattern analysis across recent history
7. Dominant emotion calculation

### Backend Intelligence
- Session management per student
- Emotion history tracking (last 10 detections)
- Adaptive response generation
- Quiz validation and scoring
- Gamification calculations
- Intent-based chatbot routing

## 🎯 Project Goals Achieved

✅ Real-time emotion detection with high accuracy  
✅ Dynamic teaching strategy adaptation  
✅ Personalized learning experience  
✅ Interactive chatbot with emotion awareness  
✅ Comprehensive progress tracking  
✅ Gamification elements for motivation  
✅ Modern, premium UI/UX  
✅ Scalable architecture  

## 🔮 Future Enhancements

- [ ] Voice emotion analysis (multimodal approach)
- [ ] More advanced CNN models (custom training on FER-2013)
- [ ] Transformer-based models
- [ ] Extended lesson library
- [ ] Multi-user classroom mode
- [ ] Teacher dashboard
- [ ] Advanced analytics and insights
- [ ] Mobile app version
- [ ] Offline mode support

## 📝 Research & Datasets

### Models Used
- **Tiny Face Detector**: Lightweight CNN for face detection
- **Face Landmark 68**: 68-point facial landmark detection
- **Face Expression Net**: Trained on FER-2013 and CK+ datasets

### Emotion Categories (FER-2013)
- Happy, Sad, Angry, Fearful, Disgusted, Surprised, Neutral

### Custom Mapping for Learning
- Happy → Happy (positive learning state)
- Surprised → Engaged (active learning)
- Neutral → Neutral/Bored (based on pattern)
- Sad/Angry → Frustrated (needs support)
- Fearful → Confused (needs clarification)
- Disgusted → Bored (needs stimulation)

## 🤝 Contributing

This project demonstrates:
- Modern web development practices
- AI/ML integration in education
- Human-computer interaction design
- Affective computing principles
- Gamification in learning

## 📄 License

This project is part of Batch 11 academic work on "Emotion-Aware Virtual Tutor: Enhancing Personalized Learning"

## 🙏 Acknowledgments

- face-api.js by Vincent Mühler
- React and Vite teams
- FER-2013 and CK+ dataset contributors
- Open-source community

---

**Built with ❤️ for better education through AI**

For questions or issues, please check the console logs or ensure:
- Webcam permissions are granted
- Backend server is running
- Models are downloaded correctly
- Browser supports required APIs
