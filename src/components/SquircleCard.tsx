'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface SquircleCardProps {
    children: ReactNode;
    className?: string;
    delay?: number;
    variant?: 'story' | 'stat' | 'default';
}

export default function SquircleCard({
    children,
    className = '',
    delay = 0,
    variant = 'default'
}: SquircleCardProps) {

    // Determine if we need a drop-shadow filter (for masked elements) or box-shadow (standard)
    const isMasked = variant === 'stat';

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
            className={`squircle-card ${className}`}
            style={{
                position: 'relative',
                height: '100%',
                // If masked, use drop-shadow on the parent to shadow the cutout shape
                filter: isMasked ? 'drop-shadow(0 20px 40px rgba(0, 0, 0, 0.05))' : 'none',
            }}
        >
            {/* The Card Container */}
            <div style={{
                position: 'relative',
                // Premium Mesh Gradient Backgrounds
                background: variant === 'story'
                    ? 'linear-gradient(to bottom, #FFF8F0 0%, #FFE4CC 100%)'
                    : 'linear-gradient(135deg, #F0F4FF 0%, #D0DDFF 100%)',

                // Base Border Radius
                borderRadius: '32px',

                // Overrides for specific notches
                borderTopRightRadius: variant === 'story' ? '0' : '96px',
                borderBottomLeftRadius: variant === 'stat' ? '0' : '28px',

                // NOTCH IMPLEMENTATION (Right Card) via MASK
                // Radial gradient creates a hole at 0% 100% (bottom-left)
                maskImage: variant === 'stat'
                    ? 'radial-gradient(circle at 0% 100%, transparent 60px, black 61px)'
                    : 'none',
                WebkitMaskImage: variant === 'stat'
                    ? 'radial-gradient(circle at 0% 100%, transparent 60px, black 61px)'
                    : 'none',

                padding: '48px',
                height: '100%',
                // Box shadow only if NOT masked (otherwise drop-shadow handles it)
                boxShadow: isMasked ? 'none' : '0 20px 40px rgba(0, 0, 0, 0.05)',
                border: '1px solid rgba(255, 255, 255, 0.6)',
                display: 'flex',
                flexDirection: 'column',
                marginTop: variant === 'story' ? '60px' : '0',
            }}>

                {/* Story Card: Top-Right Tab */}
                {variant === 'story' && (
                    <div style={{
                        position: 'absolute',
                        top: '-60px',
                        right: '0',
                        width: '40%',
                        height: '60px',
                        background: '#FFF8F0',
                        borderTopLeftRadius: '32px',
                        borderTopRightRadius: '32px',
                        borderBottom: 'none',
                        zIndex: 1,
                    }}>
                        {/* Curve Connector */}
                        <div style={{
                            position: 'absolute',
                            bottom: 0,
                            left: '-40px',
                            width: '40px',
                            height: '40px',
                            background: 'radial-gradient(circle at top right, transparent 40px, #FFF8F0 40px)',
                        }} />
                    </div>
                )}

                {children}
            </div>
        </motion.div>
    );
}
