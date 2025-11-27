# PROMPT FOR AI CODING ASSISTANT / DEVELOPMENT TEAM

Copy and paste this entire prompt to your AI coding assistant (Claude, ChatGPT, Cursor, etc.) or share with your development team:

---

## 🎯 PROJECT SUMMARY

Build an **award-winning, multi-page website for NeoScale** - a creative agency specializing in new age scalability solutions.

**Goal**: Create a visually stunning, extremely dynamic website that makes visitors say "WOW" within 3 seconds.

---

## 📋 REQUIREMENTS

### **Technical Stack**:
- Next.js 14+ (App Router)
- TypeScript
- Framer Motion (animations)
- Vanilla CSS / CSS Modules (NO Tailwind)
- Space Grotesk font

### **Pages to Build**:
- **Home** (primary showcase - pixel-perfect to specs)
- About / Who We Are
- Services / What We Do
- Work / Portfolio
- Contact
- *Add more as you see fit*

### **Must Be**:
- ✅ **Fully responsive** (mobile 375px → large desktop 1441px+)
- ✅ **60fps animations** on all devices
- ✅ **Pixel-perfect** home page matching specifications
- ✅ **Lighthouse 90+** on all metrics
- ✅ **Production-ready** code

---

## 🎨 BRAND IDENTITY

**Colors**:
- Primary: Neon Orange `#fc7b06`
- Secondary: Jet Black `#0A0A0B`
- Background: Off-White `#F5F5F5`

**Typography**: Space Grotesk (all weights)

**Aesthetic**: Cinematic, contrast-heavy, motion-led, premium, modern, confident

**Theme**: Forced light theme (no dark mode)

---

## 📚 COMPLETE DOCUMENTATION PROVIDED

Located in `/docs/dev-specs/`:

1. **START_HERE_COMPLETE_GUIDE.md** - Master blueprint with everything
2. **DEVELOPMENT_BRIEF.md** - This file (creative freedom & guidelines)
3. **animations/KITPRO_FULL_SITE.md** - Complex hero animations (4 simultaneous)
4. **animations/ALTURE_3_EFFECTS.md** - Loading curtain, footer lines, showreel
5. **animations/NEXOSTUDIO_2_SECTIONS.md** - Card animations with staging
6. **recordings/** - Video demonstrations (WebP format)
7. **brand_identity.md** - Full brand guidelines
8. **company_profile.md** - All website content/copy

---

## 🏠 HOME PAGE - REQUIRED SECTIONS

Implement these IN ORDER for home page:

1. **Loading Screen** (specifications provided)
   - Text cycling animation
   - 4.5s hold, 0.6s slide-up exit

2. **Hero Section** (your creative interpretation)
   - Make it EPIC and memorable
   - Use brand colors and Space Grotesk
   - Engaging entrance animation

3. **Kitpro-Inspired Section** (CRITICAL - follow spec exactly)
   - 4 simultaneous scroll-linked animations:
     - Morphing toggle (pill → circle)
     - Rotating asterisk (continuous 360°)
     - 3 scrolling widgets (different speeds)
     - Section blend effect
   - Grey section with timed widget fade-out
   - Arrow pulse/glow animation (left→right, loops 3-4x)
   - Red parallax with "inward" text effect

4. **Who We Are Section** (exact specifications provided)
   - Two large cards with premium gradients
   - Left card: Tab design, split content
   - Right card: Circular notch, floating arrow button
   - TrustedBrand and FloatingVector components

5. **Alture Effects**:
   - Loading curtain (split-panel reveal, 1.5s)
   - Footer lines (thick→thin, staggered 0.1s)
   - Showreel hover (scale + overlay + glow)

6. **NexoStudio Cards**:
   - "WHO WE HELP" grid (staggered entrance, hover lift)
   - "Ready to Start" 3-card cascade (internal sequencing)

7. **Footer** (with animated lines from Alture)

---

## 🎨 CREATIVE FREEDOM

**You have FULL PERMISSION to**:

✅ Add new animations beyond specifications  
✅ Create custom page transitions  
✅ Add micro-interactions (hovers, clicks, etc.)  
✅ Implement parallax effects  
✅ Design unique 404/error pages  
✅ Add cursor effects or custom cursors  
✅ Create additional sections (testimonials, blog, etc.)  
✅ Enhance with glassmorphism, gradients, 3D transforms  
✅ Add features that improve UX (filters, search, etc.)  
✅ Use Three.js or WebGL if it adds value  
✅ Implement your own ideas to make it EXCEPTIONAL  

**ONLY CONSTRAINT**: Home page must match provided specs, stay on-brand, and maintain 60fps performance.

---

## 📱 RESPONSIVE DESIGN

**Must work flawlessly on**:

- **Mobile**: 375px - 767px (touch-friendly, simplified animations)
- **Tablet**: 768px - 1024px (portrait & landscape)
- **Desktop**: 1025px - 1440px (full animation suite)
- **Large Desktop**: 1441px+ (enhanced effects)

**Mobile Considerations**:
- Hamburger menu
- Stack elements vertically
- Larger touch targets (44x44px min)
- Reduce animation complexity for performance
- Respect `prefers-reduced-motion`

---

## 🎬 ANIMATION GUIDELINES

**Premium Timing**:
- Entrance animations: 1.0-1.2s
- Interactions: 0.6-0.8s
- Micro-interactions: 0.3-0.4s

**Easing Curves**:
- easeOutExpo: `cubic-bezier(0.16, 1, 0.3, 1)` (most animations)
- easeInOutExpo: `cubic-bezier(0.76, 0, 0.24, 1)` (page transitions)

**Stagger Effects**:
- 0.08-0.15s between elements
- Use Framer Motion's `staggerChildren`

**Performance**:
- Animate only `transform` and `opacity`
- Use GPU acceleration
- Target 60fps on all devices
- Test on lower-end hardware

---

## 📖 HOW TO USE THE DOCUMENTATION

1. **Start with** `START_HERE_COMPLETE_GUIDE.md`
   - Read the entire document
   - Understand current issues to avoid
   - Note all technical requirements

2. **Study animations**:
   - Watch videos in `/recordings`
   - Read detailed specs in `/animations`
   - Copy implementation code (it's production-ready)

3. **Review brand**:
   - Read `brand_identity.md` for visual guidelines
   - Read `company_profile.md` for all content/copy

4. **Implement**:
   - Set up Next.js project
   - Start with home page sections (in order above)
   - Test responsiveness continuously
   - Validate performance regularly

---

## ✅ SUCCESS CRITERIA

Before considering it "done":

1. ✅ User says "WOW" within 3 seconds
2. ✅ Home page pixel-perfect to specs
3. ✅ All animations 60fps smooth
4. ✅ Fully responsive (mobile → desktop)
5. ✅ Lighthouse score 90+ (all metrics)
6. ✅ No console errors
7. ✅ Clean, maintainable code
8. ✅ Proper TypeScript types
9. ✅ Accessible (WCAG 2.1 Level AA)
10. ✅ Cross-browser compatible

---

## 🚀 GET STARTED

```bash
# 1. Set up Next.js project
npx create-next-app@latest neoscale --typescript --app --no-tailwind

# 2. Install dependencies
npm install framer-motion

# 3. Set up fonts (Space Grotesk via next/font/google)

# 4. Start implementing sections from home page
```

---

## 💡 PHILOSOPHY

**"Premium over fast"**  
**"Smooth over snappy"**  
**"Responsive is non-negotiable"**  
**"Performance matters"**  
**"Add your signature"**

Create something that:
- Makes the competition jealous
- Wins design awards
- Users screenshot and share
- You're proud to showcase in your portfolio

---

## 🎯 FINAL NOTES

- All specifications are complete and comprehensive
- All code examples are production-ready
- All videos show exact animations
- You have FULL creative freedom to enhance
- Goal: Build an award-winning, memorable experience

**Now go create something EXCEPTIONAL!** 🔥

---

## 📞 NEED HELP?

All documentation is in `/docs/dev-specs/`:
- Detailed specs with exact values
- Complete Framer Motion code
- Video demonstrations
- Brand guidelines
- All content

**Everything you need is provided. No excuses. Just build.** 🚀
