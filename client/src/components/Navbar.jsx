import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Ticket, Search, User, Menu, LogOut, X, Settings } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const location = useLocation();
    const { user, logout } = useAuth();

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        setMobileMenuOpen(false);
    }, [location.pathname]);

    const isActive = (path) => location.pathname === path;

    return (
        <>
            <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled || mobileMenuOpen ? 'bg-surface-dark/95 backdrop-blur-md border-b border-surface-lighter' : 'bg-transparent'}`}>
                <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
                    <Link to="/" className="flex items-center gap-2 group z-50">
                        <Ticket className="w-6 h-6 text-neon-purple group-hover:rotate-12 transition-transform" />
                        <span className="font-bold text-xl tracking-tighter text-white">SORT MY SCENE</span>
                    </Link>

                    <div className="hidden md:flex items-center gap-8 text-sm font-medium">
                        <Link to="/" className={`transition-colors ${isActive('/') ? 'text-neon-pink' : 'text-gray-400 hover:text-white'}`}>
                            Explore
                        </Link>
                        {user && (
                            <Link to="/my-tickets" className={`transition-colors ${isActive('/my-tickets') ? 'text-neon-pink' : 'text-gray-400 hover:text-white'}`}>
                                My Tickets
                            </Link>
                        )}
                    </div>

                    <div className="flex items-center gap-4">
                        {user ? (
                            <div className="hidden md:flex items-center gap-4">
                                <div className="flex items-center gap-2">
                                    <Link to="/profile" className="flex items-center gap-2 hover:bg-white/10 p-2 rounded-lg transition-colors">
                                        <div className="w-8 h-8 rounded-full bg-gradient-to-br from-neon-purple to-neon-pink flex items-center justify-center text-xs font-bold">
                                            {user.name.charAt(0)}
                                        </div>
                                        <span className="text-sm font-bold text-white">{user.name}</span>
                                    </Link>
                                </div>
                                <button onClick={logout} className="text-gray-400 hover:text-white" title="Logout">
                                    <LogOut className="w-5 h-5" />
                                </button>
                            </div>
                        ) : (
                            <Link to="/auth" className="hidden md:flex bg-white/10 text-white px-4 py-1.5 rounded-full font-bold text-sm hover:bg-neon-purple hover:text-white transition-all items-center gap-2 border border-white/5">
                                <User className="w-4 h-4" />
                                <span>Sign In</span>
                            </Link>
                        )}

                        <button
                            className="md:hidden text-gray-400 z-50"
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        >
                            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                        </button>
                    </div>
                </div>
            </nav>

            {/* MOBILE MENU */}
            <div className={`fixed inset-0 bg-surface-dark z-40 transition-transform duration-300 md:hidden flex flex-col items-center justify-center gap-8 ${mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'}`}>
                <Link to="/" className="text-2xl font-bold">Explore</Link>
                {user && <Link to="/my-tickets" className="text-2xl font-bold">My Tickets</Link>}
                {user && <Link to="/profile" className="text-2xl font-bold">Profile</Link>}

                {user ? (
                    <div className="flex flex-col items-center gap-4 mt-8">
                        <div className="text-neon-purple font-bold">{user.name}</div>
                        <button onClick={logout} className="flex items-center gap-2 text-red-400">
                            <LogOut className="w-5 h-5" /> Logout
                        </button>
                    </div>
                ) : (
                    <Link to="/auth" className="bg-neon-purple text-white px-8 py-3 rounded-full font-bold text-xl shadow-lg mt-8">
                        Sign In
                    </Link>
                )}
            </div>
        </>
    );
};

export default Navbar;
