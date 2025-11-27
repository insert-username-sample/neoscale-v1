'use client';

import { motion } from 'framer-motion';

export default function TrustedBrand() {
    return (
        <div style={{ position: 'relative', width: '150px', height: '150px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            {/* Rotating Text Circle */}
            <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
                style={{ position: 'absolute', width: '100%', height: '100%' }}
            >
                <svg viewBox="0 0 100 100" width="100%" height="100%">
                    <defs>
                        <path id="circle" d="M 50, 50 m -37, 0 a 37,37 0 1,1 74,0 a 37,37 0 1,1 -74,0" />
                    </defs>
                    <text fontSize="11.5" fontWeight="bold" fill="var(--jet-black)" letterSpacing="1.2">
                        <textPath xlinkHref="#circle">
                            TRUSTED BRAND • TRUSTED BRAND •
                        </textPath>
                    </text>
                </svg>
            </motion.div>

            {/* Center Icon: Trending Up / Growth */}
            <div style={{
                width: '80px',
                height: '80px',
                borderRadius: '50%',
                background: 'var(--neon-orange)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                fontSize: '2rem',
                boxShadow: '0 10px 20px rgba(252, 123, 6, 0.3)',
                zIndex: 2
            }}>
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                    <polyline points="23 6 13.5 15.5 8.5 10.5 1 18"></polyline>
                    <polyline points="17 6 23 6 23 12"></polyline>
                </svg>
            </div>
        </div>
    );
}
