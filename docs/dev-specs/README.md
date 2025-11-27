# NeoScale Development Specifications

**Complete documentation package for pixel-perfect implementation**

---

## 🚀 **QUICK START - 3 Steps**

### 1️⃣ **Copy This Prompt**
👉 **[PROMPT.md](./PROMPT.md)** - Copy-paste this entire file to your AI assistant (Claude, Cursor, ChatGPT, etc.)

### 2️⃣ **Read Development Brief**
👉 **[DEVELOPMENT_BRIEF.md](./DEVELOPMENT_BRIEF.md)** - Comprehensive guidelines with creative freedom

### 3️⃣ **Study Detailed Specs**
👉 **[START_HERE_COMPLETE_GUIDE.md](./START_HERE_COMPLETE_GUIDE.md)** - Master blueprint with everything

---

## 📦 **Complete Package Contents**

```
/docs/dev-specs/
├── 📖 README.md                    (This file)
├── 🎯 PROMPT.md                    (Copy-paste for AI assistants) ⭐ NEW!
├── 📋 DEVELOPMENT_BRIEF.md         (Creative freedom & guidelines) ⭐ NEW!
├── 📄 START_HERE_COMPLETE_GUIDE.md (Master blueprint - 19KB)
├── 📄 ANIMATION_SUMMARY.md         (Quick overview - 10KB)
│
├── /animations/
│   ├── 📄 KITPRO_FULL_SITE.md     (Entire site - 22KB) ⭐ CRITICAL
│   ├── 📄 ALTURE_3_EFFECTS.md     (3 effects only - 6KB)
│   └── 📄 NEXOSTUDIO_2_SECTIONS.md (2 card sections - 10KB)
│
└── /recordings/
    ├── 📖 README.md
    ├── 🎥 kitpro_scroll_top.webp           (6.7 MB)
    ├── 🎥 kitpro_scroll_bottom.webp        (7.1 MB)
    ├── 🎥 alture_effects.webp              (11 KB)
    └── 🎥 nexo_card_sections.webp          (11 KB)
```

**Plus in parent `/docs/` folder**:
- `brand_identity.md` - Brand colors, typography, design philosophy
- `company_profile.md` - All website copy and content

---

## 🎯 **What Each File Does**

### **For AI Assistants / Quick Start**:
- **PROMPT.md** 🌟 - Complete prompt to copy-paste into AI coding assistants
- **DEVELOPMENT_BRIEF.md** 🌟 - Full creative freedom, responsive requirements, multi-page structure

### **For Detailed Implementation**:
- **START_HERE_COMPLETE_GUIDE.md** - Master blueprint, current issues, technical stack
- **ANIMATION_SUMMARY.md** - High-level overview, links to all specs

### **For Specific Animations**:
- **KITPRO_FULL_SITE.md** - 4 simultaneous hero animations, grey section timing, red parallax
- **ALTURE_3_EFFECTS.md** - Loading curtain, footer lines, showreel hover
- **NEXOSTUDIO_2_SECTIONS.md** - Card grid animations, cascading reveals

### **For Visual Reference**:
- **recordings/** - WebP video demonstrations of all animations

---

## 🎨 **Key Requirements**

✅ **Multi-page website** (Home, About, Services, Work, Contact, +more)  
✅ **Home page pixel-perfect** to specifications  
✅ **Full responsive design** (mobile 375px → desktop 1441px+)  
✅ **60fps animations** on all devices  
✅ **Creative freedom** for enhancements and additional pages  
✅ **Lighthouse 90+** on all metrics  

---

## 🏠 **Home Page Priority Sections**

Build these IN ORDER:

1. ✅ Loading Screen (specs provided)
2. ✅ Hero Section (creative interpretation)
3. ✅ Kitpro-inspired animations (4 simultaneous)
4. ✅ Who We Are (exact specs)
5. ✅ Alture effects (3 specific)
6. ✅ NexoStudio cards (2 sections)
7. ✅ Footer (with lines animation)

**Plus**: Add your own creative sections!

---

## 📱 **Responsive Requirements**

- **Mobile**: 375px - 767px (touch-friendly, simplified animations)
- **Tablet**: 768px - 1024px (portrait & landscape)
- **Desktop**: 1025px - 1440px (full animations)
- **Large Desktop**: 1441px+ (enhanced effects)

**Must**:
- Stack properly on mobile
- Smooth transitions between breakpoints
- Touch-friendly interactions
- Respect `prefers-reduced-motion`

---

## 🎬 **Animation Guidelines**

**Timing**:
- Entrance: 1.0-1.2s
- Interactions: 0.6-0.8s
- Micro: 0.3-0.4s

**Easing**:
- easeOutExpo: `[0.16, 1, 0.3, 1]`
- easeInOutExpo: `[0.76, 0, 0.24, 1]`

**Performance**:
- 60fps required
- GPU-accelerated (`transform` + `opacity` only)
- Test on low-end devices

---

## 🛠️ **Technical Stack**

- **Framework**: Next.js 14+ (App Router)
- **Animation**: Framer Motion
- **Styling**: Vanilla CSS / CSS Modules (NO Tailwind)
- **Language**: TypeScript
- **Font**: Space Grotesk

---

## ⚠️ **Important Notes**

1. **Kitpro** = Replicate ENTIRE website
2. **Alture** = Only 3 effects (NOT whole site)
3. **NexoStudio** = Only 2 sections (NOT whole site)
4. All code examples are production-ready
5. Creative freedom for enhancements encouraged!

---

## 💡 **For Your Development Team**

**Share**:
1. This entire `/dev-specs` folder
2. Start with `PROMPT.md` or `DEVELOPMENT_BRIEF.md`
3. Use `START_HERE_COMPLETE_GUIDE.md` for detailed specs

**Tell them**:
> "Build the home page pixel-perfect to specs, then unleash your creativity for other pages. Be responsive, be smooth, be premium. You have full freedom to add animations, effects, and features as long as it stays on-brand."

---

## ✅ **Success Criteria**

Before shipping:

1. ✅ User says "WOW" within 3 seconds
2. ✅ Home page matches specifications exactly
3. ✅ All animations 60fps smooth
4. ✅ Fully responsive on ALL devices
5. ✅ Lighthouse score 90+ (all metrics)
6. ✅ No console errors
7. ✅ Accessible (WCAG 2.1 AA)
8. ✅ Cross-browser compatible

---

## 🚀 **You're Ready!**

Everything needed:
- ✅ 10 documentation files (~70KB)
- ✅ 4 video recordings (~14MB)
- ✅ Complete Framer Motion code
- ✅ Brand guidelines
- ✅ All website content
- ✅ Creative freedom to enhance

**Now build something EXCEPTIONAL!** 🔥


---

## ⚠️ Important Notes

1. **Kitpro** = Replicate ENTIRE website (hero to footer)
2. **Alture** = Only 3 effects, NOT the whole site
3. **NexoStudio** = Only 2 card sections, NOT the whole site
4. All specs include production-ready Framer Motion + TypeScript code
5. All screenshots and recordings are embedded in the documents

---

## 🛠️ Technical Stack

- **Framework**: Next.js 14+ (App Router)
- **Animation**: Framer Motion
- **Styling**: Vanilla CSS / CSS Modules (NO Tailwind)
- **Language**: TypeScript
- **Performance**: 60fps required

---

## 📐 Animation Philosophy

- **Longer durations** = more premium (1.0-1.2s vs 0.6-0.8s)
- **Generous staggers** = polished feel (0.1-0.15s between elements)
- **Premium easing**: easeOutExpo `[0.16, 1, 0.3, 1]`
- **Smooth & elegant** over fast & rushed

---

## ✅ Success Criteria

- ✅ Pixel-perfect visual match to references
- ✅ Exact timing (durations, delays, staggers)
- ✅ Correct easing curves
- ✅ Smooth 60fps performance
- ✅ Proper animation triggers (scroll-linked vs scroll-triggered vs time-based)

---

## 🚀 Implementation Order

1. **Foundation** (Next.js setup, fonts, colors)
2. **Kitpro Hero** (most complex - validate approach here)
3. **Kitpro Remaining Sections**
4. **Alture 3 Effects**
5. **NexoStudio 2 Sections**
6. **NeoScale Custom Sections**

---

## 📞 Questions?

All specifications are complete with:
- Frame-by-frame analysis
- Exact timing values
- Complete implementation code
- Visual references (screenshots + recordings)

**Everything your team needs is in these documents!** 🎯
