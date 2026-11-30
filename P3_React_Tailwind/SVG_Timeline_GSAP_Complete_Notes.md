# Complete React Timeline & GSAP SVG Animation Guide

Yeh document pooray **SVG Curved Timeline**, **Flexbox Card & Dot Positioning**, aur **GSAP ScrollTrigger (`stroke-dasharray` / `stroke-dashoffset` + Glowing Nodes)** ka complete technical breakdown aur reusable code reference hai.

---

## 1. SVG Structure & `viewBox` Coordinate System

```jsx
<svg
  className="timeline-svg"
  viewBox="0 0 100 600"
  preserveAspectRatio="none"
>
  <path
    className="timeline-path-bg"
    d="M50 0 C 50 70, 15 90, 50 150 S 85 230, 50 300 S 15 390, 50 450 S 85 530, 50 600"
  />
  <path
    ref={progressPathRef}
    className="timeline-path-progress"
    d="M50 0 C 50 70, 15 90, 50 150 S 85 230, 50 300 S 15 390, 50 450 S 85 530, 50 600"
  />
</svg>
```

### Key Properties
- **`viewBox="0 0 100 600"`**:
  - `0 0`: Top-left origin.
  - `100`: Width (`x` axis `0` se `100` tak; `x = 50` exact horizontal center hai).
  - `600`: Height (`y` axis `0` se `600` tak).
- **`preserveAspectRatio="none"`**: SVG ko container ki actual height aur width ke mutabiq stretch hone deta hai bina aspect ratio lock kiye.
- **Two Layered Paths**:
  1. `.timeline-path-bg`: Dim base track (`rgba(255, 255, 255, 0.15)`).
  2. `.timeline-path-progress`: Bright glowing beam jo scroll ke saath draw hoti hai.

---

## 2. SVG `<path d="...">` Commands Breakdown

Har pair `(x, y)` coordinate hai (`x` = left-to-right, `y` = top-to-bottom):

| Command | Coordinates | Kya Karta Hai |
| :--- | :--- | :--- |
| **`M 50 0`** | `(50, 0)` | **Move To**: Pencil ko top-center par rakhta hai (starting point). |
| **`C 50 70, 15 90, 50 150`** | Control 1 `(50,70)`, Control 2 `(15,90)`, End `(50,150)` | **Cubic Bezier Curve**: Line ko left (`x=15`) ki taraf curve karke wapas center `(50, 150)` par lata hai. |
| **`S 85 230, 50 300`** | Control `(85,230)`, End `(50,300)` | **Smooth Curve**: Pichle curve ko smoothly right (`x=85`) ki taraf mod kar center `(50, 300)` par lata hai. |
| **`S 15 390, 50 450`** | Control `(15,390)`, End `(50,450)` | Smoothly left (`x=15`) bend karke center `(50, 450)` par lata hai. |
| **`S 85 530, 50 600`** | Control `(85,530)`, End `(50,600)` | Smoothly right (`x=85`) bend karke bottom-center `(50, 600)` par khatam karta hai. |

> **Important Syntax Rule:** `S` command ko hamesha **do coordinate pairs** chahiye hotay hain (`S controlX controlY, endX endY`). Agar sirf ek pair likha jaye (e.g. `S 10 700`), to command incomplete hone ki wajah se path draw nahi hota.

---

## 3. CSS Layout: Cards & Dots Alignment

SVG khud cards ko position nahi karta; `.timeline` container ke andar **Flexbox** aur **50% width splits** cards aur dots ko center axis (`50%`) par align karte hain.

```css
.timeline {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 90px;
}

.timeline-svg {
  position: absolute;
  top: 0;
  left: 50%;
  transform: translateX(-50%);
  width: 100px;
  height: 100%;
  pointer-events: none;
}

.timeline-path-bg {
  fill: none;
  stroke: rgba(255, 255, 255, 0.15);
  stroke-width: 0.8;
  vector-effect: non-scaling-stroke;
}

.timeline-path-progress {
  fill: none;
  stroke: #ffffff;
  stroke-width: 1.5;
  vector-effect: non-scaling-stroke;
  filter: drop-shadow(0 0 6px rgba(255, 255, 255, 0.8));
}

/* 50% Half-Width Split */
.timeline-item {
  position: relative;
  width: 50%;
  display: flex;
}

.timeline-item.left {
  align-self: flex-start;
  justify-content: flex-end;
  padding-right: 65px;
}

.timeline-item.right {
  align-self: flex-end;
  justify-content: flex-start;
  padding-left: 65px;
}

/* Milestone Dot Centered on 50% Axis */
.timeline-dot {
  position: absolute;
  top: 35px;
  width: 13px;
  height: 13px;
  border-radius: 50%;
  background-color: #777777;
  z-index: 2;
}

/* 13px / 2 = 6.5px offset centers the dot on the 50% line */
.timeline-item.left .timeline-dot {
  right: -6.5px;
}

.timeline-item.right .timeline-dot {
  left: -6.5px;
}

/* Responsive Mobile View */
@media (max-width: 768px) {
  .timeline {
    padding-left: 35px;
  }

  .timeline-svg {
    left: 0;
    transform: none;
    width: 35px;
  }

  .timeline-item,
  .timeline-item.left,
  .timeline-item.right {
    width: 100%;
    align-self: flex-start;
    justify-content: flex-start;
    padding-left: 25px;
    padding-right: 0;
  }

  .timeline-item.left .timeline-dot,
  .timeline-item.right .timeline-dot {
    left: -24px;
    right: auto;
  }
}
```

---

## 4. `stroke-dasharray` & `stroke-dashoffset` Mechanics

Ise **Train & Tunnel** mental model se samjhein:

1. **`stroke-dasharray`**:
   - Solid SVG line ko dashes aur gaps mein todta hai.
   - Jab `strokeDasharray = pathLength` (e.g., `1000`) set karte hain, to poori line **1000px ka ek single dash** aur uske baad **1000px ka gap** ban jati hai.
2. **`stroke-dashoffset`**:
   - Dash ko path ke starting point se kitna aage/peeche khiskana hai, yeh control karta hai.
   - **`dashoffset = pathLength` (`1000`)**: Poora dash path se bahar shift hai → **0% visible** (hidden).
   - **`dashoffset = pathLength / 2` (`500`)**: Aadha dash path par aa gaya → **50% visible**.
   - **`dashoffset = 0`**: Koi shift nahi bacha → **100% visible** (fully drawn).

---

## 5. Complete React + GSAP ScrollTrigger Implementation

Is setup mein 3 animations ek saath clean aur modular tareeqay se kaam karti hain:
1. **SVG Path Draw** (`scrub: true` ke saath scroll progress par line draw/erase hoti hai).
2. **Card Reveal** (har card smooth fade + slide ke saath appear hota hai).
3. **Glowing Milestone Nodes** (har `.timeline-dot` dim grey se bright white glow mein transform hota hai).

```jsx
import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./Timeline.css";

gsap.registerPlugin(ScrollTrigger);

const milestones = [
  {
    year: "2024",
    title: "Foundations & Core Programming",
    description: "Started building core problem-solving skills, C++, and web fundamentals.",
    side: "left",
  },
  {
    year: "2025",
    title: "Full-Stack Web & APIs",
    description: "Built React frontends, Node/Express REST APIs, and database architectures.",
    side: "right",
  },
  {
    year: "2026",
    title: "AI, Machine Learning & Security",
    description: "Focused on neural networks, PyTorch pipelines, and system-level security.",
    side: "left",
  },
];

export default function JourneyTimeline() {
  const sectionRef = useRef(null);
  const progressPathRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const path = progressPathRef.current;

      // 1. SVG Curved Path Draw Animation
      if (path) {
        const length = path.getTotalLength();

        gsap.set(path, {
          strokeDasharray: length,
          strokeDashoffset: length,
        });

        gsap.to(path, {
          strokeDashoffset: 0,
          ease: "none",
          scrollTrigger: {
            trigger: ".timeline",
            start: "top 75%",
            end: "bottom 75%",
            scrub: true,
          },
        });
      }

      // 2. Individual Cards & Glowing Nodes Animation
      const items = gsap.utils.toArray(".timeline-item");

      items.forEach((item) => {
        const card = item.querySelector(".timeline-card");
        const dot = item.querySelector(".timeline-dot");

        // Card Reveal
        gsap.from(card, {
          opacity: 0,
          y: 35,
          duration: 0.7,
          ease: "power2.out",
          scrollTrigger: {
            trigger: item,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        });

        // Glowing Milestone Node
        gsap.fromTo(
          dot,
          {
            scale: 0.7,
            backgroundColor: "#777777",
            boxShadow: "0 0 0px rgba(255, 255, 255, 0)",
          },
          {
            scale: 1.3,
            backgroundColor: "#ffffff",
            boxShadow: "0 0 18px rgba(255, 255, 255, 0.9)",
            duration: 0.7,
            ease: "power2.out",
            scrollTrigger: {
              trigger: item,
              start: "top 85%",
              toggleActions: "play none none reverse",
            },
          }
        );
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section ref={sectionRef} className="journey-section">
      <div className="timeline">
        <svg
          className="timeline-svg"
          viewBox="0 0 100 600"
          preserveAspectRatio="none"
        >
          <path
            className="timeline-path-bg"
            d="M50 0 C 50 70, 15 90, 50 150 S 85 230, 50 300 S 15 390, 50 450 S 85 530, 50 600"
          />
          <path
            ref={progressPathRef}
            className="timeline-path-progress"
            d="M50 0 C 50 70, 15 90, 50 150 S 85 230, 50 300 S 15 390, 50 450 S 85 530, 50 600"
          />
        </svg>

        {milestones.map((item, idx) => (
          <div key={idx} className={`timeline-item ${item.side}`}>
            <div className="timeline-dot" />
            <div className="timeline-card">
              <span className="timeline-year">{item.year}</span>
              <h3>{item.title}</h3>
              <p>{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
```

---

## 6. Section Architecture Rules (Clean Separation)
- **Journey Section**: Sirf curved SVG timeline, scroll-progress beam, glowing milestone nodes, aur card reveals — koi floating stars ya extra background clutter nahi.
- **Hero Section**: Main galaxy starfield / particle animations.
- **Projects / Contact**: Clean cards aur subtle hover effects.
