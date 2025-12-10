import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../components/Toast';
import { User, Mail, Camera, Save } from 'lucide-react';
import { motion } from 'framer-motion';

const ProfilePage = () => {
    const { user, login } = useAuth(); // We can reuse logic to update state
    const { addToast } = useToast();

    // In a real app we'd have a specific updateProfile function
    const [name, setName] = useState(user?.name || '');
    const [email, setEmail] = useState(user?.email || '');
    const [isEditing, setIsEditing] = useState(false);

    const handleSave = () => {
        // Mock Update
        const updatedUser = { ...user, name, email };
        localStorage.setItem('sms_user', JSON.stringify(updatedUser));

        // Force reload to update context (in a real app, context would expose a setUser method)
        // For this demo, we'll just simulate success
        addToast("Profile updated successfully!", "success");
        setIsEditing(false);
        window.location.reload();
    };

    if (!user) return <div className="pt-32 text-center">Please sign in.</div>;

    return (
        <div className="min-h-screen pt-24 px-6 max-w-4xl mx-auto">
            <h1 className="text-4xl font-black mb-12">Settings</h1>

            <div className="bg-surface-card border border-white/10 rounded-3xl p-8 md:p-12 relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4">
                    <button
                        onClick={() => {
                            if (isEditing) handleSave();
                            else setIsEditing(true);
                        }}
                        className={`flex items-center gap-2 px-6 py-2 rounded-full font-bold transition-all ${isEditing ? 'bg-neon-purple text-white' : 'bg-white/10 hover:bg-white text-white hover:text-black'
                            }`}
                    >
                        {isEditing ? <><Save className="w-4 h-4" /> Save</> : "Edit Profile"}
                    </button>
                </div>

                <div className="flex flex-col md:flex-row gap-12 items-center md:items-start">
                    {/* AVATAR */}
                    <div className="relative group">
                        <div className="w-32 h-32 rounded-full bg-gradient-to-tr from-neon-purple to-neon-pink p-1">
                            <div className="w-full h-full bg-surface-card rounded-full flex items-center justify-center overflow-hidden">
                                <span className="text-4xl font-black">{name.charAt(0)}</span>
                            </div>
                        </div>
                        <button className="absolute bottom-0 right-0 bg-white text-black p-2 rounded-full shadow-lg hover:bg-neon-cyan transition-colors">
                            <Camera className="w-4 h-4" />
                        </button>
                    </div>

                    {/* FIELDS */}
                    <div className="flex-1 space-y-6 w-full">
                        <div className="space-y-2">
                            <label className="text-sm text-gray-400 font-bold uppercase tracking-wider flex items-center gap-2">
                                <User className="w-4 h-4 text-neon-purple" /> Full Name
                            </label>
                            {isEditing ? (
                                <input
                                    className="w-full bg-surface-dark border border-white/10 rounded-xl p-4 text-lg focus:border-neon-purple outline-none"
                                    value={name}
                                    onChange={e => setName(e.target.value)}
                                />
                            ) : (
                                <p className="text-2xl font-bold border-b border-white/5 pb-2">{name}</p>
                            )}
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm text-gray-400 font-bold uppercase tracking-wider flex items-center gap-2">
                                <Mail className="w-4 h-4 text-neon-pink" /> Email Address
                            </label>
                            {isEditing ? (
                                <input
                                    className="w-full bg-surface-dark border border-white/10 rounded-xl p-4 text-lg focus:border-neon-purple outline-none"
                                    value={email}
                                    onChange={e => setEmail(e.target.value)}
                                />
                            ) : (
                                <p className="text-xl text-gray-300 font-mono border-b border-white/5 pb-2">{email}</p>
                            )}
                        </div>
                    </div>
                </div>

                {/* STATS */}
                <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mt-12 pt-12 border-t border-white/5">
                    <div className="text-center md:text-left">
                        <p className="text-3xl font-black text-white">Member</p>
                        <p className="text-xs text-gray-500 uppercase font-bold tracking-widest mt-1">Status</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ProfilePage;
