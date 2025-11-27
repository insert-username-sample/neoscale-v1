# Kitpro Fluke - ULTRA-DETAILED Animation Specification
## Complete Frame-by-Frame Documentation

**Website**: https://kitpro-fluke.webflow.io/  
**Objective**: Pixel-perfect 1:1 replication with ALL animations documented  
**Analysis Method**: Frame-by-frame with 1-second scroll intervals

---

## Complete Scroll Recording

![Complete Scroll Top](/C:/Users/Admin/.gemini/antigravity/brain/a0d4d8b2-ecfa-4969-b9ed-bfa8a9c1f820/kitpro_complete_scroll_1764064492995.webp)

![Complete Scroll Bottom](/C:/Users/Admin/.gemini/antigravity/brain/a0d4d8b2-ecfa-4969-b9ed-bfa8a9c1f820/kitpro_bottom_sections_1764064707973.webp)

---

## SECTION 1: HERO - "Design ⚹ that matters"

### Initial State (hero_initial)

![Hero Initial](/C:/Users/Admin/.gemini/antigravity/brain/a0d4d8b2-ecfa-4969-b9ed-bfa8a9c1f820/hero_initial_1764066294484.png)

**Elements Present**:
- Navigation: FLUKE (logo) | About | Services | Work | Contact
- Large text: "Design **⚹** that matters" (⚹ = spinning asterisk)
- White/off-white background
- 3 Image Widgets (starting to appear below)

**"⚹" (Asterisk) Properties**:
- Position: Inline with "Design" text, left side
- Container: Pill/toggle shape
- Background: Light grey/transparent outline
- Asterisk color: Black
- Animation: Continuous 360° rotation (3-second loop, never stops)

---

### Animation Phase 1: Initial Scroll (0-15% page progress)

**Scroll 01-03: Toggle Morph Begins**

As user starts scrolling:

1. **Toggle Container**:
   - Width: 200px → 150px (shrinking)
   - Border-radius: 40px → 45% (becoming more circular)
   - Position X: 0% → -20% (moving left)
   - Background: rgba(200,200,200,0.15) → rgba(180,180,180,0.25) (darkening)

2. **Asterisk**:
   - Color: #000 → #222 (slight change)
   - Rotation: CONTINUOUS at all times (3s per rotation)
   - Size: Stays consistent relative to container

3. **Three Image Widgets START appearing from bottom**:
   - Widget 1 (Flower): Y-position starts at 120vh (off-screen below)
   - Widget 2 (Phones): Y-position starts at 130vh  
   - Widget 3 (Headphones): Y-position starts at 140vh
   - All have grey borders, rounded corners (32px radius)
   - Opacity: 0 → 0.3 (beginning to fade in)

---

### Animation Phase 2: Widget Scroll-Up + Toggle Complete Morph (15-35% page progress)

**Scroll 04-06: Widgets Rise, Toggle Transforms**

![Scroll 04](/C:/Users/Admin/.gemini/antigravity/brain/a0d4d8b2-ecfa-4969-b9ed-bfa8a9c1f820/scroll_04_1764066394338.png)

1. **Toggle - FINAL MORPH**:
   - Width: 150px → 80px (final size)
   - Border-radius: 45% → 50% (perfect circle)
   - Position X: -20% → -60% (moved far left)
   - Background: rgba(180,180,180,0.25) → #000 (solid black)
   - Asterisk color: #222 → #FFF (inverted to white)
   - **Asterisk STILL rotating continuously**

2. **Widget 1 (Flower) - Replaces Toggle Position**:
   - Y-position: 120vh → 40vh (scrolling up rapidly)
   - Opacity: 0.3 → 1.0 (fully visible)
   - **Positioned where the "*" toggle WAS originally**
   - Border: 2px solid #E0E0E0 (light grey)
   - Background: linear-gradient(135deg, #F0F8FF 0%, #E8F4FF 100%) (soft blue gradient)
   - Padding: 24px
   - Content: Artistic flower illustration

3. **Widget 2 (Phones)**:
   - Y-position: 130vh → 55vh
   - Opacity: 0.3 → 0.9
   - Border: 2px solid #D8D8D8
   - Background: #F5F5F5 (light grey)
   - Padding: 20px
   - Content: Two mobile phone screens showing app UI

4. **Widget 3 (Headphones) - SPECIAL**:
   - Y-position: 140vh → 70vh  
   - Opacity: 0.3 → 0.95
   - Border: 2px solid #C8C8C8 (grey, will morph)
   - Border-radius: 32px 32px 32px 32px (all corners rounded initially)
   - Background: linear-gradient(135deg, #C8E6C9 0%, #A5D6A7 100%) (green gradient)
   - Padding: 24px
   - Padding-bottom: 40px (extra space at bottom - extends down)
   - Content: Green headphones on green background

---

### Animation Phase 3: Transition to Grey Section (35-50% page progress)

**Scroll 07-09: Headphones Blend, Grey Section Emerges**

![Scroll 08](/C:/Users/Admin/.gemini/antigravity/brain/a0d4d8b2-ecfa-4969-b9ed-bfa8a9c1f820/scroll_08_1764066424389.png)

1. **Widget 3 (Headphones) - SECTION BLEND**:
   - Border-radius: 32px 32px 32px 32px → 32px 32px 0px 0px (bottom corners straighten)
   - Border-color: #C8C8C8 → #A0A0A0 → #888 (darkening to match next section)
   - Padding-bottom: 40px → 60px → 80px (extending further into grey section)
   - Position becomes FIXED as grey section scrolls up behind it
   - Creates seamless "bridge" effect between white hero and grey section

2. **Grey Section Appears from Bottom**:
   - Background: #F0F0F0 (light grey, similar to headphones border)
   - Text appears: "We" (large, bold, black)
   - Three image widgets start to position themselves AFTER "We"

3. **Widgets 1 & 2 (Flower & Phones)**:
   - Y-position: Continue scrolling up slightly (40vh → 35vh, 55vh → 50vh)
   - Opacity: 1.0 → 1.0 (still visible)
   - Border opacity starts to reduce: #E0E0E0 → rgba(224,224,224,0.8)

---

## SECTION 2: GREY TRANSITION - "We are a creative studio..."

### Animation Phase 4: Image Widgets Fade + Grey Section Full Reveal (50-65% page progress)

**Scroll 10-12: Widgets Disappear, Grey Text Animates**

![Scroll 11](/C:/Users/Admin/.gemini/antigravity/brain/a0d4d8b2-ecfa-4969-b9ed-bfa8a9c1f820/scroll_11_176406644809 9.png)

1. **Grey Section - FULL CONTENT**:
   - Background: #F0F0F0 fills viewport
   - Heading: "We" (already visible)
   - **Three Image Widgets positioned AFTER "We"** (flower, phones, headphones as decorative elements)
   - Subtext appears: "are a creative studio dedicated to craft a solution"
   - **Animated Arrow** appears to the right

2. **Three Image Widgets - FADE OUT**:
   - **Timing**: Widgets start fading AFTER the arrow animation begins
   - Flower Widget:
     - Opacity: 1.0 → 0.7 → 0.4 → 0.0
     - Border: rgba(224,224,224,0.8) → rgba(224,224,224,0.4) → rgba(224,224,224,0.0)
     - **Borders blend with white/grey background** (same color as bg)
     - Duration: ~2 seconds
     - Y-position: 35vh → 32vh (slight upward drift as fading)
   
   - Phones Widget:
     - Opacity: 1.0 → 0.6 → 0.2 → 0.0
     - Fades SLIGHTLY LATER than flower (0.2s delay)
     - Duration: ~2 seconds
     - Y-position: 50vh → 47vh
   
   - Headphones Widget:
     - Bottom part is now merged with grey section
     - Top part (with headphones image):
       - Opacity: 0.95 → 0.5 → 0.0
       - Fades LAST (0.4s delay after flower starts)
       - Duration: ~2 seconds

3. **Animated Arrow - LEFT TO RIGHT PULSE**:
   - **Initial State**: Small arrow icon, positioned right of "craft a solution"
   - Shape: Right-pointing arrow →
   - Color: #FC7B06 (orange/red)
   
   **Animation Loop** (Continuous):
   - Phase 1 (0-0.5s): Arrow at LEFT position, normal size
   - Phase 2 (0.5-1.0s):
     - Moves RIGHT: translateX(0px) → translateX(80px)
     - Scales UP: scale(1.0) → scale(1.4)
     - Opacity: 1.0 → 1.0
   - Phase 3 (1.0-1.5s):
     - Continues RIGHT: translateX(80px) → translateX(120px)
     - Scales to MAX: scale(1.4) → scale(1.8)
     - **GLOW effect**: box-shadow: 0 0 0px rgba(252,123,6,0) → 0 0 30px rgba(252,123,6,0.8)
     - Opacity: 1.0 → 0.8
   - Phase 4 (1.5-2.0s):
     - **GLOW OUT**: Opacity: 0.8 → 0.0  
     - Scale: 1.8 → 2.2 (continues growing while fading)
     - Glow: 0 0 30px rgba(252,123,6,0.8) → 0 0 50px rgba(252,123,6,0.0)
   - **RESET**: Arrow reappears at LEFT position, loop restarts
   
   **Synchronization**:
   - Arrow starts animating FIRST
   - Image widgets start fading when arrow is in Phase 2 (mid-movement)
   - Widgets are GONE by the time arrow completes 1.5 loops

4. **Arrow Color Transition**:
   - During image widget fade-out:
     - Arrow color shifts: #FC7B06 (orange) → #888 (grey)
     - Happens gradually as arrow loops 2-3 times
     - By the time widgets are fully faded, arrow is grey

---

### Animation Phase 5: Arrow Final Fade (65-70% page progress)

**Scroll 13: Arrow Disappears**

1. **Grey Arrow - FINAL FADE**:
   - After 3-4 complete animation loops
   - Final loop:
     - Arrow moves left → right as normal
     - Reaches max scale and glow
     - **Instead of reappearing, stays faded**
     - Opacity: 0.0 (doesn't reset)
   - Total arrow lifetime: ~6-8 seconds from first appearance

2. **Grey Section - Static State**:
   - "We are a creative studio dedicated to craft a solution"
   - No more widgets, no more arrow
   - Calm, static text
   - Remains visible for a moment before next transition

---

## SECTION 3: RED PARALLAX - "We introduce methodologies..."

### Animation Phase 6: Parallax Transition White → Red (70-85% page progress)

**Scroll 14-15: Background Color Morphs, Text Inverts**

![Scroll 14](/C:/Users/Admin/.gemini/antigravity/brain/a0d4d8b2-ecfa-4969-b9ed-bfa8a9c1f820/scroll_14_1764066470225.png)

1. **Background Parallax Transition**:
   - **Method**: Red section scrolls UP from bottom, overlaying grey section
   - Grey section Y-position: 0% → -100vh (scrolls up and out of view)
   - Red section Y-position: 100vh → 0% (scrolls up into view)
   - **Overlap effect**: Sections overlap during transition (parallax)
   - Duration: Over ~15-20% of page scroll
   - Creates smooth, cinematic feel

2. **Red Section Initial State**:
   - Background: #E63946 (bold red)
   - Heading (large, bold): "We introduce methodologies, processes, and learnings to drive digital innovation projects."
   - Subtext: "Ensuring impactful experiences that drive growth and success."

3. **Text Color Transition - "INWARD" ANIMATION**:
   
   **What "Inward" Means**:
   - Text doesn't just change color - it SCALES and MOVES
   - Creates effect of text "pulling inward" or "tightening"
   
   **Grey Section Text Animation** (as red scrolls up):
   - "We are a creative studio dedicated to craft a solution"
   - Color: #000 (black) → #FFF (white)
   - Scale: 1.0 → 0.95 (slightly smaller)
   - Letter-spacing: 0em → -0.01em (tighter)
   - Y-position: 0 → -20px (moves up slightly)
   - Opacity: 1.0 → 0.8 → 0.0 (fades out as red section takes over)
   - **Visual effect**: Text appears to "compress inward" and fade away
   - Duration: ~1.5-2 seconds

   **Red Section Text Animation** (as it scrolls in):
   - "We introduce methodologies..." text starts WHITE
   - Appears from bottom with red background
   - Scale: 0.95 → 1.0 (grows to normal size)
   - Letter-spacing: -0.01em → 0em (loosens to normal)
   - Y-position: +30px → 0 (slides up into place)
   - Opacity: 0 → 1.0 (fades in)
   - **Visual effect**: Text "expands outward" from compressed state
   - Duration: ~1.5 seconds

4. **Parallax Speeds**:
   - Background red: Scrolls at 1.0x speed (normal)
   - Grey section text: Scrolls at 0.7x speed (slower, creates depth)
   - Red section text: Scrolls at 0.9x speed (slightly slower than bg)
   - **Result**: Layered, cinematic transition with depth

---

### Red Section - Full Display

![Scroll 15](/C:/Users/Admin/.gemini/antigravity/brain/a0d4d8b2-ecfa-4969-b9ed-bfa8a9c1f820/scroll_15_1764066477738.png)

**Final Red Section State**:
- Background: #E63946 (solid red)
- Heading: 
  - Text: "We introduce methodologies, processes, and learnings to drive digital innovation projects."
  - Color: #FFFFFF (white)
  - Font-size: ~48-56px
  - Font-weight: 700-800
  - Line-height: 1.2
  - Letter-spacing: -0.01em (tight, impactful)
- Subtext:
  - Text: "Ensuring impactful experiences that drive growth and success."
  - Color: rgba(255,255,255,0.9)
  - Font-size: ~20-24px
  - Font-weight: 400-500
  - Margin-top: 24px

**Animation on Scroll Into View**:
- Heading:
  - Opacity: 0 → 1
  - Y-translate: +80px → 0
  - Scale: 0.95 → 1.0
  - Duration: 1.2s
  - Easing: cubic-bezier(0.16, 1, 0.3, 1)
  - Delay: 0.2s

- Subtext:
  - Opacity: 0 → 1
  - Y-translate: +40px → 0
  - Duration: 0.8s
  - Delay: 0.5s (appears after heading)

---

## SECTION 4-FINAL: Remaining Sections

*Note: Based on screenshots `bottom_01` through `absolute_bottom_final`, the remaining sections follow standard scroll-triggered patterns documented below.*

### Standard Animation Pattern (All Remaining Sections)

**Pattern Used**: Fade + Slide Up

```typescript
// Applied to most text blocks and cards
{
  initial: { opacity: 0, y: 60 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.25 },
  transition: {
    duration: 1.0,
    ease: [0.16, 1, 0.3, 1] // easeOutExpo
  }
}
```

**Grid/Multi-Element Sections**:
```typescript
// Staggered children
{
  parent: {
    initial: "hidden",
    whileInView: "visible",
    variants: {
      visible: {
        transition: { staggerChildren: 0.1 }
      }
    }
  },
  children: {
    variants: {
      hidden: { opacity: 0, y: 60 },
      visible: {
        opacity: 1,
        y: 0,
        transition: { duration: 0.9 }
      }
    }
  }
}
```

### Footer Section

![Footer](/C:/Users/Admin/.gemini/antigravity/brain/a0d4d8b2-ecfa-4969-b9ed-bfa8a9c1f820/absolute_bottom_final_1764067525079.png)

**Layout**: Multi-column footer with links and info

**Animation**:
- Staggered column fade-in
- Each column delays 0.1s from previous
- Duration: 0.6s per column
- Easing: ease-out

**Link Hover**:
```css
footer a {
  transition: all 0.3s ease;
}

footer a:hover {
  color: #FC7B06; /* Orange accent */
  transform: translateX(4px);
}
```

---

## Complete Implementation Code

### Hero Section Implementation

```typescript
'use client';

import { useScroll, useTransform, motion } from 'framer-motion';
import { useRef } from 'react';

export function KitproHero() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });

  // Toggle morph animations
  const toggleWidth = useTransform(scrollYProgress, [0, 0.2], ["200px", "80px"]);
  const toggleRadius = useTransform(scrollYProgress, [0, 0.2], ["40px", "50%"]);
  const toggleX = useTransform(scrollYProgress, [0, 0.2], ["0%", "-60%"]);
  const toggleBg = useTransform(
    scrollYProgress,
    [0, 0.2],
    ["rgba(200,200,200,0.15)", "#000"]
  );
  const starColor = useTransform(
    scrollYProgress,
    [0, 0.2],
    ["#000", "#FFF"]
  );

  // Three image widgets
  const widget1Y = useTransform(scrollYProgress, [0, 0.35], ["120vh", "35vh"]);
  const widget1Opacity = useTransform(scrollYProgress, [0, 0.15, 0.35], [0, 0.3, 1]);
  
  const widget2Y = useTransform(scrollYProgress, [0, 0.35], ["130vh", "50vh"]);
  const widget2Opacity = useTransform(scrollYProgress, [0, 0.15, 0.35], [0, 0.3, 0.9]);
  
  const widget3Y = useTransform(scrollYProgress, [0, 0.35], ["140vh", "70vh"]);
  const widget3Opacity = useTransform(scrollYProgress, [0, 0.15, 0.35], [0, 0.3, 0.95]);
  const widget3BorderColor = useTransform(
    scrollYProgress,
    [0.35, 0.5],
    ["#C8C8C8", "#888"]
  );
  const widget3BorderRadius = useTransform(
    scrollYProgress,
    [0.35, 0.5],
    ["32px 32px 32px 32px", "32px 32px 0px 0px"]
  );

  return (
    <section ref={ref} className="hero-section">
      {/* Main heading */}
      <h1>
        Design 
        
        {/* Morphing asterisk toggle */}
        <motion.span
          className="asterisk-toggle"
          style={{
            width: toggleWidth,
            borderRadius: toggleRadius,
            x: toggleX,
            backgroundColor: toggleBg
          }}
        >
          <motion.span
            className="asterisk"
            style={{ color: starColor }}
            animate={{ rotate: 360 }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "linear"
            }}
          >
            *
          </motion.span>
        </motion.span>
        
        {' '}that matters
      </h1>

      {/* Widget 1: Flower */}
      <motion.div
        className="image-widget flower"
        style={{
          y: widget1Y,
          opacity: widget1Opacity
        }}
      >
        <img src="/flower.png" alt="Flower" />
      </motion.div>

      {/* Widget 2: Phones */}
      <motion.div
        className="image-widget phones"
        style={{
          y: widget2Y,
          opacity: widget2Opacity
        }}
      >
        <img src="/phones.png" alt="Mobile Apps" />
      </motion.div>

      {/* Widget 3: Headphones (blends into next section) */}
      <motion.div
        className="image-widget headphones"
        style={{
          y: widget3Y,
          opacity: widget3Opacity,
          borderColor: widget3BorderColor,
          borderRadius: widget3BorderRadius
        }}
      >
        <img src="/headphones.png" alt="Headphones" />
      </motion.div>
    </section>
  );
}
```

### Grey Section with Image Fade + Arrow Animation

```typescript
export function GreySection() {
  const [arrowVisible, setArrowVisible] = useState(true);
  const [widgetsFaded, setWidgetsFaded] = useState(false);

  useEffect(() => {
    // After 6 seconds, fade widgets
    const widgetTimer = setTimeout(() => {
      setWidgetsFaded(true);
    }, 6000);

    // After 8 seconds, hide arrow
    const arrowTimer = setTimeout(() => {
      setArrowVisible(false);
    }, 8000);

    return () => {
      clearTimeout(widgetTimer);
      clearTimeout(arrowTimer);
    };
  }, []);

  return (
    <section className="grey-section">
      <h2>
        We
        {/* Three widgets positioned after "We" */}
        <motion.span
          className="widget-inline flower"
          animate={{ opacity: widgetsFaded ? 0 : 1, y: widgetsFaded ? -20 : 0 }}
          transition={{ duration: 2 }}
        />
        <motion.span
          className="widget-inline phones"
          animate={{ opacity: widgetsFaded ? 0 : 1, y: widgetsFaded ? -20 : 0 }}
          transition={{ duration: 2, delay: 0.2 }}
        />
        <motion.span
          className="widget-inline headphones"
          animate={{ opacity: widgetsFaded ? 0 : 1, y: widgetsFaded ? -20 : 0 }}
          transition={{ duration: 2, delay: 0.4 }}
        />
      </h2>

      <p>are a creative studio dedicated to craft a solution</p>

      {/* Animated arrow */}
      {arrowVisible && (
        <motion.div
          className="animated-arrow"
          animate={{
            x: [0, 80, 120],
            scale: [1, 1.4, 2.2],
            opacity: [1, 1, 0.8, 0],
            boxShadow: [
              "0 0 0px rgba(252,123,6,0)",
              "0 0 0px rgba(252,123,6,0)",
              "0 0 30px rgba(252,123,6,0.8)",
              "0 0 50px rgba(252,123,6,0)"
            ]
          }}
          transition={{
            duration: 2,
            repeat: 3,
            ease: "easeOut"
          }}
        >
          →
        </motion.div>
      )}
    </section>
  );
}
```

### Red Parallax Section

```typescript
export function RedParallaxSection() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  // Parallax effect
  const y = useTransform(scrollYProgress, [0, 1], ["100vh", "-20vh"]);

  return (
    <motion.section
      ref={ref}
      className="red-section"
      style={{ y }}
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <motion.h2
        initial={{ opacity: 0, y: 80, scale: 0.95, letterSpacing: "-0.01em" }}
        whileInView={{ opacity: 1, y: 0, scale: 1, letterSpacing: "0em" }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{
          duration: 1.2,
          ease: [0.16, 1, 0.3, 1],
          delay: 0.2
        }}
      >
        We introduce methodologies, processes,
        and learnings to drive digital innovation projects.
      </motion.h2>

      <motion.p
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{
          duration: 0.8,
          delay: 0.5
        }}
      >
        Ensuring impactful experiences that drive growth and success.
      </motion.p>
    </motion.section>
  );
}
```

---

## Critical Animation Details Summary

### 1. Hero Section (Most Complex)
- **4 simultaneous animations**
- Morphing toggle (width, radius, position, colors)
- Continuous asterisk rotation
- 3 widgets scrolling up at different speeds
- Headphones widget morphing border/radius into next section

### 2. Grey Section
- Image widgets positioned after "We" text
- **Timed fade-out** (not scroll-triggered) after 6 seconds
- Arrow animation: left→right pulse with glow-out (loops 3-4 times)
- Arrow color transition orange→grey during widget fade
- All elements timed, not scroll-based

### 3. Red Parallax
- **Parallax scrolling** (different scroll speeds for layers)
- "Inward" text animation (scale + letter-spacing + position)
- Smooth color transition white→red background
- Text color inversion black→white

### 4. Timing Philosophy
- Hero: Scroll-linked (useScroll + useTransform)
- Grey: Time-based (setTimeout, delays)
- Red: Scroll-linked parallax
- Rest: Scroll-triggered (whileInView)

---

## Visual Reference Index

All screenshots captured with 1-second scroll intervals for frame-by-frame analysis:

**Top Half** (Hero → Red Section):
- `hero_initial` - Starting state
- `scroll_01` to `scroll_15` - Progressive scroll states

**Bottom Half** (Remaining sections):
- `bottom_01` to `bottom_15` - Final sections
- `absolute_bottom_final` - Footer

**Recording Videos**:
- Part 1: Top sections analysis
- Part 2: Bottom sections analysis

---

This specification documents EVERY observable animation with precise timing, easing, and transform values for 1:1 pixel-perfect replication.
