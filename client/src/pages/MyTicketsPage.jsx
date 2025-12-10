import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { Calendar, MapPin, Clock, Ticket } from 'lucide-react';
import { Link } from 'react-router-dom';

const MyTickets = () => {
    const [tickets, setTickets] = useState([]);
    const { user } = useAuth();
    const [selectedTicket, setSelectedTicket] = useState(null);

    useEffect(() => {
        const storedTickets = JSON.parse(localStorage.getItem('myTickets') || '[]');
        setTickets(storedTickets.reverse()); // Newest first
    }, []);

    if (!user) {
        return (
            <div className="min-h-screen pt-32 text-center">
                <h2 className="text-2xl font-bold mb-4">Please Sign In</h2>
                <Link to="/auth" className="text-neon-purple hover:underline">Go to Login</Link>
            </div>
        );
    }

    return (
        <div className="min-h-screen pt-24 pb-20 px-6 max-w-7xl mx-auto">
            <h1 className="text-4xl font-black mb-2">My Tickets</h1>
            <p className="text-gray-400 mb-12">Manage your upcoming experiences.</p>

            {tickets.length === 0 ? (
                <div className="text-center py-20 bg-surface-card/50 rounded-3xl border border-white/5">
                    <Ticket className="w-16 h-16 text-gray-600 mx-auto mb-4" />
                    <h3 className="text-xl font-bold mb-2">No tickets yet</h3>
                    <p className="text-gray-400 mb-6">Time to discover your next adventure!</p>
                    <Link to="/" className="bg-neon-purple text-white px-8 py-3 rounded-full font-bold">Explore Events</Link>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {tickets.map((ticket, i) => (
                        <div key={i} className="group relative bg-surface-card border border-white/10 rounded-3xl overflow-hidden hover:border-neon-cyan/50 transition-all duration-300">

                            {/* TICKET HEADER */}
                            <div className="h-40 relative">
                                <img src={ticket.image} className="w-full h-full object-cover" alt="Event" />
                                <div className="absolute inset-0 bg-black/60 backdrop-blur-[2px]" />
                                <div className="absolute bottom-4 left-4 right-4">
                                    <h3 className="text-xl font-bold leading-tight mb-1 truncate">{ticket.title}</h3>
                                    <div className="flex items-center gap-2 text-xs text-gray-300">
                                        <Calendar className="w-3 h-3 text-neon-pink" /> {ticket.date}
                                    </div>
                                </div>
                            </div>

                            {/* TICKET BODY */}
                            <div className="p-6">
                                <div className="space-y-3 mb-6">
                                    <div className="flex items-center gap-3 text-sm text-gray-400">
                                        <Clock className="w-4 h-4 shrink-0" />
                                        <span>7:00 PM (Doors Open)</span>
                                    </div>
                                    <div className="flex items-center gap-3 text-sm text-gray-400">
                                        <MapPin className="w-4 h-4 shrink-0" />
                                        <span className="truncate">{ticket.venue}</span>
                                    </div>
                                </div>

                                {/* QR SECTION - API Based */}
                                <div className="bg-white p-4 rounded-xl flex flex-col items-center justify-center gap-2">
                                    <div className="h-32 w-32 bg-white p-2 rounded-lg">
                                        <img
                                            src={`https://api.qrserver.com/v1/create-qr-code/?size=150x150&data=${encodeURIComponent(`SMS-TICKET-${user.email}-${ticket.eventId}-${ticket.bookedAt}`)}`}
                                            alt="Ticket QR Code"
                                            className="w-full h-full object-contain"
                                        />
                                    </div>
                                    <p className="text-black text-[10px] font-mono font-bold tracking-widest text-center truncate w-full">
                                        #{ticket.eventId}-{user.name.substring(0, 3).toUpperCase()}-{ticket.quantity}
                                    </p>
                                </div>

                                <div className="mt-6 flex justify-between items-center text-sm font-bold">
                                    <span className="text-neon-cyan">{ticket.quantity} Ticket(s)</span>
                                    <span className="text-gray-500">Admit One</span>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default MyTickets;
