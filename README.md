# 🚀 AI-Charya: Intelligent Adaptive Learning Platform

## 🏆 Project Overview

**AI-Charya** is a revolutionary AI-powered adaptive learning platform that personalizes the educational experience by dynamically adjusting content difficulty, pacing, and activity types based on real-time student performance analytics. Our system transforms traditional e-learning through intelligent algorithms that adapt to each learner's unique journey.

## 🔬 Technical Innovation

### 🧠 Adaptive Learning Engine

Our core algorithm analyzes multiple factors to create personalized learning experiences:

```typescript
// Adaptive State Management
interface AdaptiveState {
  mastery: number;    // 0-1 skill proficiency
  streak: number;     // consecutive correct answers
  fatigue: number;    // 0-1 cognitive load indicator
}
```

**Key Features:**
- **Real-time Performance Analysis**: Tracks response time, accuracy, and hint usage
- **Fatigue Detection**: Prevents cognitive overload through break recommendations  
- **Difficulty Progression**: Seamlessly scales content complexity based on mastery
- **Learning Speed Optimization**: Adjusts pacing for optimal knowledge retention

### 🏗️ Architecture

```
Frontend (Next.js + TypeScript)
├── Adaptive Learning Engine
├── Real-time State Management
├── Interactive UI Components
└── Progress Visualization

Backend (Node.js)
├── Azure OpenAI Integration
├── Learning Analytics API
├── Content Management System
└── Performance Tracking
```

---

## 🎨 Key Features

### 📊 **Intelligent Analytics Dashboard**
- Real-time mastery progression tracking
- Detailed performance metrics and insights
- Learning pattern visualization with charts
- Personalized recommendations engine

### 🎮 **Gamification System**
- Achievement badges and milestone rewards
- Interactive leaderboards with peer comparison
- Streak tracking and celebration animations
- Progress challenges and skill assessments

### 🧩 **Multi-Modal Learning Activities**
- **MCQ Questions**: Adaptive difficulty selection
- **Visual Learning**: Image-based problem solving  
- **Interactive Examples**: Step-by-step guidance
- **Challenge Mode**: Advanced problem scenarios
- **Smart Breaks**: Fatigue-based rest periods

### 📱 **Responsive Design**
- Mobile-first responsive interface
- Dark/Light theme support
- Accessibility-compliant design
- Cross-platform compatibility

---

## 🛠️ Technology Stack

### Frontend
- **Next.js 12.3.4** - React framework for production
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling
- **Framer Motion** - Smooth animations
- **Recharts** - Data visualization
- **Canvas Confetti** - Celebration effects

### Backend
- **Node.js** - Server runtime environment
- **Express.js** - Web application framework
- **Azure OpenAI** - AI/ML capabilities
- **JSON Database** - Activity and user data storage

### Development Tools
- **ESLint** - Code quality assurance
- **PostCSS** - CSS processing
- **jsPDF** - Report generation

---

## 🚀 Getting Started

### Prerequisites
- Node.js 16.x or higher
- npm or yarn package manager
- Git for version control

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/GulamShaikh/AI-Charya.git
cd AI-Charya
```

2. **Install dependencies**
```bash
# Frontend dependencies
npm install

# Backend dependencies  
cd backend
npm install
cd ..

# Server dependencies
cd server
npm install
cd ..
```

3. **Environment Setup**
```bash
# Create .env files for backend configuration
# Add your Azure OpenAI API keys and endpoints
```

4. **Run the application**
```bash
# Start frontend (Next.js)
npm run dev

# Start backend server (in new terminal)
cd backend
npm start

# Start additional server (in new terminal)
cd server  
npm start
```

5. **Access the application**
- Frontend: `http://localhost:3000`
- Backend API: `http://localhost:5000`
- Server: `http://localhost:8000`

---


## 📞 Contact & Support

**Gulam Shaikh** - AI Engineer
- Email: gulamshaikh2455@gmail.com
- GitHub: [@GulamShaikh](https://github.com/GulamShaikh)
- LinkedIn: [Connect with me](https://linkedin.com/in/gulamshaikh)

- **Project Repository**: [https://github.com/GulamShaikh/AI-Charya](https://github.com/GulamShaikh/AI-Charya)
- **Issues & Bug Reports**: [GitHub Issues](https://github.com/GulamShaikh/AI-Charya/issues)

---

<div align="center">

### ⭐ If you find AI-Charya helpful, please consider giving it a star!

**Made with ❤️ by Gulam Shaikh**

*Revolutionizing Education, One Algorithm at a Time*

</div>