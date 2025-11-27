'use client';

import { motion } from 'framer-motion';

export default function FloatingVector() {
    return (
        <div style={{ position: 'relative', width: '200px', height: '200px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            {/* Abstract Floating Shapes */}
            <motion.div
                animate={{ y: [0, -20, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                style={{ position: 'absolute', zIndex: 1 }}
            >
                {/* Main Cube/Box Representation */}
                <svg width="120" height="120" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <rect x="20" y="20" width="60" height="60" rx="10" fill="var(--jet-black)" />
                    <path d="M20 30 L80 30" stroke="rgba(255,255,255,0.2)" strokeWidth="2" />
                    <path d="M50 20 L50 80" stroke="rgba(255,255,255,0.2)" strokeWidth="2" />
                </svg>
            </motion.div>

            {/* Floating Particles/Elements */}
            <motion.div
                animate={{ y: [0, -15, 0], x: [0, 10, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                style={{ position: 'absolute', top: '10%', right: '10%', zIndex: 0 }}
            >
                <div style={{ width: '20px', height: '20px', borderRadius: '50%', background: 'var(--neon-orange)', opacity: 0.6 }} />
            </motion.div>

            <motion.div
                animate={{ y: [0, 15, 0], x: [0, -10, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                style={{ position: 'absolute', bottom: '10%', left: '10%', zIndex: 0 }}
            >
                <div style={{ width: '15px', height: '15px', transform: 'rotate(45deg)', background: 'var(--jet-black)', opacity: 0.4 }} />
            </motion.div>
        </div>
    );
}
