'use client';

import SquircleCard from './SquircleCard';
import { motion } from 'framer-motion';
import TrustedBrand from './TrustedBrand';
import FloatingVector from './FloatingVector';

export default function WhoWeAre() {
    return (
        <section
            style={{
                padding: '8rem 2rem',
                position: 'relative',
                overflow: 'hidden',
                backgroundColor: 'var(--background)',
                color: 'var(--foreground)'
            }}
        >
            <div style={{ maxWidth: '1400px', margin: '0 auto' }}>
                {/* Section Header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    style={{ marginBottom: '6rem', maxWidth: '800px' }}
                >
                    <h2 style={{
                        fontSize: 'clamp(3rem, 6vw, 5rem)',
                        fontWeight: 'bold',
                        marginBottom: '1.5rem',
                        lineHeight: 1.1,
                        letterSpacing: '-0.03em'
                    }}>
                        Global Vision, <br />
                        <span style={{ color: 'var(--neon-orange)' }}>Limitless Scale.</span>
                    </h2>
                    <p style={{
                        fontSize: '1.5rem',
                        opacity: 0.7,
                        lineHeight: 1.6,
                        maxWidth: '600px'
                    }}>
                        We build brands that feel human, perform consistently, and scale systematically.
                    </p>
                </motion.div>

                {/* Large Cards Grid - 60/40 Split */}
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: '1.5fr 1fr', // ~60/40 split
                    gap: '56px', // Exact gap from instructions
                    alignItems: 'stretch'
                }}>
                    {/* Card 1: Creative & Human (Left Card - 'story') */}
                    <SquircleCard variant="story" delay={0.1}>
                        <div style={{ height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>

                            {/* Top Content Row */}
                            <div style={{ display: 'flex', flexDirection: 'row', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                {/* Heading Left */}
                                <div style={{ flex: '0 0 55%' }}>
                                    <h3 style={{
                                        fontSize: '56px', // Exact size from instructions
                                        fontWeight: '800',
                                        lineHeight: 1.1,
                                        letterSpacing: '-0.02em',
                                        color: 'var(--jet-black)',
                                        marginTop: '0'
                                    }}>
                                        Human <br />
                                        Storytelling.
                                    </h3>
                                </div>

                                {/* Paragraph Right - Aligned with Top Nudge/Tab */}
                                <div style={{ flex: '0 0 40%', paddingTop: '0' }}>
                                    <p style={{
                                        fontSize: '18px', // Exact size
                                        opacity: 0.8,
                                        lineHeight: 1.55,
                                        fontWeight: '500',
                                        marginTop: '-40px' // Visually pull up into the "tab" area
                                    }}>
                                        We don't just make content. We craft stories that resonate.
                                        Combining high-quality, motion-led visuals with emotional narratives.
                                    </p>
                                </div>
                            </div>

                            {/* Bottom Row: Button & Trusted Brand */}
                            <div style={{
                                display: 'flex',
                                alignItems: 'flex-end',
                                justifyContent: 'space-between',
                                marginTop: 'auto',
                                paddingTop: '4rem'
                            }}>
                                {/* CTA Pill */}
                                <motion.button
                                    whileHover={{ scale: 1.05 }}
                                    whileTap={{ scale: 0.95 }}
                                    style={{
                                        height: '50px', // Exact height
                                        padding: '0 2rem',
                                        borderRadius: '999px',
                                        background: 'var(--jet-black)',
                                        color: 'white',
                                        border: 'none',
                                        fontSize: '1rem',
                                        fontWeight: 'bold',
                                        cursor: 'pointer',
                                        display: 'flex',
                                        alignItems: 'center',
                                        gap: '0.5rem'
                                    }}
                                >
                                    Our Vision
                                </motion.button>

                                <TrustedBrand />
                            </div>
                        </div>
                    </SquircleCard>

                    {/* Card 2: System & Scale (Right Card - 'stat') */}
                    <div style={{ position: 'relative', height: '100%' }}>
                        <SquircleCard variant="stat" delay={0.2}>
                            <div style={{
                                height: '100%',
                                display: 'flex',
                                flexDirection: 'column',
                                justifyContent: 'space-between',
                            }}>
                                {/* Top: Decorative Element */}
                                <div style={{ alignSelf: 'flex-end', transform: 'scale(1.2)' }}>
                                    <FloatingVector />
                                </div>

                                {/* Bottom: Text Content (Split Layout) */}
                                <div style={{
                                    marginTop: 'auto',
                                    paddingBottom: '0.5rem',
                                    display: 'flex',
                                    alignItems: 'flex-end',
                                    justifyContent: 'space-between',
                                    gap: '2rem'
                                }}>
                                    {/* Heading - Left (Above Notch) */}
                                    <div style={{ flex: '0 0 50%', paddingLeft: '1rem' }}>
                                        <h3 style={{
                                            fontSize: '48px',
                                            marginBottom: '0',
                                            fontWeight: '800',
                                            lineHeight: 1,
                                            letterSpacing: '-0.03em'
                                        }}>
                                            System-Driven <br />
                                            Distribution.
                                        </h3>
                                    </div>

                                    {/* Paragraph - Right */}
                                    <div style={{ flex: '0 0 45%' }}>
                                        <p style={{ fontSize: '18px', opacity: 0.7, lineHeight: 1.55 }}>
                                            Distribution isn't luck. It's a system.
                                            We build platform-native growth strategies that compound.
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </SquircleCard>

                        {/* Floating Arrow Button - In Notch */}
                        <motion.div
                            animate={{ y: [0, -6, 0] }}
                            transition={{ duration: 3.6, repeat: Infinity, ease: "easeInOut" }}
                            whileHover={{ y: -12, scale: 1.06 }}
                            onClick={() => {
                                window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
                            }}
                            style={{
                                position: 'absolute',
                                // Notch is 60px radius at bottom-left.
                                // Arrow is 80px.
                                // Position it to "fill" the corner.
                                bottom: '-10px',
                                left: '-10px',
                                width: '80px',
                                height: '80px',
                                borderRadius: '50%',
                                background: 'var(--neon-orange)',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                color: 'white',
                                fontSize: '2rem',
                                cursor: 'pointer',
                                boxShadow: '0 10px 25px rgba(252, 123, 6, 0.4)',
                                zIndex: 10,
                                border: '4px solid var(--background)'
                            }}
                        >
                            ↓
                        </motion.div>
                    </div>
                </div>
            </div>
        </section>
    );
}
