# NexoStudio - Specific Sections Animation Specification
## 2 Card Animation Sections

**Website**: https://nexostudio.webflow.io/  
**Sections Documented**: "WHO WE HELP" Cards, "Ready to Start Your Project" Cards

---

## SECTION 1: "WHO WE HELP" Cards

### Initial State

![Who We Help Before](/C:/Users/Admin/.gemini/antigravity/brain/a0d4d8b2-ecfa-4969-b9ed-bfa8a9c1f820/nexo_who_we_help_before_1764069656440.png)

**Layout**:
- Grid of service cards (3-4 cards)
- Each card has: Icon, Title, Description
- Dark background (#0A0A0B or similar)
- Cards have subtle borders

### Animation Sequence

![Who We Help Scroll 1](/C:/Users/Admin/.gemini/antigravity/brain/a0d4d8b2-ecfa-4969-b9ed-bfa8a9c1f820/nexo_help_01_1764069664341.png)

![Who We Help Scroll 2](/C:/Users/Admin/.gemini/antigravity/brain/a0d4d8b2-ecfa-4969-b9ed-bfa8a9c1f820/nexo_help_02_1764069672019.png)

**Scroll-Triggered Animation**:

**Each Card**:
1. **Initial**:
   - Opacity: 0
   - Y-position: +60px (below)
   - Scale: 0.95

2. **Animated**:
   - Opacity: 0 → 1
   - Y-position: +60px → 0
   - Scale: 0.95 → 1.0

3. **Stagger**:
   - Delay: 0.1s between cards
   - Left to right, top to bottom order

4. **Timing**:
   - Duration: 1.0s per card
   - Easing: cubic-bezier(0.16, 1, 0.3, 1) (easeOutExpo)
   - Viewport trigger: 30% visible

**Hover Effect** (Per Card):
- Border color: rgba(255,255,255,0.1) → rgba(252,123,6,0.5)
- Transform: translateY(0) → translateY(-8px) (lift up)
- Box-shadow: 0 0 0px → 0 12px 40px rgba(252,123,6,0.15)
- Duration: 0.4s
- Easing: ease-out

### Implementation

```typescript
export function WhoWeHelpCards() {
  const cards = [
    {
      icon: "🚀",
      title: "Startups",
      description: "From MVP to market leader, we scale with you"
    },
    {
      icon: "🏢",
      title: "Enterprises",
      description: "Transform legacy systems into modern platforms"
    },
    {
      icon: "💡",
      title: "Agencies",
      description: "White-label solutions that exceed expectations"
    }
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const cardVariants = {
    hidden: {
      opacity: 0,
      y: 60,
      scale: 0.95
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1.0,
      transition: {
        duration: 1.0,
        ease: [0.16, 1, 0.3, 1]
      }
    }
  };

  return (
    <motion.div
      className="who-we-help-grid"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.3 }}
      variants={containerVariants}
    >
      {cards.map((card, index) => (
        <motion.div
          key={index}
          className="help-card"
          variants={cardVariants}
          whileHover={{
            y: -8,
            borderColor: "rgba(252,123,6,0.5)",
            boxShadow: "0 12px 40px rgba(252,123,6,0.15)"
          }}
          transition={{ duration: 0.4, ease: "easeOut" }}
        >
          <div className="card-icon">{card.icon}</div>
          <h3>{card.title}</h3>
          <p>{card.description}</p>
        </motion.div>
      ))}
    </motion.div>
  );
}
```

**CSS Styles**:
```css
.who-we-help-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  gap: 32px;
  padding: 80px 0;
}

.help-card {
  background: linear-gradient(135deg, rgba(255,255,255,0.05) 0%, rgba(255,255,255,0.02) 100%);
  border: 1px solid rgba(255,255,255,0.1);
  border-radius: 16px;
  padding: 40px 32px;
  cursor: pointer;
  transition: all 0.4s ease-out;
}

.card-icon {
  font-size: 48px;
  margin-bottom: 24px;
}

.help-card h3 {
  font-size: 24px;
  font-weight: 700;
  color: #FFF;
  margin-bottom: 16px;
}

.help-card p {
  font-size: 16px;
  color: rgba(255,255,255,0.7);
  line-height: 1.6;
}
```

---

## SECTION 2: "Ready to Start Your Project" 3-Card Animation

### Initial State

![Ready Before](/C:/Users/Admin/.gemini/antigravity/brain/a0d4d8b2-ecfa-4969-b9ed-bfa8a9c1f820/nexo_ready_before_1764069684942.png)

**Layout**:
- 3 large cards in a row (or stacked on mobile)
- Each card: Number badge, Title, CTA button
- Premium gradient backgrounds
- Distinct visual hierarchy

### Animation Sequence

![Ready Scroll 1](/C:/Users/Admin/.gemini/antigravity/brain/a0d4d8b2-ecfa-4969-b9ed-bfa8a9c1f820/nexo_ready_01_1764069692583.png)

![Ready Scroll 2](/C:/Users/Admin/.gemini/antigravity/brain/a0d4d8b2-ecfa-4969-b9ed-bfa8a9c1f820/nexo_ready_02_1764069700086.png)

**Scroll-Triggered Animation**:

**Sequence** (Cards appear one by one):

**Card 1** (Delay: 0s):
- Opacity: 0 → 1
- Y-position: +80px → 0
- Scale: 0.9 → 1.0
- Rotation: -2deg → 0deg (subtle tilt correction)
- Duration: 1.2s

**Card 2** (Delay: 0.15s):
- Same animation as Card 1
- Slightly later start

**Card 3** (Delay: 0.3s):
- Same animation as Card 1
- Latest start

**Overall Effect**:
- Cascading reveal
- Each card "settles" into place
- Premium, weighty feel

**Individual Elements** (Within each card):
1. **Number Badge**:
   - Opacity: 0 → 1
   - Scale: 0.5 → 1.0
   - Delay: +0.2s after card starts
   - Duration: 0.8s

2. **Title**:
   - Opacity: 0 → 1
   - Y-position: +20px → 0
   - Delay: +0.3s after card starts
   - Duration: 0.9s

3. **CTA Button**:
   - Opacity: 0 → 1
   - Y-position: +20px → 0
   - Delay: +0.5s after card starts
   - Duration: 0.7s

**Timing**:
- Total sequence: ~2.5s (all cards fully visible)
- Easing: cubic-bezier(0.16, 1, 0.3, 1) (easeOutExpo)
- Viewport trigger: 25% visible

### Implementation

```typescript
export function ReadyToStartCards() {
  const cards = [
    {
      number: "01",
      title: "Book a Discovery Call",
      description: "Let's discuss your vision and goals",
      cta: "Schedule Now"
    },
    {
      number: "02",
      title: "Get Your Custom Roadmap",
      description: "Receive a tailored strategy for success",
      cta: "View Process"
    },
    {
      number: "03",
      title: "Launch & Scale",
      description: "Watch your product come to life",
      cta: "Start Building"
    }
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15
      }
    }
  };

  const cardVariants = {
    hidden: {
      opacity: 0,
      y: 80,
      scale: 0.9,
      rotate: -2
    },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1.0,
      rotate: 0,
      transition: {
        duration: 1.2,
        ease: [0.16, 1, 0.3, 1]
      }
    }
  };

  const badgeVariants = {
    hidden: { opacity: 0, scale: 0.5 },
    visible: {
      opacity: 1,
      scale: 1.0,
      transition: { duration: 0.8, delay: 0.2 }
    }
  };

  const textVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: (delay: number) => ({
      opacity: 1,
      y: 0,
      transition: { duration: 0.9, delay }
    })
  };

  return (
    <motion.div
      className="ready-cards-container"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.25 }}
      variants={containerVariants}
    >
      {cards.map((card, index) => (
        <motion.div
          key={index}
          className="ready-card"
          variants={cardVariants}
        >
          <motion.div
            className="card-number"
            variants={badgeVariants}
          >
            {card.number}
          </motion.div>

          <motion.h3
            custom={0.3}
            variants={textVariants}
          >
            {card.title}
          </motion.h3>

          <motion.p
            custom={0.4}
            variants={textVariants}
          >
            {card.description}
          </motion.p>

          <motion.button
            className="cta-button"
            custom={0.5}
            variants={textVariants}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
          >
            {card.cta}
          </motion.button>
        </motion.div>
      ))}
    </motion.div>
  );
}
```

**CSS Styles**:
```css
.ready-cards-container {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 40px;
  padding: 100px 0;
}

.ready-card {
  background: linear-gradient(135deg, 
    rgba(252,123,6,0.1) 0%, 
    rgba(252,123,6,0.05) 100%
  );
  border: 2px solid rgba(252,123,6,0.2);
  border-radius: 24px;
  padding: 48px 40px;
  position: relative;
  overflow: hidden;
}

.card-number {
  font-size: 72px;
  font-weight: 900;
  color: rgba(252,123,6,0.3);
  line-height: 1;
  margin-bottom: 24px;
}

.ready-card h3 {
  font-size: 28px;
  font-weight: 700;
  color: #FFF;
  margin-bottom: 16px;
}

.ready-card p {
  font-size: 18px;
  color: rgba(255,255,255,0.7);
  margin-bottom: 32px;
  line-height: 1.6;
}

.cta-button {
  background: linear-gradient(135deg, #FC7B06 0%, #FF8C1A 100%);
  color: #FFF;
  padding: 16px 32px;
  border-radius: 12px;
  border: none;
  font-size: 16px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
}

.cta-button:hover {
  box-shadow: 0 8px 24px rgba(252,123,6,0.4);
}
```

---

## Summary

**2 Card Animation Systems Documented**:

1. **"WHO WE HELP" Cards**:
   - Grid layout with staggered fade-in
   - Hover lift effect with border glow
   - 0.1s stagger, 1.0s duration per card

2. **"Ready to Start" Cards**:
   - Cascading reveal with rotation correction
   - Internal element sequencing (badge → title → CTA)
   - 0.15s stagger, 1.2s duration per card
   - Premium, weighty animations

Both sections use:
- easeOutExpo easing for smooth, premium feel
- Scroll-triggered animations (whileInView)
- Consistent orange accent (#FC7B06)
- Dark theme with subtle gradients

---

## Recording

![NexoStudio Sections](/C:/Users/Admin/.gemini/antigravity/brain/a0d4d8b2-ecfa-4969-b9ed-bfa8a9c1f820/nexo_sections_1764069536022.webp)
