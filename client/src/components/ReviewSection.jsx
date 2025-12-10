import React, { useState, useEffect } from 'react';
import { Star, User } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from './Toast';

const ReviewSection = ({ eventId }) => {
    const [reviews, setReviews] = useState([]);
    const [rating, setRating] = useState(5);
    const [comment, setComment] = useState('');
    const [submitting, setSubmitting] = useState(false);

    const { user } = useAuth();
    const { addToast } = useToast();

    useEffect(() => {
        fetch(`/api/reviews/${eventId}`)
            .then(res => res.json())
            .then(data => setReviews(data))
            .catch(err => console.error("Error fetching reviews", err));
    }, [eventId]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!user) {
            addToast("Please sign in to review", "error");
            return;
        }

        setSubmitting(true);
        try {
            const res = await fetch('/api/reviews', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ eventId, rating, comment, userName: user.name })
            });
            const newReview = await res.json();
            setReviews(prev => [newReview, ...prev]);
            setComment('');
            addToast("Review posted!", "success");
        } catch (e) {
            addToast("Failed to post review", "error");
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="mt-20 border-t border-white/5 pt-12">
            <h2 className="text-2xl font-bold mb-8">Fan Reviews</h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                {/* FORM */}
                <div className="bg-surface-card border border-white/10 p-6 rounded-2xl h-fit">
                    <h3 className="font-bold mb-4">Leave a Rating</h3>
                    <div className="flex gap-2 mb-4">
                        {[1, 2, 3, 4, 5].map(star => (
                            <button
                                key={star}
                                onClick={() => setRating(star)}
                                className={`transition-colors ${star <= rating ? 'text-neon-pink' : 'text-gray-600'}`}
                            >
                                <Star className="w-6 h-6 fill-current" />
                            </button>
                        ))}
                    </div>
                    <textarea
                        className="w-full bg-surface-dark border border-white/10 rounded-xl p-4 text-white placeholder-gray-500 mb-4 focus:border-neon-purple outline-none resize-none h-32"
                        placeholder="How was the vibe?"
                        value={comment}
                        onChange={e => setComment(e.target.value)}
                    />
                    <button
                        onClick={handleSubmit}
                        disabled={submitting || !comment}
                        className="w-full py-3 bg-white text-black font-bold rounded-xl hover:bg-neon-purple hover:text-white transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {submitting ? 'Posting...' : 'Post Review'}
                    </button>
                </div>

                {/* LIST */}
                <div className="space-y-4 max-h-[500px] overflow-y-auto pr-2 custom-scrollbar">
                    {reviews.length === 0 && <p className="text-gray-500 italic">No reviews yet. Be the first!</p>}
                    {reviews.map((review, i) => (
                        <div key={i} className="bg-surface-lighter/50 p-4 rounded-xl border border-white/5">
                            <div className="flex items-center justify-between mb-2">
                                <div className="flex items-center gap-2">
                                    <div className="w-8 h-8 rounded-full bg-neon-violet/20 flex items-center justify-center">
                                        <User className="w-4 h-4 text-neon-violet" />
                                    </div>
                                    <span className="font-bold text-sm">{review.userName || "Anonymous"}</span>
                                </div>
                                <div className="flex gap-0.5">
                                    {[...Array(5)].map((_, i) => (
                                        <Star key={i} className={`w-3 h-3 ${i < review.rating ? 'text-neon-pink fill-current' : 'text-gray-700'}`} />
                                    ))}
                                </div>
                            </div>
                            <p className="text-gray-300 text-sm leading-relaxed">{review.comment}</p>
                            <p className="text-xs text-gray-600 mt-2">{new Date(review.date).toLocaleDateString()}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default ReviewSection;
