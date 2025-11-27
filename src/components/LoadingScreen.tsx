'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function LoadingScreen() {
    const [isLoading, setIsLoading] = useState(true);
    const [textIndex, setTextIndex] = useState(0);

    const texts = [
        "Loading New Age Scalability",
        "Unlock New Age Scaling"
    ];

    useEffect(() => {
        // Switch text halfway through
        const textTimer = setTimeout(() => {
            setTextIndex(1);
        }, 2000);

        // Wait for 4.5 seconds before starting the exit animation
        const timer = setTimeout(() => {
            setIsLoading(false);
        }, 4500);

        return () => {
            clearTimeout(textTimer);
            clearTimeout(timer);
        };
    }, []);

    return (
        <AnimatePresence mode="wait">
            {isLoading && (
                <motion.div
                    className="loading-screen"
                    initial={{ y: 0 }}
                    exit={{ y: '-100%' }}
                    transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                    style={{
                        position: 'fixed',
                        top: 0,
                        left: 0,
                        width: '100vw',
                        height: '100vh',
                        backgroundColor: 'var(--background)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        zIndex: 9999,
                    }}
                >
                    <AnimatePresence mode="wait">
                        <motion.h1
                            key={textIndex}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            transition={{ duration: 0.5 }}
                            style={{
                                fontSize: 'clamp(2rem, 5vw, 4rem)',
                                fontWeight: 'bold',
                                color: 'var(--foreground)',
                                textAlign: 'center',
                                letterSpacing: '-0.02em',
                                position: 'absolute', // Keep them in the same spot
                                width: '100%',
                                padding: '0 1rem'
                            }}
                        >
                            {texts[textIndex]}
                        </motion.h1>
                    </AnimatePresence>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
