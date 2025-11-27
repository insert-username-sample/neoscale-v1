# Alture - Specific Sections Animation Specification
## 3 Premium Effects Only

**Website**: https://alture-template.webflow.io/  
**Sections Documented**: Loading Curtain, Footer Lines Effect, Showreel Hover

---

## EFFECT 1: Loading Curtain Animation

### Initial State

![Curtain Start](/C:/Users/Admin/.gemini/antigravity/brain/a0d4d8b2-ecfa-4969-b9ed-bfa8a9c1f820/alture_curtain_01_1764069802830.png)

**Description**: When the page first loads, a dark curtain overlay covers the entire viewport and splits vertically, revealing the content behind.

**Visual Properties**:
- Two panels (left & right) covering 50% width each
- Background: #000000 or very dark (#0A0A0B)
- Z-index: 9999 (topmost layer)
- Position: Fixed, full viewport coverage

### Animation Sequence

![Curtain After](/C:/Users/Admin/.gemini/antigravity/brain/a0d4d8b2-ecfa-4969-b9ed-bfa8a9c1f820/alture_curtain_02_1764069809566.png)

**Phase 1: Reveal (0-1.5s)**
- Left panel: translateX(0%) → translateX(-100%)
- Right panel: translateX(0%) → translateX(100%)
- Both panels move simultaneously
- Timing: Starts immediately on page load
- Easing: cubic-bezier(0.76, 0, 0.24, 1) (easeInOutExpo)

**Phase 2: Cleanup (1.5s)**
- Opacity: 1 → 0
- Display: block → none

### Implementation

```typescript
'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';

export function LoadingCurtain() {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(false), 1600);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <div className="curtain-container">
          <motion.div
            className="curtain-panel left"
            initial={{ x: "0%" }}
            animate={{ x: "-100%" }}
            transition={{ duration: 1.5, ease: [0.76, 0, 0.24, 1] }}
            style={{
              position: "fixed", top: 0, left: 0,
              width: "50%", height: "100vh",
              backgroundColor: "#0A0A0B", zIndex: 9999
            }}
          />
          <motion.div
            className="curtain-panel right"
            initial={{ x: "0%" }}
            animate={{ x: "100%" }}
            transition={{ duration: 1.5, ease: [0.76, 0, 0.24, 1] }}
            style={{
              position: "fixed", top: 0, right: 0,
              width: "50%", height: "100vh",
              backgroundColor: "#0A0A0B", zIndex: 9999
            }}
          />
        </div>
      )}
    </AnimatePresence>
  );
}
```

---

## EFFECT 2: Footer Lines (Thick → Thin Animation)

### Visual Structure

![Footer Lines](/C:/Users/Admin/.gemini/antigravity/brain/a0d4d8b2-ecfa-4969-b9ed-bfa8a9c1f820/alture_footer_lines_01_1764069813727.png)

**Description**: Decorative horizontal lines that progressively get thinner.

**Pattern**:
- Line 1: Thick (8-10px height)
- Line 2: Medium (5-6px height)
- Line 3: Thin (2-3px height)
- Line 4: Thinnest (1px height)
- Color: #FC7B06 or accent color
- Spacing: 12-16px between lines

### Animation on Scroll Into View

**Animation**:
- Width: 0% → 100%
- Opacity: 0 → 1
- Stagger: 0.1s between lines
- Duration: 0.8s per line
- Easing: cubic-bezier(0.16, 1, 0.3, 1)

### Implementation

```typescript
export function FooterLines() {
  const lines = [
    { height: "10px", delay: 0 },
    { height: "6px", delay: 0.1 },
    { height: "3px", delay: 0.2 },
    { height: "1px", delay: 0.3 }
  ];

  return (
    <div className="footer-lines-container">
      {lines.map((line, index) => (
        <motion.div
          key={index}
          initial={{ width: "0%", opacity: 0 }}
          whileInView={{ width: "100%", opacity: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{
            duration: 0.8,
            delay: line.delay,
            ease: [0.16, 1, 0.3, 1]
          }}
          style={{
            height: line.height,
            backgroundColor: "#FC7B06",
            marginBottom: index < lines.length - 1 ? "14px" : "0",
            borderRadius: "2px"
          }}
        />
      ))}
    </div>
  );
}
```

---

## EFFECT 3: Showreel Section - Premium Hover

### Before Hover

![Showreel Before](/C:/Users/Admin/.gemini/antigravity/brain/a0d4d8b2-ecfa-4969-b9ed-bfa8a9c1f820/alture_showreel_before_1764069838652.png)

**Initial State**:
- Video/image container
- Dark overlay: rgba(0,0,0,0.3-0.4)
- Text: "SHOWREEL", white, centered
- Border: 1px solid rgba(255,255,255,0.2)
- Scale: 1.0

### On Hover

![Showreel Hover](/C:/Users/Admin/.gemini/antigravity/brain/a0d4d8b2-ecfa-4969-b9ed-bfa8a9c1f820/alture_showreel_hover_1764069841633.png)

**Hover Effects** (Simultaneous):
1. Scale: 1.0 → 1.05
2. Overlay opacity: 0.3 → 0.1
3. Border glow: 0 0 0px → 0 0 20px rgba(252,123,6,0.4)
4. Text letter-spacing: 0em → 0.05em

**Timing**: 0.7s, easeOutExpo

### Implementation

```typescript
export function ShowreelSection() {
  return (
    <motion.div
      className="showreel-container"
      whileHover={{ scale: 1.05 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
    >
      <video autoPlay loop muted playsInline>
        <source src="/showreel.mp4" type="video/mp4" />
      </video>

      <motion.div
        className="overlay"
        initial={{ opacity: 0.4 }}
        whileHover={{ opacity: 0.1 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        style={{
          position: "absolute", inset: 0,
          backgroundColor: "#000", pointerEvents: "none"
        }}
      />

      <motion.div
        className="border-glow"
        initial={{ opacity: 0.2 }}
        whileHover={{ opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        style={{
          position: "absolute", inset: 0,
          border: "2px solid #FC7B06",
          borderRadius: "8px",
          boxShadow: "0 0 20px rgba(252,123,6,0.4)",
          pointerEvents: "none"
        }}
      />

      <motion.h3
        initial={{ letterSpacing: "0em" }}
        whileHover={{ letterSpacing: "0.05em" }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      >
        SHOWREEL
      </motion.h3>
    </motion.div>
  );
}
```

---

## Recording

![Alture Effects](/C:/Users/Admin/.gemini/antigravity/brain/a0d4d8b2-ecfa-4969-b9ed-bfa8a9c1f820/alture_specific_effects_1764069784380.webp)
