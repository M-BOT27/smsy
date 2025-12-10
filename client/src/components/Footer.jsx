import React from 'react';

const Footer = () => {
    return (
        <footer className="py-8 text-center relative z-50 mt-auto border-t border-white/5 bg-surface-dark/80 backdrop-blur-sm">
            <div className="flex flex-col items-center gap-2">
                <p className="text-gray-500 text-sm">
                    &copy; {new Date().getFullYear()} Sort My Scene. All rights reserved.
                </p>
                <div className="flex items-center gap-2">
                    <span className="text-gray-600 text-xs uppercase tracking-widest font-bold">Made by</span>
                    <span className="text-neon-purple font-black tracking-wider text-sm drop-shadow-[0_0_10px_rgba(176,43,241,0.5)]">
                        MANOVIRAJ GILL
                    </span>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
