import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import io from 'socket.io-client';
import { MapPin, Clock, ShieldCheck, Heart } from 'lucide-react';
import { useToast } from '../components/Toast';
import { useAuth } from '../context/AuthContext';
import Skeleton from '../components/Skeleton';
import CheckoutDrawer from '../components/CheckoutDrawer';
import ReviewSection from '../components/ReviewSection';

const socket = io();

const EventPage = () => {
    const { id } = useParams();
    const { addToast } = useToast();
    const { user } = useAuth();

    const [event, setEvent] = useState(null);
    const [loading, setLoading] = useState(true);
    const [ticketsVideo, setTicketsVideo] = useState(1);
    const [isDrawerOpen, setIsDrawerOpen] = useState(false);
    const [isLiked, setIsLiked] = useState(false);

    useEffect(() => {
        setTimeout(() => {
            fetch(`/api/events/${id}`)
                .then(res => res.json())
                .then(data => {
                    setEvent(data);
                    setLoading(false);
                })
                .catch(err => console.error(err));
        }, 800);

        socket.on('ticketUpdate', (data) => {
            if (data.eventId === parseInt(id)) {
                setEvent(prev => prev ? { ...prev, ticketsSold: data.newCount } : prev);
            }
        });

        const favorites = JSON.parse(localStorage.getItem('sms_favorites') || '[]');
        setIsLiked(favorites.includes(parseInt(id)));

        return () => socket.off('ticketUpdate');
    }, [id]);

    const handleLike = () => {
        if (!user) {
            addToast("Sign in to save", "error");
            return;
        }
        const favorites = JSON.parse(localStorage.getItem('sms_favorites') || '[]');
        let newFavorites;
        if (isLiked) {
            newFavorites = favorites.filter(fid => fid !== parseInt(id));
            addToast("Removed from Wishlist", "success");
        } else {
            newFavorites = [...favorites, parseInt(id)];
            addToast("Added to Wishlist", "success");
        }
        localStorage.setItem('sms_favorites', JSON.stringify(newFavorites));
        setIsLiked(!isLiked);
    };

    const handleBookingConfirm = async () => {
        try {
            const res = await fetch('/api/bookings', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ eventId: id, quantity: ticketsVideo })
            });
            const data = await res.json();

            if (data.success) {
                addToast(`Successfully booked ${ticketsVideo} ticket(s)!`, 'success');

                const currentBookings = JSON.parse(localStorage.getItem('myTickets') || '[]');
                const existingBookingIndex = currentBookings.findIndex(b => b.eventId === parseInt(id));

                if (existingBookingIndex > -1) {
                    currentBookings[existingBookingIndex].quantity += ticketsVideo;
                } else {
                    currentBookings.push({
                        eventId: parseInt(id),
                        title: event.title,
                        date: event.date,
                        image: event.image,
                        venue: event.venue,
                        quantity: ticketsVideo,
                        bookedAt: new Date().toISOString()
                    });
                }
                localStorage.setItem('myTickets', JSON.stringify(currentBookings));
                setIsDrawerOpen(false);
            } else {
                addToast(data.message, 'error');
            }
        } catch (e) {
            addToast("Network or Server Error", 'error');
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen pb-20 bg-surface-dark">
                <Skeleton variant="rectangular" className="h-[60vh] bg-surface-lighter" />
                <div className="max-w-6xl mx-auto px-6 -mt-40 relative z-20">
                    <div className="flex flex-col lg:flex-row gap-12">
                        <div className="flex-1 space-y-6">
                            <Skeleton variant="rectangular" className="h-8 w-40 rounded-full" />
                            <Skeleton variant="text" className="h-20 w-3/4" />
                            <Skeleton variant="card" className="h-40" />
                        </div>
                    </div>
                </div>
            </div>
        );
    }

    if (!event) return <div>Event Not Found</div>;

    const progress = Math.min((event.ticketsSold / event.capacity) * 100, 100);

    return (
        <div className="min-h-screen pb-20 bg-surface-dark">
            <CheckoutDrawer
                isOpen={isDrawerOpen}
                onClose={() => setIsDrawerOpen(false)}
                event={event}
                quantity={ticketsVideo}
                total={event.price * ticketsVideo}
                onConfirm={handleBookingConfirm}
            />

            <div className="h-[60vh] relative">
                <div className="absolute inset-0 bg-gradient-to-t from-surface-dark via-surface-dark/50 to-transparent z-10" />
                <img src={event.image} alt={event.title} className="w-full h-full object-cover" />

                <button
                    onClick={handleLike}
                    className="absolute top-24 right-6 z-30 p-4 rounded-full bg-black/40 backdrop-blur-md border border-white/10 hover:bg-neon-purple hover:border-neon-purple transition-all"
                >
                    <Heart className={`w-8 h-8 ${isLiked ? 'fill-neon-pink text-neon-pink' : 'text-white'}`} />
                </button>
            </div>

            <div className="max-w-6xl mx-auto px-6 -mt-40 relative z-20">
                <div className="flex flex-col lg:flex-row gap-12">

                    <div className="flex-1">
                        <span className="inline-block bg-neon-purple/20 text-neon-purple border border-neon-purple/50 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-widest mb-6 backdrop-blur-md">
                            {event.date} • {event.time}
                        </span>

                        <h1 className="text-5xl md:text-7xl font-black mb-8 leading-none text-white drop-shadow-2xl">
                            {event.title}
                        </h1>

                        <div className="bg-surface-card/50 backdrop-blur-xl border border-white/5 rounded-3xl p-8 mb-10">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 rounded-2xl bg-surface-lighter flex items-center justify-center text-neon-pink">
                                        <MapPin className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-lg mb-1">Venue Location</h3>
                                        <p className="text-gray-400">{event.venue}</p>
                                    </div>
                                </div>
                                <div className="flex items-start gap-4">
                                    <div className="w-12 h-12 rounded-2xl bg-surface-lighter flex items-center justify-center text-neon-pink">
                                        <Clock className="w-6 h-6" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-lg mb-1">Timing</h3>
                                        <p className="text-gray-400">{event.time}</p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className="prose prose-invert prose-lg max-w-none">
                            <h3 className="text-2xl font-bold mb-4 text-neon-violet">Experience The Hype</h3>
                            <p className="text-gray-300 leading-relaxed opacity-90">
                                {event.description}
                            </p>
                        </div>

                        <ReviewSection eventId={id} />

                    </div>

                    <div className="w-full lg:w-96 shrink-0 relative">
                        <div className="sticky top-24 bg-surface-card border border-white/10 rounded-3xl p-8 shadow-[0_0_50px_-20px_rgba(176,43,241,0.3)]">
                            <div className="absolute -top-4 -right-4 bg-neon-pink text-white text-xs font-bold px-3 py-1 rounded-full rotate-12 shadow-lg">
                                SELLING FAST
                            </div>

                            <div className="flex justify-between items-end mb-8">
                                <span className="text-gray-400 font-medium">Ticket Price</span>
                                <div className="text-4xl font-black text-white">₹{event.price}</div>
                            </div>

                            {/* ... Reusing previous Capacity + Counter Logic ... */}
                            <div className="space-y-6 mb-8">
                                <div className="bg-surface-lighter rounded-xl p-4 border border-white/5">
                                    <div className="flex justify-between text-xs font-bold text-gray-400 mb-2 uppercase">
                                        <span>Capacity Compliance</span>
                                        <span className="text-neon-cyan">{progress.toFixed(0)}% Full</span>
                                    </div>
                                    <div className="h-2 bg-black rounded-full overflow-hidden">
                                        <div
                                            className="h-full bg-gradient-to-r from-neon-purple to-neon-pink transition-all duration-1000"
                                            style={{ width: `${progress}%` }}
                                        />
                                    </div>
                                </div>

                                <div className="flex items-center justify-between bg-black/40 rounded-xl p-2 border border-white/5">
                                    <button
                                        onClick={() => setTicketsVideo(Math.max(1, ticketsVideo - 1))}
                                        className="w-10 h-10 flex items-center justify-center bg-surface-lighter rounded-lg text-white hover:bg-white/20 transition-colors"
                                    >-</button>
                                    <span className="font-bold text-lg w-12 text-center">{ticketsVideo}</span>
                                    <button
                                        onClick={() => setTicketsVideo(Math.min(5, ticketsVideo + 1))}
                                        className="w-10 h-10 flex items-center justify-center bg-surface-lighter rounded-lg text-white hover:bg-white/20 transition-colors"
                                    >+</button>
                                </div>
                            </div>

                            <button
                                onClick={() => {
                                    if (!user) {
                                        addToast("Please sign in to book", "error");
                                        return;
                                    }
                                    setIsDrawerOpen(true);
                                }}
                                className="w-full py-4 rounded-xl font-black text-lg uppercase tracking-wider transition-all duration-300 shadow-lg bg-white text-black hover:bg-neon-purple hover:text-white hover:shadow-neon-purple/50"
                            >
                                Secure Tickets
                            </button>

                            <div className="mt-6 flex items-center justify-center gap-2 text-xs text-gray-500 font-medium">
                                <ShieldCheck className="w-3 h-3 text-neon-cyan" />
                                Guaranteed by Sort My Scene
                            </div>
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default EventPage;
