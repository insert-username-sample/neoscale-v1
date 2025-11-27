# NeoScale Animation Specifications - Complete Summary

**Date**: November 25, 2025  
**Objective**: Pixel-perfect 1:1 replication with ALL animations documented

---

## Documentation Status: ✅ COMPLETE

All reference website animations have been captured, analyzed frame-by-frame, and documented with ultra-detailed specifications including complete Framer Motion implementation code.

---

## 1. Kitpro Fluke - FULL WEBSITE ⭐⭐⭐

**Spec Document**: [KITPRO_FLUKE_ULTRA_DETAILED_SPEC.md](/C:/Users/Admin/.gemini/antigravity/brain/a0d4d8b2-ecfa-4969-b9ed-bfa8a9c1f820/KITPRO_FLUKE_ULTRA_DETAILED_SPEC.md)

**Coverage**: Entire website from hero to footer  
**Method**: Frame-by-frame analysis with 1-second scroll intervals  
**Screenshots**: 30+ captured (hero_initial, scroll_01-15, bottom_01-15, absolute_bottom_final)

### Key Animations Documented:

#### Hero Section - 4 Simultaneous Animations
1. **Morphing Toggle**:
   - Shape: Pill (200px) → Circle (80px)
   - Position: Moves 60% left
   - Background: Grey → Black
   - Duration: Over 0-20% scroll progress

2. **Rotating Asterisk**:
   - Continuous 360° rotation (3s per loop)
   - NEVER stops rotating
   - Color inverts: Black → White as toggle morphs
   
3. **Three Image Widgets**:
   - Flower, Phones, Headphones scroll up at different speeds
   - Start from 120vh, 130vh, 140vh respectively
   - Opacity fades in: 0 → 1
   
4. **Section Blend**:
  - Headphones widget extends into next section
   - Border-radius morphs: 32px all → 32px 32px 0 0
   - Border color darkens to match next section
   - Padding-bottom extends: 40px → 80px

#### Grey Section - Timed Animation Sequence
- Three widgets positioned AFTER "We" text
- **Widget Fade-Out**: 
  - Timed (6 seconds), NOT scroll-triggered
  - Borders blend with background color
  - Opacity: 1.0 → 0.0 over 2 seconds
  - Flower fades first, headphones last (staggered)

- **Arrow Animation** (Critical):
  - Moves left → right (80px → 120px)
  - Scales: 1.0 → 1.4 → 2.2
  - **Glow effect** at peak: box-shadow 0 → 30px rgba(252,123,6,0.8)
  - **Glows OUT**: opacity 1 → 0 while still growing
  - Loops 3-4 times total
  - Color transitions: Orange (#FC7B06) → Grey (#888)
  - Duration: 2s per loop

#### Red Parallax Section - "Inward" Animation
- **Parallax scrolling**: Backgrounds at different scroll speeds (0.7x, 0.9x, 1.0x)
- **"Inward" text animation**:
  - Scale: 0.95 → 1.0
  - Letter-spacing: -0.01em → 0em
  - Y-position: +30px → 0
  - Creates "tightening" visual effect
- Background transition: White → Red (#E63946)
- Text color inversion: Black → White

#### Remaining Sections
- Standard scroll-triggered fade + slide
- Stagger: 0.08-0.1s between elements
- Duration: 0.9-1.2s
- Easing: easeOutExpo `[0.16, 1, 0.3, 1]`

---

## 2. Alture - 3 SPECIFIC EFFECTS 🎬

**Spec Document**: [ALTURE_SPECIFIC_SECTIONS_SPEC.md](/C:/Users/Admin/.gemini/antigravity/brain/a0d4d8b2-ecfa-4969-b9ed-bfa8a9c1f820/ALTURE_SPECIFIC_SECTIONS_SPEC.md)

**Coverage**: Loading Curtain, Footer Lines, Showreel Hover  
**Screenshots**: 5 captured (curtain_01, curtain_02, footer_lines_01, showreel_before, showreel_hover)

### Effect 1: Loading Curtain
- Two panels (left & right) split vertically
- Background: #0A0A0B (jet black)
- Animation:
  - Left: translateX(0%) → translateX(-100%)
  - Right: translateX(0%) → translateX(100%)
- Duration: 1.5s
- Easing: cubic-bezier(0.76, 0, 0.24, 1) (easeInOutExpo)
- Triggers immediately on page load

### Effect 2: Footer Lines (Thick → Thin)
- 4 horizontal lines:
  - 10px → 6px → 3px → 1px (progressive thinning)
- Color: #FC7B06 (brand orange)
- Animation: Width 0% → 100%
- Stagger: 0.1s between lines
- Duration: 0.8s per line
- Easing: cubic-bezier(0.16, 1, 0.3, 1) (easeOutExpo)
- Scroll-triggered at 50% viewport

### Effect 3: Showreel Hover
- **Simultaneous effects**:
  - Scale: 1.0 → 1.05
  - Overlay opacity: 0.4 → 0.1 (reveals video)
  - Border glow: 0 0 0px → 0 0 20px rgba(252,123,6,0.4)
  - Text letter-spacing: 0em → 0.05em
- Duration: 0.7s
- Easing: cubic-bezier(0.16, 1, 0.3, 1) (easeOutExpo)
- Premium, smooth feel

---

## 3. NexoStudio - 2 CARD SECTIONS 🃏

**Spec Document**: [NEXOSTUDIO_SPECIFIC_SECTIONS_SPEC.md](/C:/Users/Admin/.gemini/antigravity/brain/a0d4d8b2-ecfa-4969-b9ed-bfa8a9c1f820/NEXOSTUDIO_SPECIFIC_SECTIONS_SPEC.md)

**Coverage**: "WHO WE HELP" Cards, "Ready to Start Your Project" Cards  
**Screenshots**: 8 captured (nexo_who_we_help_before, nexo_help_01-03, nexo_ready_before, nexo_ready_01-04)

### Section 1: "WHO WE HELP" Cards
- **Scroll-triggered grid animation**:
  - Opacity: 0 → 1
  - Y-position: +60px → 0
  - Scale: 0.95 → 1.0
  - Stagger: 0.1s between cards
  - Duration: 1.0s per card
  - Viewport trigger: 30%

- **Hover effect**:
  - Lift: translateY(-8px)
  - Border: rgba(255,255,255,0.1) → rgba(252,123,6,0.5)
  - Shadow: 0 → 0 12px 40px rgba(252,123,6,0.15)
  - Duration: 0.4s

### Section 2: "Ready to Start Your Project"
- **Cascading 3-card reveal**:
  - Opacity: 0 → 1
  - Y-position: +80px → 0
  - Scale: 0.9 → 1.0
  - Rotation: -2deg → 0deg (tilt correction)
  - Duration: 1.2s per card
  - Stagger: 0.15s between cards

- **Internal element sequencing** (within each card):
  - Number badge: +0.2s delay, scale 0.5 → 1.0
  - Title: +0.3s delay, opacity + Y-translate
  - CTA button: +0.5s delay, opacity + Y-translate
  - Creates layered, premium reveal

---

## Recordings & Visual References

### Kitpro Fluke
- Part 1 (Hero → Red): `kitpro_complete_scroll_1764064492995.webp`
- Part 2 (Bottom → Footer): `kitpro_bottom_sections_1764064707973.webp`

### Alture
- Effects Recording: `alture_specific_effects_1764069784380.webp`
- Curtain: `alture_curtain_01/02_*.png`
- Footer Lines: `alture_footer_lines_01_*.png`
- Showreel: `alture_showreel_before/hover_*.png`

### NexoStudio
- Sections Recording: `nexo_sections_1764069536022.webp`
- WHO WE HELP: `nexo_help_01-03_*.png`
- Ready to Start: `nexo_ready_01-04_*.png`

---

## Implementation Requirements

### Technical Stack
- **Framework**: Next.js 14+ (App Router)
- **Animation**: Framer Motion
- **Styling**: Vanilla CSS / CSS Modules
- **Language**: TypeScript

### Key Animation Patterns

#### Scroll-Linked (useScroll + useTransform)
- Kitpro hero animations
- Kitpro red parallax section
- Used when animation tied to scroll position

#### Scroll-Triggered (whileInView)
- All card entrance animations
- Most text fade-ins
- Used when animation triggers once on viewport entry

#### Time-Based (setTimeout/delays)
- Kitpro grey section widget fade-out
- Kitpro arrow pulse/glow animation
- NexoStudio internal element sequencing
- Used when timing is independent of scroll

### Premium Easing Functions
- **easeOutExpo**: `[0.16, 1, 0.3, 1]` - Most animations
- **easeInOutExpo**: `[0.76, 0, 0.24, 1]` - Curtain reveal
- Creates smooth deceleration, professional feel

### Animation Timing Philosophy
- Longer durations = more premium (1.0-1.2s vs 0.6-0.8s)
- Generous staggers = polished feel (0.1-0.15s)
- Never rush - smooth & elegant over fast
- 60fps performance required

---

## Main Development Guide

**Master Document**: [COMPLETE_DEVELOPMENT_GUIDE.md](/C:/Users/Admin/.gemini/antigravity/brain/a0d4d8b2-ecfa-4969-b9ed-bfa8a9c1f820/COMPLETE_DEVELOPMENT_GUIDE.md)

This comprehensive guide includes:
- All reference website analyses
- NeoScale brand identity & requirements
- Who We Are section specifications (with current issues)
- Technical stack requirements
- Complete implementation checklist
- Critical success factors

---

## Critical Notes for Development Team

### Kitpro - Most Complex
The hero section has **4 simultaneous animations** that must be perfectly synchronized:
1. Toggle morphing (scroll-linked)
2. Asterisk rotating (continuous, never stops)
3. Three widgets scrolling up (different speeds)
4. Headphones blending into next section (border/radius morph)

The grey section uses **time-based animations**, not scroll-triggered. This is critical for the widget fade and arrow pulse sequence.

### Alture - Only 3 Effects
Do NOT implement the entire Alture website. Only these 3 specific effects:
1. Loading curtain (split-panel reveal)
2. Footer lines (thick→thin progression)
3. Showreel hover (multi-property smooth hover)

### NexoStudio - Only 2 Sections
Do NOT implement the entire NexoStudio website. Only these 2 card sections:
1. "WHO WE HELP" cards (grid with stagger)
2. "Ready to Start Your Project" (cascading 3-card with internal sequencing)

---

## Success Criteria

✅ **Pixel-Perfect Visual Match**: 1:1 replication of all visual properties  
✅ **Exact Timing**: All durations, delays, staggers match specifications  
✅ **Correct Easing**: Use specified cubic-bezier curves  
✅ **Smooth Performance**: 60fps on all animations  
✅ **Proper Triggers**: Scroll-linked vs scroll-triggered vs time-based  
✅ **Complete Implementation**: All code examples can be used directly

---

## Next Steps

1. ✅ Review all 3 detailed specification documents
2. ✅ Study all screenshots and recordings
3. ✅ Set up Next.js project with Framer Motion
4. ⏭️ Implement Kitpro hero section first (most complex)
5. ⏭️ Test each animation individually before combining
6. ⏭️ Verify 60fps performance
7. ⏭️ Build remaining sections

**All specifications are now complete and ready for implementation!**
