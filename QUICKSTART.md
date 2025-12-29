# 🚀 Quick Start Guide - Emotion-Aware Virtual Tutor

## ⚡ Get Running in 3 Steps

### Step 1: Start the Backend Server
```bash
cd /Users/vijaykumar/Desktop/ProjectK/server
npm start
```
✅ You should see: "🚀 Emotion-Aware Tutor Server running on http://localhost:3001"

### Step 2: Start the Frontend (New Terminal)
```bash
cd /Users/vijaykumar/Desktop/ProjectK
npm run dev
```
✅ You should see: "VITE ready... Local: http://localhost:5173/"

### Step 3: Open in Browser
Navigate to: **http://localhost:5173/**

---

## 🎮 How to Use

1. **Landing Page**: Click "Start Learning"
2. **Allow Webcam**: Grant camera permissions when prompted
3. **Choose Lesson**: Select from available programming lessons
4. **Start Learning**: 
   - Watch as the system detects your emotions in real-time
   - Content adapts based on how you're feeling
   - Use hints when confused
   - Chat with the AI tutor
   - Take quizzes to test knowledge

---

## 🔧 Troubleshooting

### Models Not Loading?
```bash
cd /Users/vijaykumar/Desktop/ProjectK
./setup-models.sh
```

### Backend Not Starting?
```bash
cd server
npm install
npm start
```

### Frontend Not Starting?
```bash
cd /Users/vijaykumar/Desktop/ProjectK
npm install
npm run dev
```

### Webcam Not Detected?
- Check browser permissions (Chrome > Settings > Privacy > Camera)
- Try using Chrome or Firefox (best compatibility)
- Ensure no other app is using the webcam

---

## 📊 What to Expect

### Emotion Detection
- Small box in top-right shows your current emotion
- Updates every 2 seconds
- Colors change based on emotion detected

### Adaptive Feedback
- System provides hints when you look confused
- Speeds up content when you're bored
- Slows down when you're frustrated

### Gamification
- Earn points for correct answers
- Unlock badges
- Level up your profile

### Chatbot
- Ask questions anytime
- Get personalized responses
- Use suggestion chips for quick help

---

## 🎯 Features to Try

1. **Show different emotions** to see how the system adapts
2. **Click "Get Hint"** when stuck on a concept
3. **Take quizzes** to earn points and badges
4. **Chat with the tutor** about any topic
5. **Complete multiple sessions** to level up

---

## 💻 Ports Used

- Frontend: `http://localhost:5173`
- Backend: `http://localhost:3001`

Make sure these ports are not in use by other applications.

---

## 🆘 Need Help?

Check the full README.md for detailed documentation or the PROJECT_SUMMARY.md for complete technical details.

**Happy Learning! 🎓**
