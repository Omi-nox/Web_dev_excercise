# REACT NOTES V.2
## Gsap Setup:
|Package	| Purpose|
|:---|:---|
gsap|	Main animation engine|
@gsap/react	|React components mein GSAP safely use karna|

Step 1 :
```jsx
npm install gsap @gsap/react
```
Step 2 — GSAP imports samjho
Aage hum components mein ye imports use karenge:
```jsx
import { useRef } from "react";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);
```
Abhi inhein apne har component mein paste mat karna. Main tumhein proper reusable setup karwaunga.
|Animation|	Performance|
|:---|:---|
|Fade in / fade out|	Light|
|Slide up / down|	Light|
|Stagger animation|	Light|
|ScrollTrigger|	Efficient when optimized|
|Continuous blur / large shadows|	Can be expensive|
|Hundreds of animated elements	|Avoid|

**Step 1 — Imports add karo**
Apny existing imports mein ye add karo:
```jsx
import { useRef, useState, useEffect } from "react";

import gsap from "gsap";
import { useGSAP } from "@gsap/react";

// Aur imports ke neeche, component ke bahar:

gsap.registerPlugin(useGSAP);
```
**Step2 — Reference create karo**
Apne Hero() function ke andar, states ke saath:
```jsx
const heroRef = useRef(null);
```
Ab ye reference GSAP ko batayega ke kis section ke elements animate karne hain.

**Step 3 — GSAP timeline**
Apne Hero() function mein return se pehle ye add karo:
```jsx

useGSAP(() => {

  const q = gsap.utils.selector(heroRef);

  const tl = gsap.timeline({
    defaults: {
      ease: "power3.out",
    },
  });

  // Welcome badge
  tl.from(q(".hero-badge"), {
    y: 20,
    opacity: 0,
    duration: 0.6,
  })

  // Main headings
  .from(q(".hero-title"), {
    y: 40,
    opacity: 0,
    duration: 0.8,
    stagger: 0.15,
  }, "-=0.3")

  // Description
  .from(q(".hero-description"), {
    y: 20,
    opacity: 0,
    duration: 0.7,
  }, "-=0.4")

  // Technology badges
  .from(q(".hero-tech > span"), {
    y: 15,
    opacity: 0,
    duration: 0.4,
    stagger: 0.08,
  }, "-=0.3")

  // Buttons
  .from(q(".hero-actions"), {
    y: 20,
    opacity: 0,
    duration: 0.6,
  }, "-=0.2")

  // Terminal
  .from(q(".hero-terminal"), {
    x: 35,
    opacity: 0,
    duration: 0.9,
  }, "-=0.5");

}, { scope: heroRef });

```
Step 4 — Existing JSX mein classes add karo
Tumhara existing design same rahega. Sirf ye classes add karni hain:

1. Section
```jsx
<section
  ref={heroRef}
  id="home"
  className="relative min-h-screen ..."
>
```
2. Welcome badge
```jsx
<div className="hero-badge inline-flex items-center ...">
````

3. Dono headings
```jsx
<h1 className="hero-title text-white-main ...">
```

4. Paragraph
```jsx
<p className="hero-description text-silver ...">
```

5. Tech badges ka parent
```jsx
<div className="hero-tech flex items-start ...">
```

6. Buttons ka parent
```jsx
<div className="hero-actions md:flex ...">
```

7. Terminal ka parent
```jsx
<div className="hero-terminal p-2 border">
  <Terminal />
</div>
```


Bas! Baaki tumhara existing JSX aur styling unchanged rahegi.
### Now Logic of each line of code :
3. GSAP ke 4 concepts jo abhi seekhne hain
|Code|	Meaning|
|:---|:---|
|from()	|Initial state se original state tak animation mtlb kha sy kha tk
|to()	|Current state se given state tak
|stagger|	Elements ko one by one animate karna , saro pr chalana
|timeline|	Multiple animations ko sequence mein chalana
|const tl = gsap.timeline();|timeline of animation|
|"-=0.3" kya ha?|matlab current ki animation previous waly ke animation khatam hone se 0.3 seconds pehle start kar do.|
|trigger:| About section animation start karne ka reference hai.|
|start: "top 75%":| Jab section ka top viewport ke 75% point par aaye, animation start.|
|toggleActions:| Enter, leave, re-enter aur leave-back par kya karna hai.|
|play:| Animation chalao.|
|none:| Dobara leave karne par kuch nahi.|
|reverse:| Wapas scroll karne par animation reverse karo.|

exaample
```jsx
gsap.from(".heading", {
  y: 50,  //animation 50px from nechy sy start hogy or 0 hogy 
  opacity: 0,
  duration: 1 // ek second bad uper a jany chy isy 
});
```
**NOTE** : See more animation in portfolio v.3 with same concept
### for scroll trigger 
```jsx
import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP)


useGSAP(() => {

  const q = gsap.utils.selector(aboutRef);

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: aboutRef.current,
      start: "top 75%",
      toggleActions: "play none none reverse",
    },
    defaults: {
      ease: "power3.out",
    },
  });
.... baqi same
```
ab scroll trigger ki logic 
```jsx
toggleActions: "onEnter onLeave onEnterBack onLeaveBack"
// concpet in the table
```
- Scroll down karke section enter → animation play.
- Section leave → kuch nahi.
- Scroll up karke section re-enter → kuch nahi.
- Section se wapas upar leave → animation reverse.

3. Different combinations try karo
```jsx
// Animation sirf pehli entry par
toggleActions: "play none none none"

// Scroll down par play, bahar jane par reverse
toggleActions: "play reverse none none" //reverse mtlb waps usy rast sy ja 

// Har baar section enter hone par restart
toggleActions: "restart none restart none"

// Enter par play, leave par complete
```
toggleActions: "play complete none reverse"

restart,complete,resume,pause bhi ha 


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

## window stoping animation on smaller device
1. useState (Initial Value — Sirf Pehli Render Par)
```
const [isDesktop, setIsDesktop] = useState(() =>
  typeof window !== "undefined"
    ? window.matchMedia("(min-width: 768px)").matches // tu true krdy bhi isy
    : false
);
```
- isDesktop: Ek boolean state hai (true ya false). Agar screen 768px ya us se bari hai to true, warna false.
- typeof window !== "undefined": Ye check karta hai ke code browser mein chal raha hai ya server par (SSR mein window object nahi hota, isliye crash se bachne ke liye ye check lagaya gaya hai).
- window.matchMedia("(min-width: 768px)"): Browser se poochta hai ke kya ye CSS media query (min-width: 768px) abhi match kar rahi hai.
- .matches: Media query match kare to true return karta hai, warna false.
2. useEffect (Live Screen Resize Listener & Cleanup)
```
useEffect(() => {
 // ye tab chly ga jb ye phly dfa mount hoga useEffect
  const mq = window.matchMedia("(min-width: 768px)"); 
// onchange tb chly ga jb mouint ke bad koi changes hogy 
  const onChange = (e) => setIsDesktop(e.matches);

  setIsDesktop(mq.matches);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
}, []);
```
- window.matchMedia(...) ek MediaQueryList object banata hai (mq).
- .matches us object ki ek boolean property hai: 
  - true -----> Screen ki width   768px ya us se zyada hai (tablet/desktop).  
  - fasle ---> Screen ki width 768px se kam hai (mobile).
- const onChange = (e) => setIsDesktop(e.matches): Jab bhi screen ka size 768px ke paar jaye ya us se neeche aaye, e.matches ki nayi value (true/false) setIsDesktop mein bhej deta hai.
- setIsDesktop(mq.matches): Effect chalte waqt current state ko sync rakhta hai.
- mq.addEventListener("change", onChange): Screen size badalne par onChange ko sunne (listen karne) ka listener lagata hai.
- return () => mq.removeEventListener("change", onChange): Jab component unmount ho (screen se hate), to listener ko saaf kar deta hai taake memory leak na ho.

```
 {isDesktop && (
  <>
    <Anime1 />
    <Anime2 />
  </>
)}
```
### Clarification
**1. Dono Mein .matches Ka Farq Kya Hai?**
  - mq.matches ---> mq (window.matchMedia("(min-width: 768px)")) ke object ki property hai, jo batati hai ke abhi screen 768px ya us se bari hai ya nahi.
  - e.matches ---> e (change event ka object) ki property hai, jo batati hai ke screen size badalne ke baad ab 768px match ho raha hai ya nahi.

Dono ka kaam ek hi hai: (min-width: 768px) condition ke hisab se true ya false 
dena.

**2. Chhota Sa Flow**
   1. window.matchMedia("(min-width: 768px)") ---> rule check karne wala mq object banata hai.
   2. mq.matches ---> abhi ki condition ke mutabiq true ya false deta hai.
   3. Jab window resize hoti hai to
 e (MediaQueryListEvent) aata hai, aur e.matches nayi true ya false value deta hai.
   4. setIsDesktop(...) us true/false ko state mein daal deta hai, jisse {isDesktop && (<><Anime1/><Anime2/></>)} decide karta hai ke animations render hon ya nahi.

# THE END --
![](https://co23.nevseoboi.com.ua/sexy-girls/375/37532/1697924499-10-20230605-948270.jpg)