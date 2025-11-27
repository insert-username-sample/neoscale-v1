# NeoScale Website - Complete Development Guide
## From Scratch Build Specification

**Date**: November 25, 2025  
**Purpose**: Comprehensive reference for rebuilding NeoScale website with pixel-perfect animations and features  
**Status**: Ready for fresh implementation by new team/tool

---

## Table of Contents
1. [Current Implementation Issues](#current-implementation-issues)
2. [Reference Websites Analysis](#reference-websites-analysis)
3. [Complete Feature Specifications](#complete-feature-specifications)
4. [Technical Stack & Requirements](#technical-stack--requirements)
5. [Implementation Checklist](#implementation-checklist)

---

## Current Implementation Issues

### Your Reference Screenshots (What You Want)
These are the designs you provided that must be matched exactly:

| Feature | Reference Image | Issue |
|---------|----------------|-------|
| **Left Card Text** | ![Left Card](file:///C:/Users/Admin/.gemini/antigravity/brain/a0d4d8b2-ecfa-4969-b9ed-bfa8a9c1f820/uploaded_image_0_1763895538279.png) | Text placement and tab seam not matching |
| **Right Card Notch** | ![Notch & Arrow](file:///C:/Users/Admin/.gemini/antigravity/brain/a0d4d8b2-ecfa-4969-b9ed-bfa8a9c1f820/uploaded_image_1_1763895538279.png) | Notch not smooth circular cutout, arrow placement off |
| **Right Card Text** | ![Typography Layout](file:///C:/Users/Admin/.gemini/antigravity/brain/a0d4d8b2-ecfa-4969-b9ed-bfa8a9c1f820/uploaded_image_2_1763895538279.png) | Text split horizontally instead of stacked vertically on right side |

### Current Build Screenshot
![Current Who We Are Section](file:///C:/Users/Admin/.gemini/antigravity/brain/a0d4d8b2-ecfa-4969-b9ed-bfa8a9c1f820/who_we_are_section_1763895947867.png)

### Critical Problems
1. **Right Card Notch**: Not a true circular cutout - needs smooth, clean "bite" appearance
2. **Right Card Text Layout**: Currently split left/right, should be stacked vertically on bottom-right above notch
3. **Left Card Tab**: Visible seam where tab meets card - needs perfect gradient blending
4. **Overall Premium Feel**: Not matching the cinematic, award-winning quality required

---

## Reference Websites Analysis

### 1. Kitpro Fluke (FULL SITE REPLICATION REQUIRED) ⭐⭐⭐
**URL**: https://kitpro-fluke.webflow.io/  
**Requirement**: Complete 1:1 replication of **ENTIRE WEBSITE** with ALL animations  
**Branding**: "Fluke" logo (black) in top left

> [!IMPORTANT]
> **ULTRA-DETAILED Frame-by-Frame Specification**: See [KITPRO_FLUKE_ULTRA_DETAILED_SPEC.md](/C:/Users/Admin/.gemini/antigravity/brain/a0d4d8b2-ecfa-4969-b9ed-bfa8a9c1f820/KITPRO_FLUKE_ULTRA_DETAILED_SPEC.md) for:
> - Frame-by-frame analysis with 1-second scroll intervals
> - Hero: 4 simultaneous animations (morphing toggle, rotating asterisk, 3 scrolling widgets, section blend)
> - Grey section: Timed widget fade-out + arrow pulse/glow animation
> - Red parallax section: "Inward" text animation details
> - Complete Framer Motion implementation code
> - Exact timing, easing, scroll-linked transforms, and parallax values

**Scroll Recordings - Complete Website**:

Part 1 (Hero → Red Section):
![Kitpro Scroll Part 1](/C:/Users/Admin/.gemini/antigravity/brain/a0d4d8b2-ecfa-4969-b9ed-bfa8a9c1f820/kitpro_complete_scroll_1764064492995.webp)

Part 2 (Remaining Sections → Footer):
![Kitpro Scroll Part 2](/C:/Users/Admin/.gemini/antigravity/brain/a0d4d8b2-ecfa-4969-b9ed-bfa8a9c1f820/kitpro_bottom_sections_1764064707973.webp)

#### Critical Animation Systems:

**1. Hero - 4 Simultaneous Animations**:
- **Morphing Toggle**: Pill → Circle, moves left, grey → black background
- **Rotating Asterisk**: Continuous 360° rotation (3s per loop, NEVER stops)
- **3 Image Widgets**: Flower, Phones, Headphones scroll up at different speeds
- **Section Blend**: Headphones widget extends into next section (border morph, radius change)

**2. Grey Section - Timed Animation Sequence**:
- Three widgets positioned after "We" text
- **Widget Fade-Out**: Timed (6 seconds), NOT scroll-triggered, borders blend with background
- **Arrow Animation**: 
  - Moves left → right
  - Scales 1.0 → 1.8 → 2.2
  - **Glow effect** at peak, then **glows OUT** (opacity 1 → 0 while growing)
  - Loops 3-4 times
  - Color transitions orange → grey
- Widgets fade during arrow movement

**3. Red Parallax Section - "Inward" Effect**:
- **Parallax scrolling**: Different scroll speeds for layers
- **"Inward" animation** = Scale + Letter-spacing + Y-position:
  - Scale: 0.95 → 1.0
  - Letter-spacing: -0.01em → 0em
  - Creates "tightening" visual effect
- Background transition: White → Red
- Text color inversion: Black → White

**4. Remaining Sections**:
- Standard scroll-triggered fade + slide pattern
- Staggered children (0.08-0.1s delays)
- Duration: 0.9-1.2s
- Easing: easeOutExpo `[0.16, 1, 0.3, 1]`

---

### 2. SEO Digital Agency (HERO SECTION ONLY)
**URL**: https://seo-digital-agency.webflow.io/  
**Requirement**: Only the hero section with 2 cards, NOT the "Our Trusted Brands" section

#### Hero Section
![SEO Hero Full](file:///C:/Users/Admin/.gemini/antigravity/brain/a0d4d8b2-ecfa-4969-b9ed-bfa8a9c1f820/seo_hero_full_correct_1764062137345.png)

![SEO Hero Cards](file:///C:/Users/Admin/.gemini/antigravity/brain/a0d4d8b2-ecfa-4969-b9ed-bfa8a9c1f820/seo_hero_cards_correct_1764062139080.png)

**Features to Replicate**:

- **Layout**:
  - Large hero title on left side
  - Two cards on right side, stacked or arranged
  - Clean, minimal design with plenty of white space
  
- **Hero Title Animation**:
  - Large, bold heading
  - Fade-in + slide from left
  - Duration: 1-1.2s
  - Easing: Custom easeOut
  - Staggered if multi-line
  
- **Two Cards**:
  - **Card Entrance**:
    - Both cards fade + slide into view
    - Top card first, bottom card 0.1-0.15s delayed
    - Slide direction: From right or bottom
    - Duration: 0.8-1s each
  
  - **Card Design**:
    - Clean borders or shadows
    - Icon or image + title + description
    - Generous padding
    - Rounded corners (8-16px border-radius)
  
  - **Card Hover States**:
    - Subtle lift: translateY(-6px to -10px)
    - Shadow increase
    - Possible: Border color change or glow
    - Transition: 0.3s ease-out
    - No rotation or 3D effects (keep it simple and clean)
  
- **Color Scheme**:
  - Professional, corporate feel
  - Possible: Blue, black, white combination
  - High contrast for readability

- **Typography**:
  - Clear hierarchy
  - Large heading (48-72px)
  - Card titles (20-24px)
  - Body text (16-18px)

**What NOT to Replicate**:
- Skip any "Our Trusted Brands" or logo carousel section below the hero
- Only implement the hero section with title + 2 cards

---

### 3. Alture Template (3 SPECIFIC EFFECTS ONLY)
**URL**: https://alture-template.webflow.io/  
**Requirement**: Only 3 premium effects - Loading Curtain, Footer Lines, Showreel Hover

> [!IMPORTANT]
> **ULTRA-DETAILED Specification**: See [ALTURE_SPECIFIC_SECTIONS_SPEC.md](/C:/Users/Admin/.gemini/antigravity/brain/a0d4d8b2-ecfa-4969-b9ed-bfa8a9c1f820/ALTURE_SPECIFIC_SECTIONS_SPEC.md) for:
> - Loading Curtain: Split-panel reveal animation (1.5s, easeInOutExpo)
> - Footer Lines: Progressive thickness animation (thick→thin, staggered)
> - Showreel Hover: Multi-property hover (scale, overlay, glow)
> - Complete Framer Motion implementation code

**Recording**:
![Alture Effects](/C:/Users/Admin/.gemini/antigravity/brain/a0d4d8b2-ecfa-4969-b9ed-bfa8a9c1f820/alture_specific_effects_1764069784380.webp)

#### Effect 1: Loading Curtain

![Curtain Before](/C:/Users/Admin/.gemini/antigravity/brain/a0d4d8b2-ecfa-4969-b9ed-bfa8a9c1f820/alture_curtain_01_1764069802830.png)
![Curtain After](/C:/Users/Admin/.gemini/antigravity/brain/a0d4d8b2-ecfa-4969-b9ed-bfa8a9c1f820/alture_curtain_02_1764069809566.png)

- Two panels (left & right) covering 50% each
- Background: #0A0A0B (jet black)
- Animation: Both panels slide out simultaneously
  - Left: translateX(0%) → translateX(-100%)
  - Right: translateX(0%) → translateX(100%)
- Duration: 1.5s
- Easing: cubic-bezier(0.76, 0, 0.24, 1) (easeInOutExpo)
- Triggers on page load

#### Effect 2: Footer Lines (Thick → Thin)

![Footer Lines](/C:/Users/Admin/.gemini/antigravity/brain/a0d4d8b2-ecfa-4969-b9ed-bfa8a9c1f820/alture_footer_lines_01_1764069813727.png)

- 4 horizontal lines with decreasing thickness:
  - Line 1: 10px (thick)
  - Line 2: 6px (medium)
  - Line 3: 3px (thin)
  - Line 4: 1px (thinnest)
- Color: #FC7B06 (brand orange)
- Animation: Width 0% → 100%, staggered
- Stagger delay: 0.1s between lines
- Duration: 0.8s per line
- Easing: cubic-bezier(0.16, 1, 0.3, 1) (easeOutExpo)

#### Effect 3: Showreel Hover

![Showreel Before](/C:/Users/Admin/.gemini/antigravity/brain/a0d4d8b2-ecfa-4969-b9ed-bfa8a9c1f820/alture_showreel_before_1764069838652.png)
![Showreel Hover](/C:/Users/Admin/.gemini/antigravity/brain/a0d4d8b2-ecfa-4969-b9ed-bfa8a9c1f820/alture_showreel_hover_1764069841633.png)

- **Simultaneous hover effects**:
  - Scale: 1.0 → 1.05
  - Overlay opacity: 0.4 → 0.1 (reveals video more)
  - Border glow: 0 0 0px → 0 0 20px rgba(252,123,6,0.4)
  - Text letter-spacing: 0em → 0.05em
- Duration: 0.7s
- Easing: cubic-bezier(0.16, 1, 0.3, 1) (easeOutExpo)
- Premium, smooth feel

---

### 4. NexoStudio (2 CARD SECTIONS ONLY)
**URL**: https://nexostudio.webflow.io/  
**Requirement**: Only "WHO WE HELP" cards and "Ready to Start Your Project" cards

> [!IMPORTANT]
> **ULTRA-DETAILED Specification**: See [NEXOSTUDIO_SPECIFIC_SECTIONS_SPEC.md](/C:/Users/Admin/.gemini/antigravity/brain/a0d4d8b2-ecfa-4969-b9ed-bfa8a9c1f820/NEXOSTUDIO_SPECIFIC_SECTIONS_SPEC.md) for:
> - WHO WE HELP: Staggered grid cards with hover lift
> - Ready to Start: Cascading 3-card reveal with internal sequencing
> - Complete Framer Motion implementation code

**Recording**:
![NexoStudio Sections](/C:/Users/Admin/.gemini/antigravity/brain/a0d4d8b2-ecfa-4969-b9ed-bfa8a9c1f820/nexo_sections_1764069536022.webp)

#### Section 1: "WHO WE HELP" Cards

![Who We Help](/C:/Users/Admin/.gemini/antigravity/brain/a0d4d8b2-ecfa-4969-b9ed-bfa8a9c1f820/nexo_help_02_1764069672019.png)

- **Scroll-triggered animation**:
  - Opacity: 0 → 1
  - Y-position: +60px → 0
  - Scale: 0.95 → 1.0
  - Stagger: 0.1s between cards
  - Duration: 1.0s per card
  - Easing: cubic-bezier(0.16, 1, 0.3, 1)

- **Hover effect**:
  - Lift: translateY(0) → translateY(-8px)
  - Border: rgba(255,255,255,0.1) → rgba(252,123,6,0.5)
  - Shadow: 0 0 0px → 0 12px 40px rgba(252,123,6,0.15)
  - Duration: 0.4s

#### Section 2: "Ready to Start Your Project"

![Ready to Start](/C:/Users/Admin/.gemini/antigravity/brain/a0d4d8b2-ecfa-4969-b9ed-bfa8a9c1f820/nexo_ready_02_1764069700086.png)

- **Cascading card reveal**:
  - Card animation:
    - Opacity: 0 → 1
    - Y-position: +80px → 0
    - Scale: 0.9 → 1.0
    - Rotation: -2deg → 0deg (subtle tilt correction)
    - Duration: 1.2s
    - Stagger: 0.15s between cards

- **Internal element sequencing** (within each card):
  - Number badge: Delay +0.2s, scale 0.5 → 1.0
  - Title: Delay +0.3s, opacity + Y-translate
  - CTA button: Delay +0.5s, opacity + Y-translate
  - Creates premium, layered reveal effect



---
### NeoScale Website Requirements

#### Brand Identity
- **Primary Color**: Neon Orange (#fc7b06)
- **Secondary Color**: Jet Black (#0A0A0B)
- **Background**: Off-White (#F5F5F5)
- **Typography**: Space Grotesk (primary), Aeonik/Neue Haas (alternatives)
- **Logo**: `public/logo.jpg`

#### Design Philosophy
- **Aesthetic**: Cinematic, contrast-heavy, motion-led, human, confident, intelligent, modern
- **Feel**: Premium, award-winning, WOW factor on first glance
- **Theme**: Forced light theme (no dark mode)
- **Animation Style**: Extremely dynamic - everything should feel alive
- **Quality Bar**: 1:1 pixel-perfect match to references

#### Loading Screen
- ✅ Implemented (80% correct)
- Full-screen overlay
- Text cycles: "Loading New Age Scalability" ↔ "Unlock New Age Scaling"
- Duration: 4.5s hold, 0.6s slide-up exit
- Snappy transition

#### Who We Are Section (CRITICAL - NOT CURRENTLY MATCHED)

##### Left Card Requirements
- **Top-Right Tab**:
  - 40% width of card
  - 60px height
  - Seamlessly blended with card
  - NO visible seam or color mismatch
  - Background: Exact match to top pixel of card gradient
  - Curve connector using radial gradient

- **Gradient**:
  - `linear-gradient(to bottom, #FFF8F0 0%, #FFE4CC 100%)`
  - MUST be vertical (not angled) for tab blending
  
- **Content Layout**:
  - Top row: Heading LEFT (55%), Paragraph RIGHT (40%)
  - Paragraph positioned in "tab area" with negative margin (-40px) to pull up visually
  - Bottom row: CTA Button LEFT, TrustedBrand component RIGHT
  
- **Typography**:
  - Heading: 56px, 800 weight, -0.02em letter-spacing
  - Paragraph: 18px, 500 weight, in tab area
  - CTA: 50px height, pill shape, black background

##### Right Card Requirements
- **Bottom-Left Notch** (THIS IS CRITICAL):
  - MUST be a true, smooth, circular concave cutout
  - Radius: 60px
  - Position: Absolute bottom-left corner (0%, 100%)
  - Implementation: CSS `mask-image` with radial-gradient OR SVG clip-path
  - Shadow: MUST follow the curve (use `filter: drop-shadow`)
  - Visual: Clean "bite" taken out of corner
  - NO overlays or hacks - must be true transparency
  
- **Gradient**:
  - `linear-gradient(135deg, #F0F4FF 0%, #D0DDFF 100%)`
  - Cool blue/tech aesthetic
  
- **Content Layout** (CRITICAL - CURRENTLY WRONG):
  - Top: FloatingVector component (aligned right, scaled 1.2x)
  - Bottom: Text block positioned BOTTOM-RIGHT, ABOVE the notch
  - Text must be STACKED VERTICALLY (not split horizontally)
  - Position: marginTop: auto, paddingBottom: 0.5-1rem, paddingRight: 1-2rem
  
- **Typography**:
  - Heading: 48px, 800 weight, -0.03em letter-spacing
  - Paragraph: 18px, 0.7 opacity below heading
  - Both elements right-aligned or in a right-positioned container

##### Arrow Button
- **Position**: Centered in the notch cutout
  - Absolute positioning relative to card
  - Bottom: -10px to -20px
  - Left: -10px to -20px
  - Exact values depend on notch radius
  
- **Size**: 80px diameter circle
- **Style**: Neon orange background, white arrow icon
- **Border**: 4px solid background color (creates gap effect)
- **Animations**:
  - Idle float: `y: [0, -6, 0]`, duration 3.6s, infinite, easeInOut
  - Hover: `y: -12`, `scale: 1.06`
  
- **Function**: Smooth scroll to document bottom on click

#### Other Sections to Build
- Hero Section (placeholder - needs implementation)
- What We Do
- The NeoScale System
- Services
- Creative Philosophy
- Platform Dominance
- Contact/CTA

---

## Technical Stack & Requirements

### Framework & Libraries
- **Framework**: Next.js 14+ (App Router)
- **Styling**: Vanilla CSS or CSS Modules (NO Tailwind unless explicitly requested)
- **Animation**: Framer Motion
- **Language**: TypeScript
- **Font Loading**: Next.js Font optimization

### Browser Support
- Modern evergreen browsers
- Mobile responsive (though desktop-first design)

### Performance
- Smooth 60fps animations
- Lazy load images
- Code splitting for routes
- Optimize for Core Web Vitals

### Accessibility
- Reduced motion preference respected
- Semantic HTML
- Proper ARIA labels
- Keyboard navigation support

---

## Implementation Checklist

### Phase 1: Foundation
- [ ] Initialize Next.js 14 project with TypeScript
- [ ] Install Framer Motion
- [ ] Set up CSS variables for brand colors
- [ ] Configure Space Grotesk font
- [ ] Create global styles with forced light theme

### Phase 2: Loading Screen
- [ ] Build LoadingScreen component
- [ ] Implement text cycling animation
- [ ] Add curtain slide-up effect
- [ ] ⚠️ Add bottom glitchy line effect (from Alture reference)

### Phase 3: Who We Are Section (PRIORITY)
- [ ] **Left Card**:
  - [ ] Implement vertical gradient for tab blending
  - [ ] Create tab with perfect color match
  - [ ] Position heading left, paragraph right in top row
  - [ ] Add CTA button and TrustedBrand component in bottom row
  
- [ ] **Right Card**:
  - [ ] ✅ Research SVG clip-path vs CSS mask for notch
  - [ ] Implement smooth circular notch (60px radius)
  - [ ] Apply drop-shadow that follows curve
  - [ ] Position FloatingVector at top-right
  - [ ] **CRITICAL**: Position text block bottom-right, stacked vertically
  - [ ] Ensure text is ABOVE the notch, not split horizontally
  
- [ ] **Arrow Button**:
  - [ ] Calculate precise center position for notch
  - [ ] Implement floating animation
  - [ ] Add hover effects
  - [ ] Wire up scroll-to-bottom functionality

### Phase 4: Kitpro Full Site Replication
- [ ] Hero section with staggered text animation
- [ ] Section 1: Scroll-triggered card entrance
- [ ] Section 2: Image/text split with parallax
- [ ] Section 3: Grid with hover zoom effects
- [ ] Section 4: Stats counter animation
- [ ] Section 5: Testimonial section
- [ ] Footer with link hovers

### Phase 5: SEO Agency Hero
- [ ] Large hero title with slide animation
- [ ] Two cards with staggered entrance
- [ ] Card hover states (lift + shadow)
- [ ] Clean, minimal styling

### Phase 6: Alture Features
- [ ] Curtain loading with glitch effect
- [ ] Selected Work cards with smooth scroll animation
- [ ] 2025 Showreel zoom-out + reveal effect
- [ ] Determine placement (separate page or homepage)

### Phase 7: Nexo Features
- [ ] "Who We Help" cards with premium animation
- [ ] "Ready to Start" 3-card slide-in animation
- [ ] Smooth scroll triggers
- [ ] Minimal hover states

### Phase 8: Polish & Optimization
- [ ] Test all animations at 60fps
- [ ] Verify reduced motion preferences
- [ ] Optimize images
- [ ] Add loading states
- [ ] Cross-browser testing
- [ ] Mobile responsive adjustments

### Phase 9: Additional Sections
- [ ] Build Hero section
- [ ] What We Do section
- [ ] Services section
- [ ] Creative Philosophy
- [ ] Platform Dominance
- [ ] Contact/CTA
- [ ] Footer

---

## Critical Success Factors

1. **Right Card Notch**: MUST be smooth circular cutout, not overlay hack
2. **Right Card Text**: MUST be stacked vertically on bottom-right, NOT split horizontally
3. **Left Card Tab**: MUST have zero visible seam with perfect gradient match
4. **Animation Quality**: Smooth 60fps, proper easing, feels premium
5. **Pixel-Perfect**: 1:1 match to provided references
6. **Cinematic Feel**: Award-winning visual quality that WOWs immediately

---

## Next Steps

1. Review all attached screenshots
2. Study animation specifications in detail
3. Set up development environment
4. Start with Phase 1-3 (Foundation + Who We Are)
5. Test thoroughly before moving to Phase 4
6. Iterate until pixel-perfect match is achieved

**This document should serve as the complete specification for a fresh rebuild by any team or tool.**
