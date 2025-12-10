import React from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence } from 'framer-motion';

import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ParticleBackground from './components/ParticleBackground';
import HomePage from './pages/HomePage';
import EventPage from './pages/EventPage';
import MyTickets from './pages/MyTicketsPage';
import AuthPage from './pages/AuthPage';
import ProfilePage from './pages/ProfilePage';
import PageTransition from './components/PageTransition';

import { ToastProvider } from './components/Toast';
import { AuthProvider } from './context/AuthContext';

const AnimatedRoutes = () => {
    const location = useLocation();

    return (
        <AnimatePresence mode="wait">
            <Routes location={location} key={location.pathname}>
                <Route path="/" element={<PageTransition><HomePage /></PageTransition>} />
                <Route path="/event/:id" element={<PageTransition><EventPage /></PageTransition>} />
                <Route path="/my-tickets" element={<PageTransition><MyTickets /></PageTransition>} />
                <Route path="/profile" element={<PageTransition><ProfilePage /></PageTransition>} />
                <Route path="/auth" element={<PageTransition><AuthPage /></PageTransition>} />
            </Routes>
        </AnimatePresence>
    );
};

function App() {
    return (
        <AuthProvider>
            <ToastProvider>
                <Router>
                    <div className="min-h-screen bg-surface-dark font-sans text-white selection:bg-neon-purple selection:text-white flex flex-col relative overflow-hidden">
                        <ParticleBackground />
                        <Navbar />
                        <main className="pt-0 flex-1 relative z-10">
                            <AnimatedRoutes />
                        </main>
                        <Footer />
                    </div>
                </Router>
            </ToastProvider>
        </AuthProvider>
    );
}

export default App;
