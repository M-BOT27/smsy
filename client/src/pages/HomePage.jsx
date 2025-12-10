import React, { useEffect, useState } from 'react';
import { Search, Filter, Sparkles, Heart } from 'lucide-react';
import EventCard from '../components/EventCard';

const HomePage = () => {
    const [events, setEvents] = useState([]);
    const [filteredEvents, setFilteredEvents] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [filter, setFilter] = useState('All');
    const [showFavoritesOnly, setShowFavoritesOnly] = useState(false);

    useEffect(() => {
        fetch('/api/events')
            .then(res => res.json())
            .then(data => {
                setEvents(data);
                setFilteredEvents(data);
            })
            .catch(err => console.error(err));
    }, []);

    useEffect(() => {
        let result = events;

        // 1. Text Search
        if (searchTerm) {
            const lower = searchTerm.toLowerCase();
            result = result.filter(e =>
                e.title.toLowerCase().includes(lower) ||
                e.venue.toLowerCase().includes(lower)
            );
        }

        // 2. Category Filter
        if (filter !== 'All') {
            // Mock logic: In a real app, events would have a category field.
            // Here we'll just filter by title keywords for demo.
            if (filter === 'Music') result = result.filter(e => e.title.includes('Rave') || e.title.includes('Jazz'));
            if (filter === 'Comedy') result = result.filter(e => e.title.includes('Comedy'));
        }

        // 3. Favorites Filter
        if (showFavoritesOnly) {
            const favs = JSON.parse(localStorage.getItem('sms_favorites') || '[]');
            result = result.filter(e => favs.includes(e.id));
        }

        setFilteredEvents(result);
    }, [searchTerm, filter, showFavoritesOnly, events]);

    return (
        <div className="pb-20">
            {/* HERO SECTION */}
            <section className="relative h-[80vh] flex items-center justify-center overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <div className="absolute inset-0 bg-gradient-to-b from-surface-dark/20 via-surface-dark/60 to-surface-dark z-10" />
                    <img
                        src="https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=1000"
                        alt="Hero"
                        className="w-full h-full object-cover opacity-60"
                    />
                </div>

                <div className="relative z-20 text-center max-w-4xl px-6">
                    <span className="inline-block py-1 px-3 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-sm font-bold tracking-widest uppercase mb-6 text-neon-cyan animate-pulse-slow">
                        Live The Moment
                    </span>
                    <h1 className="text-6xl md:text-8xl font-black mb-8 leading-tight tracking-tighter mix-blend-overlay">
                        SORT MY <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-neon-purple to-neon-pink">SCENE</span>
                    </h1>
                    <p className="text-xl md:text-2xl text-gray-300 max-w-2xl mx-auto mb-12 font-light">
                        Curated experiences for the bold. Secure your spot at the most exclusive events in India.
                    </p>

                    {/* SEARCH BAR */}
                    <div className="flex flex-col md:flex-row gap-4 max-w-2xl mx-auto">
                        <div className="flex-1 relative group">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-neon-purple transition-colors" />
                            <input
                                type="text"
                                placeholder="Search events, artists, venues..."
                                className="w-full h-14 pl-12 pr-4 rounded-2xl bg-white/10 backdrop-blur-xl border border-white/10 focus:outline-none focus:border-neon-purple focus:bg-white/20 transition-all font-medium placeholder:text-gray-400"
                                value={searchTerm}
                                onChange={e => setSearchTerm(e.target.value)}
                            />
                        </div>
                        <button className="h-14 px-8 rounded-2xl bg-neon-purple text-white font-bold text-lg hover:bg-neon-pink hover:scale-105 transition-all shadow-[0_0_20px_rgba(176,43,241,0.5)]">
                            Find Events
                        </button>
                    </div>
                </div>
            </section>

            {/* EVENTS FEED */}
            <section className="max-w-7xl mx-auto px-6 -mt-20 relative z-30">
                <div className="flex items-center justify-between mb-8 overflow-x-auto pb-4 hide-scrollbar">
                    <div className="flex gap-2">
                        {['All', 'Music', 'Comedy', 'Workshops', 'Sports'].map(cat => (
                            <button
                                key={cat}
                                onClick={() => setFilter(cat)}
                                className={`px-6 py-2 rounded-full font-bold text-sm transition-all whitespace-nowrap border ${filter === cat
                                        ? 'bg-neon-cyan text-black border-neon-cyan'
                                        : 'bg-surface-card/50 border-white/10 hover:border-white/30 hover:bg-white/5'
                                    }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>

                    <button
                        onClick={() => setShowFavoritesOnly(!showFavoritesOnly)}
                        className={`ml-4 p-2 rounded-full border transition-all ${showFavoritesOnly ? 'bg-neon-pink border-neon-pink text-white' : 'border-white/10 hover:border-white'
                            }`}
                        title="Show Favorites"
                    >
                        <Heart className={`w-5 h-5 ${showFavoritesOnly ? 'fill-current' : ''}`} />
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {filteredEvents.map(event => (
                        <EventCard key={event.id} event={event} />
                    ))}
                </div>

                {filteredEvents.length === 0 && (
                    <div className="text-center py-20 text-gray-400">
                        <Filter className="w-12 h-12 mx-auto mb-4 opacity-50" />
                        <p className="text-xl">No events found matching your vibe.</p>
                        <button
                            onClick={() => { setSearchTerm(''); setFilter('All'); setShowFavoritesOnly(false) }}
                            className="mt-4 text-neon-cyan hover:underline"
                        >
                            Clear Filters
                        </button>
                    </div>
                )}
            </section>
        </div>
    );
};

export default HomePage;
