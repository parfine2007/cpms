import React from 'react';

const Footer = () => {
    const year = new Date().getFullYear();

    return (
        <footer className="fixed bottom-0 left-0 right-0 z-40 border-t border-slate-800 bg-slate-900/95 text-slate-300 backdrop-blur-sm">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-12 flex items-center justify-center">
                <p className="text-xs text-center">
                    CRPMS | Car Repair Payment Management System | (c) {year}
                </p>
            </div>
        </footer>
    );
};

export default Footer;
