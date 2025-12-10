import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../components/Toast';
import { Lock, Mail, User, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

const AuthPage = () => {
    const [isLogin, setIsLogin] = useState(true);
    const [formData, setFormData] = useState({ name: '', email: '', password: '' });
    const [loading, setLoading] = useState(false);

    const { login, register } = useAuth();
    const { addToast } = useToast();
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);

        try {
            if (isLogin) {
                await login(formData.email, formData.password);
                addToast(`Welcome back!`, 'success');
            } else {
                if (formData.password.length < 6) throw new Error("Password must be at least 6 characters");
                await register(formData.name, formData.email, formData.password);
                addToast(`Welcome to the scene, ${formData.name}!`, 'success');
            }
            navigate('/');
        } catch (err) {
            addToast(err.message, 'error');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen pt-20 pb-10 flex items-center justify-center px-4">
            <div className="w-full max-w-md">
                <div className="bg-surface-card border border-white/10 rounded-3xl p-8 shadow-2xl relative overflow-hidden">
                    {/* Background Glow */}
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-40 h-40 bg-neon-purple/20 blur-[60px] pointer-events-none" />

                    <h1 className="text-3xl font-black text-center mb-2 relative z-10">
                        {isLogin ? 'Welcome Back' : 'Join the Scene'}
                    </h1>
                    <p className="text-center text-gray-400 mb-8 relative z-10">
                        {isLogin ? 'Enter your credentials to access your account.' : 'Create an account to start booking.'}
                    </p>

                    <form onSubmit={handleSubmit} className="space-y-4 relative z-10">
                        {!isLogin && (
                            <div className="relative">
                                <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                                <input
                                    type="text"
                                    placeholder="Full Name"
                                    required
                                    className="w-full bg-surface-lighter border border-white/10 rounded-xl py-3 pl-12 pr-4 focus:border-neon-purple focus:outline-none transition-colors"
                                    value={formData.name}
                                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                                />
                            </div>
                        )}

                        <div className="relative">
                            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                            <input
                                type="email"
                                placeholder="Email Address"
                                required
                                className="w-full bg-surface-lighter border border-white/10 rounded-xl py-3 pl-12 pr-4 focus:border-neon-purple focus:outline-none transition-colors"
                                value={formData.email}
                                onChange={e => setFormData({ ...formData, email: e.target.value })}
                            />
                        </div>

                        <div className="relative">
                            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
                            <input
                                type="password"
                                placeholder="Password"
                                required
                                className="w-full bg-surface-lighter border border-white/10 rounded-xl py-3 pl-12 pr-4 focus:border-neon-purple focus:outline-none transition-colors"
                                value={formData.password}
                                onChange={e => setFormData({ ...formData, password: e.target.value })}
                            />
                        </div>

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-white text-black font-bold py-3 rounded-xl hover:bg-neon-purple hover:text-white transition-all shadow-lg flex items-center justify-center gap-2 mt-4"
                        >
                            {loading ? 'Processing...' : (
                                <>
                                    {isLogin ? 'Sign In' : 'Create Account'} <ArrowRight className="w-4 h-4" />
                                </>
                            )}
                        </button>
                    </form>

                    <div className="mt-6 text-center">
                        <button
                            onClick={() => setIsLogin(!isLogin)}
                            className="text-sm text-gray-400 hover:text-white transition-colors"
                        >
                            {isLogin ? "Don't have an account? Sign up" : "Already have an account? Sign in"}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AuthPage;
