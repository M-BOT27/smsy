import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CreditCard, ShieldCheck, Lock } from 'lucide-react';
import { useToast } from './Toast';

const CheckoutDrawer = ({ isOpen, onClose, event, quantity, total, onConfirm }) => {
    const [step, setStep] = useState('review');
    const [cardNumber, setCardNumber] = useState('');
    const [expiry, setExpiry] = useState('');
    const [cvc, setCvc] = useState('');
    const { addToast } = useToast();

    const handlePayment = () => {
        if (cardNumber.length < 16 || !expiry || !cvc) {
            addToast("Please check payment details", "error");
            return;
        }
        setStep('processing');
        setTimeout(() => {
            setStep('success');
            setTimeout(() => {
                onConfirm();
            }, 1500);
        }, 2000);
    };

    useEffect(() => {
        if (!isOpen) {
            setTimeout(() => setStep('review'), 300);
        }
    }, [isOpen]);

    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        onClick={onClose}
                        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60]"
                    />

                    <motion.div
                        initial={{ x: '100%' }}
                        animate={{ x: 0 }}
                        exit={{ x: '100%' }}
                        transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                        className="fixed inset-y-0 right-0 w-full md:w-[480px] bg-surface-card border-l border-white/10 z-[70] shadow-2xl flex flex-col"
                    >
                        <div className="p-6 border-b border-white/5 flex items-center justify-between">
                            <h2 className="text-xl font-bold">Checkout</h2>
                            <button onClick={onClose} className="p-2 hover:bg-white/10 rounded-full transition-colors">
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        <div className="flex-1 overflow-y-auto p-6">
                            {step === 'review' || step === 'payment' ? (
                                <div className="space-y-8">
                                    <div className="bg-surface-lighter p-4 rounded-xl border border-white/5 flex gap-4">
                                        <img src={event.image} alt="Event" className="w-20 h-20 object-cover rounded-lg" />
                                        <div>
                                            <h3 className="font-bold line-clamp-1">{event.title}</h3>
                                            <p className="text-sm text-gray-400">{event.date} • {event.time}</p>
                                            <div className="mt-2 text-neon-purple font-mono text-sm">
                                                {quantity} x ₹{event.price}
                                            </div>
                                        </div>
                                    </div>

                                    <div className="space-y-2 text-sm">
                                        <div className="flex justify-between text-gray-400">
                                            <span>Subtotal</span>
                                            <span>₹{total}</span>
                                        </div>
                                        <div className="flex justify-between text-gray-400">
                                            <span>Service Fee</span>
                                            <span>₹50</span>
                                        </div>
                                        <div className="pt-4 border-t border-white/10 flex justify-between text-lg font-bold">
                                            <span>Total</span>
                                            <span>₹{total + 50}</span>
                                        </div>
                                    </div>

                                    <div className="space-y-4">
                                        <h3 className="font-bold flex items-center gap-2">
                                            <CreditCard className="w-4 h-4 text-neon-pink" /> Payment Details
                                        </h3>
                                        <div className="space-y-3">
                                            <input
                                                type="text"
                                                placeholder="Card Number (Any 16 digits)"
                                                maxLength={19}
                                                className="w-full bg-surface-dark border border-white/10 p-3 rounded-xl focus:border-neon-purple outline-none font-mono"
                                                value={cardNumber}
                                                onChange={(e) => setCardNumber(e.target.value.replace(/\D/g, '').substring(0, 16))}
                                            />
                                            <div className="flex gap-3">
                                                <input
                                                    type="text"
                                                    placeholder="MM/YY"
                                                    className="w-1/2 bg-surface-dark border border-white/10 p-3 rounded-xl focus:border-neon-purple outline-none text-center"
                                                    value={expiry}
                                                    onChange={(e) => setExpiry(e.target.value)}
                                                />
                                                <input
                                                    type="text"
                                                    placeholder="CVC"
                                                    maxLength={3}
                                                    className="w-1/2 bg-surface-dark border border-white/10 p-3 rounded-xl focus:border-neon-purple outline-none text-center"
                                                    value={cvc}
                                                    onChange={(e) => setCvc(e.target.value)}
                                                />
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-2 text-xs text-gray-500 justify-center">
                                            <Lock className="w-3 h-3" /> Secure SSL Encryption
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <div className="h-full flex flex-col items-center justify-center text-center space-y-6">
                                    {step === 'processing' ? (
                                        <>
                                            <div className="w-16 h-16 border-4 border-neon-purple border-t-transparent rounded-full animate-spin" />
                                            <h3 className="text-xl font-bold animate-pulse">Processing Payment...</h3>
                                            <p className="text-gray-400">Do not close this window.</p>
                                        </>
                                    ) : (
                                        <>
                                            <div className="w-20 h-20 bg-green-500 rounded-full flex items-center justify-center text-black mb-4 animate-bounce">
                                                <ShieldCheck className="w-10 h-10" />
                                            </div>
                                            <h3 className="text-2xl font-bold text-white">Payment Successful!</h3>
                                            <p className="text-gray-400">Your tickets are secured.</p>
                                        </>
                                    )}
                                </div>
                            )}
                        </div>

                        {(step === 'review' || step === 'payment') && (
                            <div className="p-6 border-t border-white/5 bg-surface-lighter/50">
                                <button
                                    onClick={handlePayment}
                                    className="w-full py-4 bg-white text-black font-bold text-lg rounded-xl hover:bg-neon-purple hover:text-white hover:shadow-lg hover:shadow-neon-purple/20 transition-all flex items-center justify-center gap-2"
                                >
                                    Pay ₹{total + 50}
                                </button>
                            </div>
                        )}
                    </motion.div>
                </>
            )}
        </AnimatePresence>
    );
};

export default CheckoutDrawer;
