import React from 'react';
import Header from './Header';
import Footer from './Footer';
import Home from './Home';
import Login from './Login';
import Signup from './Signup';
import AnxietyQuiz from './AnxietyQuiz';
import MoodDetector from './MoodDetector';
import AIChat from './AIChat';
import ComingSoon from './ComingSoon';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

function App() {
  return (
    <Router>
      <Header />
      <Routes>
        <Route path="/"              element={<Home />} />
        <Route path="/login"         element={<Login />} />
        <Route path="/signup"        element={<Signup />} />
        <Route path="/anxiety-quiz"  element={<AnxietyQuiz />} />
        <Route path="/mood-detector" element={<MoodDetector />} />
        <Route path="/chat"          element={<AIChat />} />
        <Route path="*"              element={<ComingSoon title="Page not found" description="The page you're looking for doesn't exist." />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
