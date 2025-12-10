import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { MapPin, ArrowRight, Heart } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from './Toast';

const EventCard = ({ event }) => {
    const { user } = useAuth();
    const { addToast } = useToast();
    const [isLiked, setIsLiked] = useState(false);

    useEffect(() => {
        const favorites = JSON.parse(localStorage.getItem('sms_favorites') || '[]');
        setIsLiked(favorites.includes(event.id));
    }, [event.id]);

    const toggleLike = (e) => {
        e.preventDefault();
        if (!user) {
            addToast("Sign in to save events!", "error");
            return;
        }

        const favorites = JSON.parse(localStorage.getItem('sms_favorites') || '[]');
        let newFavorites;

        if (isLiked) {
            newFavorites = favorites.filter(id => id !== event.id);
            addToast("Removed from Wishlist", "success");
        } else {
            newFavorites = [...favorites, event.id];
            addToast("Added to Wishlist", "success");
        }

        localStorage.setItem('sms_favorites', JSON.stringify(newFavorites));
        setIsLiked(!isLiked);
    };

    return (
        <Link to={`/event/${event.id}`} className="group bg-surface-card border border-white/5 rounded-3xl overflow-hidden hover:border-neon-purple/50 transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_10px_40px_-10px_rgba(176,43,241,0.2)] flex flex-col h-full relative">

            <button
                onClick={toggleLike}
                className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/40 backdrop-blur-md border border-white/10 hover:bg-neon-purple hover:border-neon-purple transition-all group-hover:scale-110"
            >
                <Heart className={`w-5 h-5 transition-colors ${isLiked ? 'fill-neon-pink text-neon-pink' : 'text-white'}`} />
            </button>

            <div className="h-56 overflow-hidden relative shrink-0">
                <img src={event.image} alt={event.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-surface-card via-transparent to-transparent opacity-60" />
                <div className="absolute bottom-4 left-4 bg-neon-purple/90 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-white">
                    ₹{event.price}
                </div>
            </div>

            <div className="p-6 flex flex-col flex-1">
                <div className="text-neon-pink text-xs font-bold mb-3 uppercase tracking-widest flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-neon-pink animate-pulse"></span>
                    {event.date}
                </div>
                <h3 className="text-xl font-black mb-3 group-hover:text-neon-glow transition-colors leading-tight line-clamp-2">
                    {event.title}
                </h3>
                <div className="flex items-center gap-2 text-gray-400 text-sm mb-6 mt-auto">
                    <MapPin className="w-4 h-4 text-neon-violet shrink-0" />
                    <span className="truncate">{event.venue}</span>
                </div>

                <div className="flex items-center justify-between pt-4 border-t border-white/5 mt-auto">
                    <span className="text-sm text-gray-500 font-mono">{event.ticketsSold} / {event.capacity} SOLD</span>
                    <span className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white group-hover:bg-neon-purple group-hover:scale-110 transition-all">
                        <ArrowRight className="w-5 h-5" />
                    </span>
                </div>
            </div>
        </Link>
    );
};

export default EventCard;
