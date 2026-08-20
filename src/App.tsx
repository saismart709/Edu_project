import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import Assessment from './pages/Assessment';
import CareerPaths from './pages/CareerPaths';
import Roadmap from './pages/Roadmap';
import Courses from './pages/Courses';
import Scholarships from './pages/Scholarships';
import SkillBooster from './pages/SkillBooster';
import Mentors from './pages/Mentors';
import Profile from './pages/Profile';
import CourseModule from './pages/CourseModule';
import Login from './pages/Login';
import { UserProvider } from './context/UserContext';
import { CareerProvider } from './context/CareerContext';
import './i18n/i18n';

const AppContent = () => {
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const location = useLocation();
  const isLoginPage = location.pathname === '/login';

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      {!isOnline && (
        <div className="bg-orange-500 text-white text-center py-2 text-sm">
          You're offline. Some features may be limited.
        </div>
      )}
      {!isLoginPage && <Navbar />}
      <main className={!isLoginPage ? "pb-20 md:pb-8" : ""}>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/login" element={<Login />} />
          <Route path="/assessment" element={<Assessment />} />
          <Route path="/career-paths" element={<CareerPaths />} />
          <Route path="/roadmap/:careerId" element={<Roadmap />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/scholarships" element={<Scholarships />} />
          <Route path="/skill-booster" element={<SkillBooster />} />
          <Route path="/mentors" element={<Mentors />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/course-module" element={<CourseModule />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  );
};

function App() {
  return (
    <UserProvider>
      <CareerProvider>
        <Router>
          <AppContent />
        </Router>
      </CareerProvider>
    </UserProvider>
  );
}

export default App;