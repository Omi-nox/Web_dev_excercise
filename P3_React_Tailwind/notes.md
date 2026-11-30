# Developer Learning Notes & Bug Fixes

### 1. `map()` me Return Missing Tha
Jab aap `.map(() => { ... })` me curly braces `{}` lagate ho, toh andar `return` likhna zaroori hota hai, nahi toh React kuch render nahi karta. Agar bina curly braces `()` lagayein toh implicit return hota hai.

### 2. Component Names Capitalization
React me custom components ka pehla letter hamesha Capital hona chahiye (e.g., `<Hero />`, `<About />`, `<HowToUse />`). Agar lowercase (`<hero />`) likha ho toh React use standard HTML element samajhta hai aur code fail ho sakta hai.

### 3. Routing Architecture
`<BrowserRouter>` aur `<Routes>` ko `App.jsx` me top-level par hona chahiye, jabki `Navbar.jsx` me sirf `<Link>` tags hone chahiye. Isse routing clean rehti hai aur circular dependencies nahi banti.

# Phase 3 — React + Tailwind: Lesson 1
*** What is a Component? ***
In vanilla JS you think in pages.

In React you think in components.

A component is just a reusable piece of UI. Think of it like Lego blocks — you build small pieces and combine them into a full page.

**Component Names Capital Nahi hona chahiye?**
React me components ka pehla letter Capital hona zaroori hai (e.g., <Hero/>, <About/>, <Htu/>). Agar small letter (<hero />) ho toh React use HTML tag samajhta hai aur code crash ho jata hai.

```
Page
├── Navbar
├── Hero
│   ├── Title
│   └── Button
├── ProjectCard
│   ├── Image
│   ├── Title
│   └── Button
└── Footer
```
Every one of those is a separate component. Build once, use anywhere.
#  Setting Up React
We use Vite — fastest way to create a React project:
```jsx
npm create vite@latest my-app -- --template react
cd my-app
npm install
npm run dev
```
```
# 1. Naya React project create karein
npm create vite@latest my-app -- --template react
cd my-app

# 2. Packages install karein (Tailwind CSS v4 + React Icons + React Router + Formspree)
npm install
npm install tailwindcss @tailwindcss/vite
npm install react-icons react-router-dom @formspree/react
```
**then go to react concept 5**
This gives you a live React app running at localhost:5173.
## Global index css
```
@import "tailwindcss";


/* Reset only for elements that need it */
html, body {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

/* Remove default list styles globally */
ul, ol {
  margin: 0;
  padding: 0;
  list-style: none;
}

/* Remove default button styles */
button {
  background: none;
  border: none;
  padding: 0;
  margin: 0;
  cursor: pointer;
}

/* Consistent box-sizing */
*, *::before, *::after {
  box-sizing: border-box;
} 
```

Now let's clean it up and understand the structure. Open your my-app folder in VS Code. You'll see this:

```
my-app/
├── src/
│   ├── App.jsx       ← main component (this is what you saw)
│   ├── App.css       ← its styles
│   ├── main.jsx      ← entry point (don't touch this yet)
│   └── index.css     ← global styles
├── index.html        ← the single HTML file
└── package.json
```
The most important thing to understand:
React has only ONE html file — index.html. Everything else is JavaScript components. React injects all your UI into this one div:
```
<div id="root"></div>  <!-- React controls everything inside here -->
```
```
// This looks like HTML but it's actually JavaScript
function App() {
  return (
    <div>
      <h1>Hello Umar!</h1>
    </div>
  )
}
```
# 3 rules of JSX:
```
// Rule 1 — Always return ONE parent element
// ❌ Wrong - two elements at top level
return (
  <h1>Hello</h1>
  <p>World</p>
)

// ✅ Correct - wrap in one parent
return (
  <div>
    <h1>Hello</h1>
    <p>World</p>
  </div>
)

// Rule 2 — JavaScript goes inside {}
const name = "Umar"
return <h1>Hello {name}!</h1>  // renders: Hello Umar!

// Rule 3 — class becomes className
// ❌ Wrong
<div class="card">

// ✅ Correct
<div className="card">

```
# simple function UL LI with map
**NOTE**
map() me Return Missing Tha: Jab aap **.map(() => { ... })** me curly braces **{}** lagate ho, toh andar **return** likhna zaroori hota hai, nahi toh React kuch render nahi karta. ... to ye **explicit function** bn jata ha.
OR JB BRACES LGY **()** like **.map(())=> ()** toh **return** likhna **required nh** ye **implicit function** bn jata ha, ... 
```
function App() {
  const myName = "Umar"
  const role = "AI Engineer & Full Stack Developer"
  const skills = ["Python", "JavaScript", "React", "Machine Learning"]

  return (
    <div>
      <h1>Hello, I am {myName}</h1>
      <p>{role}</p>
      <ul>
        {skills.map((skill, index) => (    //index is position number
          <li key={index}>{skill}</li>
        ))}
      </ul>
    </div>
  )
}

or simple we can say that this

<ul>
  <li key="0">Python</li>
  <li key="1">JavaScript</li>
  <li key="2">React</li>
  <li key="3">Machine Learning</li>
</ul>


export default App
```
# function calling inside function 
```
function Card({ name, role }) {
  return (
    <div>
      <h2>{name}</h2>
      <p>{role}</p>
    </div>
  )
}

// Use it inside App like an HTML tag
function App() {
  return (
    <div>
      <Card name="Umar" role="AI Engineer" />
      <Card name="Ali" role="Frontend Dev" />
      <Card name="Sara" role="Backend Dev" />
    </div>
  )
}
```
# React Concept 3 — useState Hook
This is the most important React concept. State is data that when changed, automatically updates the UI.
In vanilla JS you did this manually:
```
document.getElementById('count').textContent = count
```
In React — just update the state, UI updates itself:
```
import { useState } from 'react'

function App() {
  const [count, setCount] = useState(0)  // [value, setter]

  return (
    <div>
      <h1>{count}</h1>
      <button onClick={() => setCount(count + 1)}>Add</button>
      <button onClick={() => setCount(count - 1)}>Minus</button>
    </div>
  )
}
```
Three things to understand:

useState(0) → starting value is 0
count → current value
setCount → function to UPDATE the value
Every time setCount runs → React re-renders the UI automatically
jb bhi set state call hota ya new value set hoty ha ui automatically render hogata ha 
## parent and child  states 
jo state ek compnonent sy change krky dosry ko pass krny ha jesy light dark mode to state
ko app.jsx ko parent COMPNONENT me bnayengy or props ky through child ko pass krngy for example app.jsk me do state bnao  or agy pass kro likn **childrens just function me accept kro mporting ki zrort nhi ha hann childers ki importing parent me zrort ha **
```
// App.jsx
import { useState } from 'react';
import Navbar from './Navbar';  // 👈 Zaroori hai
import Hero from './Hero';      // 👈 Zaroori hai

export default function App() {
  const [dark, setDark] = useState(false);
  return (
    <div>
      <Navbar dark={dark} setDark={setDark} />
      <Hero dark={dark} />
    </div>
  );
}
```
children situation
```
// Hero.jsx
function Hero({ dark }) {
    return (
       <section className={`h-screen flex pt-5 ${dark ? 'bg-[#FFBF00]' : 'bg-[#111827]'}`}>
          {/* Baaki code */}
       </section>
    );
}
export default Hero;
```


# React Concept 4 — useEffect Hook
useState manages data. useEffect runs code when something happens — page loads, state changes, component appears.

Real time change in array   in the ***backend especially*** and ofcourse for frontend jsy for example...

***NOTE***: Hooks ko hamesha kisi Component ke andar YA USKY SATH  hona chahiye: 

**Khali Dabba [] tab dein: Jab aap chahte hain ki andar ka kaam sirf ek baar ho (jaise hi page open ho).Example: Website khulte hi database se user ka data ya products load karna.**

**Variable wala dabba [count] tab dein: Jab aap chahte hain ki andar ka kaam har us baar dobara chale jab woh variable badle.Example: Jab user cart me item badhaye, to total bill dobara calculate ho.**

```
useEffect(() => {
  // Jaise hi t-shirt ki quantity badle, total bill dobara calculate karo
  setTotalBill(count * 500); 
}, [count])
```
```
import { useState, useEffect } from 'react'

function App() {
  const [count, setCount] = useState(0)

  // Runs ONCE when component loads
  useEffect(() => {
    console.log('Component loaded!')
  }, [])  // ← empty array = run once only

  // Runs every time count changes
  useEffect(() => {
    console.log('Count changed to:', count)
  }, [count])  // ← [count] = run when count changes

  return (
    <div>
      <h1>{count}</h1>
      <button onClick={() => setCount(count + 1)}>Add</button>
    </div>
  )
}
```
mtlb me ek bar zror chlonga jb bhi page pr dobara mount yani show ya reload me chlonga agr nhi me remove hojaonga taky memory leak na ho 
```
// 👇 Yeh "cleanup" function hai
  return () => window.removeEventListener('scroll', handleScroll)
```
# React Concept 5 — Tailwind CSS Setup
Now we add Tailwind. No more writing CSS files — just utility classes directly in JSX.
Run this in your my-app terminal:
```
npm install tailwindcss @tailwindcss/vite
```
Then open vite.config.js and replace everything with:
```
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
})
```
Then open src/index.css and replace everything with just:
```
@import "tailwindcss";
```
Then stop and restart your dev server:
```
Ctrl+C
npm run dev
```


| Category | Tailwind Class | Usage / Matlab |
| :--- | :--- | :--- |
| **Borders (Kinaare)** | `border` <br> `border-2` <br> `border-blue-500` <br> `border-solid` | Default 1px ki border lagane ke liye <br> Border ki motai (thickness) 2px karne ke liye <br> Border ka color blue karne ke liye <br> Solid line border dene ke liye |
| **Positioning (Jagah)** | `relative` <br> `absolute` <br> `fixed` <br> `top-0` <br> `left-0` | Normal flow me position rakhne ke liye <br> Parent ke hisab se azad (free) position karne ke liye <br> Screen par ek jagah chipkane ke liye (jaise Navbar) <br> Bilkul top par chipkane ke liye <br> Bilkul left par chipkane ke liye |
| **Display Property** | `block` <br> `inline-block` <br> `hidden` | Element ko poori width line me lane ke liye <br> Side-by-side lane ke liye par width/height ke sath <br> Element ko screen se bilkul gayab (hide) karne ke liye |
| **Opacity (Dhundlapan)** | `opacity-100` <br> `opacity-50` <br> `opacity-0` | Full visible (100% saaf dikhega) <br> Half transparent (50% dhundla dikhega) <br> Completely invisible (0% par chupa hua) |
| **Full Width / Height (100%)** | `w-full` <br> `h-full` | Width 100% karne ke liye <br> Height 100% karne ke liye |
| **Viewport Width / Height** | `w-screen` <br> `h-screen` | Pure browser screen jitni width (`100vw`) <br> Pure browser screen jitni height (`100vh`) |
| **Minimum Limits** | `min-w-0` <br> `min-h-screen` | Minimum width zero set karne ke liye <br> Kam se kam screen jitni height (`min-height: 100vh`) |
| **Maximum Limits  width scrren** | `max-w-full` + `w-full` use kro <br> `max-w-7xl` <br> `max-h-screen` | Maximum width 100% <br> Standard website container max-width (1280px) <br> Maximum height screen jitni |
|**SEction height**|`min-h-screen`+`overflow-hidden`|section ki min height + flex + overflow|
| **Flexbox / Grid Gap** | `gap-4` <br> `gap-x-2` <br> `gap-y-6` | Row aur Column dono ke beech me space <br> Sirf horizontal (Left/Right) elements me gap <br> Sirf vertical (Top/Bottom) elements me gap |
| **Flexbox Alignment** | `flex` <br> `justify-center` <br> `items-center` | Flexbox layout shuru karne ke liye <br> Horizontally center karne ke liye <br> Vertically center karne ke liye |
| **Flexbox Layout** | `flex` <br> `gap-{n}` | Flexbox layout shuru karne aur elements ke beech gap dene ke liye |
| **Flex-shrink-0** | `Jab hum kisi page par Flexbox (flex ya flex-row) use karte hain, toh default mein browser ki aadat hoti hai ki agar jagah kam pade, toh woh andar ke dabbone (elements) ko pichka (squeeze/shrink) deta hai taaki sab ek hi line mein fit ho jayein.}` |flex-shrink-0 ka matlab hai: "Kuch bhi ho jaye, is dabbe ko pichkana mat!"|
| **grid grid-cols-1** | `mobile pr ek ` |md:grid-cols-3: Laptop/Tablet (md:) par automatic usi line ko tod kar 3 columns bana do (yani 3 dabbe aamne-saamne aa jayein). |
Kyun lagaya? Hum chahte hain ki aapki photo ka size bilkul perfect w-64 h-64 (256px) hi rahe. Agar screen choti bhi ho (jaise kisi saste mobile par), tab bhi flexbox aapki photo ko pichka kar andaa (oval) ya chota na kare. Yeh photo ke size ko ek dam rigid aur tight rakhta hai. |
| **Background Color** | `bg-blue-500` | Medium blue background color |
| **Text Color** | `text-white` | White color ka text |
| **Padding** | `p-4` <br> `px-4` <br> `py-2` | Har taraf se padding <br> Left aur Right padding <br> Top aur Bottom padding |
| **Margin** | `m-4` <br> `mx-auto` <br> `mt-8` | Har taraf se margin <br> Element ko horizontally center karne ke liye <br> Sirf Top par margin |
| **Font Size** | `text-xl` <br> `text-3xl` | Bada text size <br> Aur zyada bada text size |
| **Font Weight** | `font-bold` | Text ko bold (mota) karne ke liye |
| **Rounded Corners** | `rounded-lg` | Corners ko thoda round/curve karne ke liye |
| **Fixed Width** | `w-64` | Fixed width set karne ke liye (16rem / 256px) |
| **Shadow** | `shadow-lg` | Element ke peeche bada drop shadow (saaya) dene ke liye |
|**backdrop-blur-md**|mtlb mefium blur effect ho |-----|
|**border-b**|mtlb border bottom ||
|**max-w-6xl**|maximum width kha tk mtln 72rem| 1152px tk and use w-full wiht it  for sections|
|**mx-auto**|left aur right margin auto krdo| barabar space chor do |


| Tailwind Property | Syntax / Format | Description / Matlab |
| :--- | :--- | :--- |
| **Background Color** | `bg-{color}-{shade}` | Background color set karne ke liye (e.g., `bg-blue-500`) |
| **Text Color** | `text-{color}-{shade}` | Text ka color badalne ke liye (e.g., `text-white`) |
| **tracking-widest** | `letter spacing` | Iska matlab hai Letter Spacing (e.g., `text-white`) |
| **leading-relaxed** | `lines spacing` | Paragraph ki do lines ke beech ka gap |
| **text-base** | `am tor pr websites paragraph ke lia` | Iska matlab hai Base Font Size (16px). (e.g., `text-white`) |
| **Font Size** | `text-{size}` | Font ka size set karne ke liye (`sm`, `lg`, `xl`, `2xl`...) |
| **Font Weight** | `font-bold` | Text ko bold (mota) karne ke liye |
| **Spacing** | `p-{n}` <br> `m-{n}` | Padding (andar ki space) aur Margin (bahar ki space) dene ke liye |
| **Border Radius** | `rounded-{size}` | Corners ko round karne ke liye (`md`, `lg`, `full`...) |
| **Width / Sizing** | `w-full` <br> `max-w-{size}` | Width 100% karne aur max-width limit set karne ke liye |
| **Shadow Effect** | `shadow-lg` | Element ke peeche drop shadow (saaya) lagane ke liye |
| **Hover State** | `hover:bg-{color}` | Mouse upar le jaane par background color badalna |
|**text-transparent**|Makes text invisible |Yeh magic combo hai! Yeh text ka apna rang gayab karke background ke gradient ko text ke andar bhar deta hai.|
|**bg-clip-text**|Clips background to text shape |same|
|**bg-gradient-to-r**|Gradient left to right |same |
|**from-[#6366f1] to-[#06b6d4]**|Gradient colors |Aapka naam "Asghar" left se right tak purple se cyan color mein badalta hua (Gradient) dikhega, jaise high-tech modern SaaS websites par hota hai. |
|**hover:shadow-[#6366f1]/25**|[#6366f1]/25Colored glow shadow on hover |ab user "View Projects" par mouse layega, toh button ke piche ek purple glowing effect (chamak) aayegi, jo website ko bhot futuristic banati hai. |
|**.replace(/\s+/g, '-')**|string replace method in javascript |ye space ko hatata ha|
* /\s+/g ek Regular Expression (RegEx) hai:

* \s = Space (khali jagah) ko dhoondta hai.

* + = Agar ek se zyada continuous spaces hon (jaise "How   to   use"), toh unhe ek sath pakadta hai.

* g = Global flag, yani poori string mein jitni bhi spaces hain un sab par apply hota hai.

* '-' = Un sabhi spaces ko hata kar hyphen (-) laga deta hai.
```
          className="bg-[#475b5a] text-white text-sm font-semibold px-4 py-2 rounded-full shadow-md border border-[#5c7574] hover:bg-[#3b4c4b] hover:scale-105 transition-all duration-200 cursor-pointer list-none"
```
### humburger snippet explaination
phly use state use kia 
```
const [isOpen, setIsOpen] = useState(false)
```
phr div class yse ki ye wali jiska name hiddenn
```
    <ul className="hidden md:flex gap-8 text-[#f1f5f9] text-sm">
```
### hidden vs md:flex
| Things | Use | Why |
| :--- | :--- | :--- |
|***hidden***|ka mtlb < 768px:  display:hidden|----navbar chupa dena|
|***md:flex ***|ka mtlb >= 768px or larger px medium screen , ye tailwind css ka breakpoint ha yani **responsive modifier ha**|display:hidden khtm kro jb laptop screen ho or or flexbox kro|
 **:** colon ka mtlb tb run krna  ye wali class jb vhlaa jb 768  ya is ry screen  ho or hidden ko ignore krdo.

### humburger style one rough:
```
 <button 
          className="md:hidden text-[#f1f5f9] text-2xl"
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? '✕' : '☰'}
        </button>
      </div>
```
md:hidden ka mtlb agr >= 768px hidden chla do or button hide krdo 
ternary operator : agr hidden howa wesy work nhi kry ga , ye false ko true or true ko false kry ga , click krny pr  agr false set ha to ulta krdo 

mobile menu
when isopen true then run the remaining div code
```
{isOpen && (
        <div className="md:hidden bg-[#111827] px-6 py-4 flex flex-col gap-4">
          {['Home', 'About', 'Skills', 'Projects', 'Contact'].map((item) => (
            
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-[#f1f5f9] hover:text-[#6366f1] transition-colors"
              onClick={() => setIsOpen(false)}
            >
              {item}
            </a>
          ))}
```
isOpen && true howi to agy ka div run hoga jis me  md:hidden mtlb >=768 hidden krdo dekhany ki zrort nhi , nhi flex krdo or isOpen ko false set krdo

conditional me transitions kbhi bhi apply nhi hoskty ...

### Humburger Style-2 (with smooth transition..)
```jsx
<div>
                <button onClick={()=>setOpen(!isopen)}>

                 <span >
                    {!isopen ?( <IoMenuOutline className="text-2xl sm:text-3xl text-[#656d76 ] " /> ): (<FaSkullCrossbones className="text-xl sm:text-2xl  text-[#656d76 ] " />)}
                 </span>
                 </button>
                 
                    
            </div>
                           
            
              
                    <div className={`md:hidden absolute top-full left-0 w-full bg-white dark:bg-[#1f2937] px-8 border-t border-[#e5e7eb] dark:border-[#374151] overflow-hidden transition-all duration-300 ease-in-out
                     ${isopen ? "max-h-96 opacity-100 py-4" : "max-h-0 opacity-0 py-0"}`}>
                        {links_name.map((name, index) => (
                            <li key={index} className="navbar list-none text-lg py-2 text-[#111827] dark:text-[#e6edf3] ">
                                {name === "Home" ? (
                                    <Link to="/" onClick={() => setOpen(false)}>{name}</Link>
                                ) : (
                                    <Link to={`/${name.replace(/\s+/g, '-').toLowerCase()}`} onClick={() => setOpen(false)}>
                                        {name}
                                    </Link>
                                )}
                            </li>

                        ))}
                    </div>
```
### Conditional Styling:
```
 <div>
          {damage>70? (
            <span className="inline-block bg-red-500 text-white px-3 py-1 rounded-full text-sm font-semibold">Gun Locked 🔒</span>
          ) : (
            <span className="inline-block bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold">Gun Unlocked 🔓</span>
          )}
        </div>   
        
```
### Conditional Styling snippet 2:
```
 {/* Mobile Menu - hamesha render hoga, sirf classes change hongi smooth transition ke liye */}
      <div
        className={`
          md:hidden overflow-hidden transition-all duration-300 ease-in-out
          ${isOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"}
          bg-[#111827] px-6 border-t border-[#1f2937]
        `}
      >
```
or 
```
   <nav className={`box fixed top-0 w-full z-50  font-['sans-serif'] 
        ${dark&&('box2 text-[#e6edf3]')}`}>
```

# React Conncept 6 - Router (Multiple Pages)
### Theory
Right now your app is one page. React Router lets you build multiple pages without reloading the browser — just like a real app.
```
/           → Home page
/about      → About page
/projects   → Projects page
/contact    → Contact page
```
**First Install**
```
npm install react-router-dom
```
**How it Works**
```
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom'

function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </BrowserRouter>
  )
}
```
### Three things to  Understand
| Thing  | Purose |
| :--- | :--- | 
|**BrowserRouter**| Wraps everything,enables routing|
|**Route** | Maps a URL path to a component|
|**Link**| like <a> tag but no page reloa|
**Task**
```
Install react-router-dom
Create 3 separate files in src/pages/:

Home.jsx — just an <h1>Welcome Home</h1>
import {use} from react
function Home(){
  return()
}
export default Home or do sepearate at the start of function just write export

About.jsx — just an <h1>About Me</h1>
Projects.jsx — just an <h1>My Projects</h1>

```
In App.jsx set up routing snippet so each page loads at its own URL
Add Link navigation between pages
but before 
**import Home from './Home**
for multiple
**import { Home, Timer } from './MyComponents'**
**NOTES**: MAIN APP KI CSS RKHNA DIV KE BACKGROUND KE LIA and routes element to me  ek parent div rkhna 
***for Example***
```
export default About 
or for multiple//
export function...
import {Home ,Timer} from './Home'
import About  from './About'
<div className="min-h-screen h-full min-w-[400px] w-full flex justify-center flex-col items-center bg-[#2d0320] text-[#99d5c9] px-10 py-10">
      <BrowserRouter>
      <nav className="flex gap-5 text-lg font-semibold mb-5 hover:text-[#ffda22] transition-all duration-200">
        <Link to="/" className="hover:text-[#ffda22] transition-all duration-200">
        Home
        </Link>
        <Link to="/about" className="hover:text-[#ffda22] transition-all duration-200">
        About
        </Link>
        <Link to="/project">
        Projects
        </Link>
      </nav>
<Routes>
        {/* only pass main and needed element just  Home page*/}
        <Route path="/" element={
          <div className="flex flex-col items-center w-full justify-center">
              <Home name="Umar Asghar Khan"  />
              <Timer /> </div>
        } /> 
        {/* about page */}
        <Route path="/about" element={<About skills={skills} />} />
      </Routes>
      </BrowserRouter>
    </div>
  )
}
export default App 
```
***NOTES*** Target section like footer add only Links  or sath me import {Link} from 'react-router-dom';
Sirf itna kaafi hai. Footer mein BrowserRouter, Routes, Route import nahi karna.

then Root app me kya krna import these
```
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Privacy from './components/Privacy';
import Terms from './components/Terms_Con';
<BrowserRouter>
  <Navbar />
  <Routes>
    <Route path="/" element={
      <>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </>
    } />
    <Route path="/privacy" element={<Privacy />} />
    <Route path="/terms" element={<Terms />} />
  </Routes>
  <Footer />
</BrowserRouter>
```
 Routes (return ke andar)
 ### IMPORTANT FOR REACT BROWSER ROUTE ROUTER
 APP fuction only use  wrapper BrowseRouter , Routes and route and in navbar like other folders me use  only link, or han link me path or route path me ame alwasy same hony chy 
 ```
 export default function App() {
    return (
        <BrowserRouter>
            <Navbar />
            <main className="pt-20"> {/* Navbar ke peeche content chupne se bachane ke liye */}
                <Routes>
                    <Route path="/" element={<Hero />} />
                    <Route path="/about" element={<About />} />
                    <Route path="/how-to-use" element={<Htu />} />
                </Routes>
            </main>
        </BrowserRouter>
    );
}
 ```
# React icons 
```
npm install react-icons
```
Then use any icon like this:
```
import { FaPython, FaReact, FaNodeJs, FaGitAlt } from 'react-icons/fa'
import { SiTailwindcss, SiMongodb, SiJavascript } from 'react-icons/si'

// Use it like a component
<FaPython className="text-4xl text-yellow-400" />
<FaReact className="text-4xl text-cyan-400" />
const skills = [
  { icon: <FaReact className="text-cyan-400 text-2xl" />, name: "React" },
  { icon: <FaPython className="text-yellow-400 text-2xl" />, name: "Python" },
  { icon: <SiJavascript className="text-yellow-300 text-2xl" />, name: "JavaScript" },
  { icon: <FaNodeJs className="text-green-400 text-2xl" />, name: "Node.js" },
  { icon: <SiTailwindcss className="text-cyan-300 text-2xl" />, name: "Tailwind" },
  { icon: <SiMongodb className="text-green-500 text-2xl" />, name: "MongoDB" },
  { icon: <FaGitAlt className="text-orange-400 text-2xl" />, name: "Git" },
  { icon: <FaHtml5 className="text-orange-500 text-2xl" />, name: "HTML5" },
]
```
# REact Formsprea 
```
// Formspree setup bilkul sahi hai aapki ID ke sath
  const [state, handleSubmit] = useForm("xnjworbg")
  {/* Right - Form (Uncommented and Integrated with Formspree) */}
          <div className="relative">
            {state.succeeded ? (
              <div className="bg-[#111827] border border-[#1f2937] p-8 rounded-lg text-center flex flex-col items-center justify-center min-h-[300px]">
                <span className="text-4xl mb-3">🚀</span>
                <h3 className="text-xl font-bold text-white">Message Sent!</h3>
                <p className="text-[#64748b] text-sm mt-2">Thank you, I will get back to you soon.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div>
                  <input
                    type="text"
                    name="name"
                    id="name"
                    placeholder="Your Name"
                    required
                    className="w-full bg-[#111827] border border-[#1f2937] text-[#f1f5f9] px-4 py-3 rounded-lg focus:outline-none focus:border-[#6366f1] transition-colors placeholder:text-[#374151]"
                  />
                  <ValidationError prefix="Name" field="name" errors={state.errors} className="text-xs text-red-500 mt-1" />
                </div>

                <div>
                  <input
                    type="email"
                    name="email"
                    id="email"
                    placeholder="Your Email"
                    required
                    className="w-full bg-[#111827] border border-[#1f2937] text-[#f1f5f9] px-4 py-3 rounded-lg focus:outline-none focus:border-[#6366f1] transition-colors placeholder:text-[#374151]"
                  />
                  <ValidationError prefix="Email" field="email" errors={state.errors} className="text-xs text-red-500 mt-1" />
                </div>

                <div>
                  <textarea
                    name="message"
                    id="message"
                    placeholder="Your Message"
                    required
                    rows={5}
                    className="w-full bg-[#111827] border border-[#1f2937] text-[#f1f5f9] px-4 py-3 rounded-lg focus:outline-none focus:border-[#6366f1] transition-colors placeholder:text-[#374151] resize-none"
                  />
                  <ValidationError prefix="Message" field="message" errors={state.errors} className="text-xs text-red-500 mt-1" />
                </div>

                <button
                  type="submit"
                  disabled={state.submitting}
                  className="bg-[#6366f1] text-white py-3 rounded-lg font-medium hover:bg-[#4f46e5] transition-all duration-300 hover:shadow-lg hover:shadow-[#6366f1]/25 disabled:opacity-50"
                >
                  {state.submitting ? 'Sending...' : 'Send Message'}
                </button>
              </form>
```
state.succeeded aur state.submitting hum khuhd hi bna rhy ha ye forspree me already ha 
Yeh ValidationError Kya Hai?Yeh bhi Formspree ka apna aik component hai jo hum ne top par import kiya hai.Iska kaam yeh hai ke agar user form mein koi aisi galti kare jo backend par reject ho jaye—jaise type="email" wale box mein @ lagaye bina koi galat text likh de—to Formspree internet se error message laa kar is <ValidationError /> ke zariye input ke bilkul niche laal rang mein dikha deta hai. Aap ko khud se validation ka lamba code nahi likhna padta.

#Builtin animation
|Class name |Effect|Best USe Case|
|:---|:---|:---|
|**animate-bounceIcon**| ball ki tarah upar-niche smoothly jump karta hai|.Success messages ya "Scroll Down" ke arrow par.|
|**animate-pulse**|Text ya icon halka sa fade-out aur fade-in hota hai (Heartbeat style).|Badges, live status indicators, ya glowing cards par.|
|**animate-spin**|Icon ko aik hi jagah par gol-gol (360°) ghumata hai.|Loading spinners ya "Sending..." wale buttons par.|
|**animate-ping**|Element ke peeche se ek circular radar wave nikal kar gayab hoti hai.|Notification dots ya kisi important live alert par.|

# REAL ICONS:
icon 1 
```
import LikeButton from "./like"
{/* Real Icon – Outline when not liked, filled when liked */}
        <span className="text-2xl transition-transform duration-300 group-hover:scale-110">
          {hasLiked ? (
            <FaHeart className="text-red-500" />
          ) : (
            <FaRegHeart className="text-[#64748b] group-hover:text-red-400" />
          )}
        </span>
```
icon 2
```
import { FaPython, FaReact, FaNodeJs, FaGitAlt, FaHtml5, FaStar, FaBrain, FaGlobe, FaTerminal } from 'react-icons/fa'
import { SiTailwindcss, SiMongodb, SiJavascript } from 'react-icons/si'
<FaBrain className="text-4xl text-[#6366f1]" />
<FaGlobe className="text-4xl text-[#06b6d4]" />,
<FaTerminal className="text-4xl text-green-400" />
<FaReact className="text-cyan-400 text-3xl" />, 
<FaPython className="text-yellow-400 text-3xl" />,
<SiJavascript className="text-yellow-300 text-3xl"
<FaNodeJs className="text-green-400 text-3xl" />, 
<SiTailwindcss className="text-cyan-300 text-3xl" 
<SiMongodb className="text-green-500 text-3xl" />,
<FaGitAlt className="text-orange-400 text-3xl" />,
<FaHtml5 className="text-orange-500 text-3xl" />, 
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa'
 <FaExternalLinkAlt className="text-xs transition-transform group-hover:-translate-y-0.5" /> 
    Live Demo

```
icon no:3
```
import { HiOutlineMail } from 'react-icons/hi'; // Email Icon
import { FiMapPin } from 'react-icons/fi';      // Location Icon
import { MdOutlineWorkOutline } from 'react-icons/md'; // Internship/Status Icon
import { FaGithub, FaInstagram, FaLinkedin } from 'react-icons/fa'
import { FaXTwitter } from 'react-icons/fa6'
import {BsCloudCheck} from 'react-icons/bs'
<HiOutlineMail className="text-[#6366f1] " />, 
<FiMapPin className="text-[#06b6d4]" />, 
<MdOutlineWorkOutline className="text-[#8b5cf6]" />

```
icon no:4 social icons 
```
import { FaGithub, FaInstagram, FaLinkedin } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6';
import { HiOutlineMail } from 'react-icons/hi';
import { FiMapPin } from 'react-icons/fi';
import { AiFillHeart, AiOutlineHeart } from 'react-icons/ai';
import { FaHeart, FaRegHeart } from 'react-icons/fa';
import { FaCoffee } from 'react-icons/fa';
import { IoCafeOutline, IoCafe } from 'react-icons/io5';
import { LuCoffee } from 'react-icons/lu';
import Privacy from './Privacy'
import Terms from './Terms_Con'
<FaGithub />, h
<FaInstagram />
<FaXTwitter />,
<FaLinkedin />,
{/* <FaCoffee size={25} color="#6F4E37" />} 
 <LuCoffee size={25} color="#d4a373" /> 
   <FaRegHeart size={25} color="red" />

```
# Short Notes : React Website ka icon (Favicon ) Badalne ka tariqa
**Step 1: Apni Photo ko SVG Code mein** 
image ko svg me convert kry then
BadleinKisi bhi free website par jayen (jaise: svgviewer.dev ya vectorizer.ai).Apni profile photo upload karein aur Download SVG par click kar dein.Us downloaded .svg file ko notepad ya VS Code mein kholein aur uske andar ka saara Code Copy kar lein.
***Step 2: React Project mein Paste Karein***
VS Code mein apne project ka public/favicon.svg file kholein (jo aapki image mein dikh raha hai).Pehle se maujood saara code delete kar dein.Jo code aapne Step 1 mein copy kiya tha, use yahan Paste karke file save (Ctrl + S) kar dein.
***Step 3: index.html ko Check Karein***
 (Sirf Ek Baar)public/index.html file kholein.Tasalli kar lein ke wahan yeh line likhi hui hai (agar pehle se hai to kuch badalna nahi padega):html<link rel="icon" type="image/svg+xml" href="%PUBLIC_URL%/favicon.svg" />
Use code with caution.

### new notes of ui + next.js
// ===== SIZE CLASSES =====
text-xs   → 12px   (smallest)
text-sm   → 14px   (small)
text-base → 16px   (normal)
text-lg   → 18px   (large)
text-xl   → 20px   (extra large)
text-2xl  → 24px
text-3xl  → 30px
text-4xl  → 36px
text-5xl  → 48px
text-6xl  → 60px
text-7xl  → 72px

// ===== SPACING CLASSES =====
p-1  → 4px   (padding)
p-2  → 8px
p-3  → 12px
p-4  → 16px
p-6  → 24px
p-8  → 32px

m-1  → 4px   (margin)
m-2  → 8px
m-3  → 12px
m-4  → 16px
m-6  → 24px
m-8  → 32px

// ===== SIDE-SPECIFIC =====
pt-4  → padding-top: 16px
pb-4  → padding-bottom: 16px
pl-4  → padding-left: 16px
pr-4  → padding-right: 16px
px-4  → padding-left + right: 16px
py-4  → padding-top + bottom: 16px

mt-4  → margin-top: 16px
mb-4  → margin-bottom: 16px
ml-4  → margin-left: 16px
mr-4  → margin-right: 16px
mx-4  → margin-left + right: 16px
my-4  → margin-top + bottom: 16px

// ===== RESPONSIVE CLASSES =====
// Format: {breakpoint}:{class}
sm:   → 640px se upar
md:   → 768px se upar
lg:   → 1024px se upar
xl:   → 1280px se upar
2xl:  → 1536px se upar

// Example:
text-sm md:text-lg lg:text-2xl
// Mobile: small, Tablet: large, Desktop: 2xl

## TRANSITION IN REACT
 ```
 // Super Bouncy
ease-[cubic-bezier(0.68,-0.55,0.265,1.55)]

// Soft Bouncy
ease-[cubic-bezier(0.34,1.56,0.64,1)]

// Elastic
ease-[cubic-bezier(0.5,1.8,0.3,0.8)]

transform transition-all duration-500 
                ease-[cubic-bezier(0.34,1.56,0.64,1)]
 ```

##  Background-images
Background Image Style (Alternative)
```
className="relative h-56 md:h-64 bg-gray-100 overflow-hidden"
    style={{ 
        backgroundImage: `url(${product.image})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
    }}
``` 
### Image code snippet in cards form 
```
 <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {products.map((product) => (
                        <div 
                            key={product.id} 
                            className="bg-white rounded-2xl shadow-md hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 overflow-hidden group"
                        >
                            {/* ===== IMAGE ===== */}
                            <div className="relative h-56 md:h-64 bg-gray-100 overflow-hidden">
                                <Image
                                    src={product.image}
                                    alt={product.name}
                                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                                    width={500}
                                    height={300}

/>
                                {/* Badge */}
                                <span className="absolute top-3 left-3 bg-[#C9973A] text-white text-xs font-bold px-3 py-1 rounded-full">
                                    {product.brand}
                                </span>
                                {/* Wishlist Button */}
                                <button className="absolute top-3 right-3 bg-white/90 hover:bg-white p-2 rounded-full shadow-md transition-all duration-300 hover:scale-110">
                                    <svg className="w-5 h-5 text-gray-400 hover:text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                                    </svg>
                                </button>
                            </div>

                            {/* ===== PRODUCT INFO ===== */}
                            <div className="p-4 md:p-5">
                                {/* Category */}
                                <p className="text-xs text-[#C9973A] font-semibold uppercase tracking-wider mb-1">
                                    {product.category}
                                </p>

                                {/* Name */}
                                <h3 className="text-base md:text-lg font-bold text-[#1B3A6B] mb-1 line-clamp-1">
                                    {product.name}
                                </h3>

                                {/* Rating */}
                                <div className="flex items-center gap-2 mb-2">
                                    <div className="flex items-center text-yellow-400 text-sm">
                                        {[...Array(5)].map((_, i) => (
                                            <FaStar 
                                                key={i} 
                                                className={i < Math.floor(product.rating) ? 'text-yellow-400' : 'text-gray-300'}
                                            />
                                        ))}
                                    </div>
                                    <span className="text-xs text-gray-500">
                                        ({product.reviews})
                                    </span>
                                </div>

                                {/* Sizes */}
                                <div className="flex flex-wrap gap-1 mb-3">
                                    {product.sizes.map((size, idx) => (
                                        <span 
                                            key={idx} 
                                            className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full"
                                        >
                                            {size}
                                        </span>
                                    ))}
                                </div>

                                {/* Price & Button */}
                                <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-100">
                                    <span className="text-lg font-bold text-[#1B3A6B]">
                                        {product.price}
                                    </span>
                                    <button className="bg-[#C9973A] hover:text-[#1B3A6B] text-[#C9973A] p-2.5 rounded-full transition-all duration-300 hover:scale-110 hover:shadow-lg">
                                        <FaShoppingCart className="text-sm" />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
```
* 1. [...Array(5)] 5 items ki ek khaali list (array) bana do.
* 2. .map((_, i) => ( ... )) Ye ek loop hai jo 5 dafa chalega (har star ke liye ek baar).
* 3. Asli Logic: i < Math.floor(product.rating) (Yahan Faisla Hota Hai)product.rating product ki rating hai (maan lo rating 4.5 hai).Math.floor() point ke baad wali value ko hata deta hai. To 4.5 ban jayega 4.Ab loop har star ke liye check karta hai:Star 1 (i=0): Kya 0 chota hai 4 se? Haan -> Yellow Star dikhao.Star 2 (i=1): Kya 1 chota hai 4 se? Haan -> Yellow Star dikhao.Star 3 (i=2): Kya 2 chota hai 4 se? Haan -> Yellow Star dikhao.Star 4 (i=3): Kya 3 chota hai 4 se? Haan -> Yellow Star dikhao.Star 5 (i=4): Kya 4 chota hai 4 se? Nahi -> Grey Star dikhao.

### Image in  js component 
you can use  width={500}  // Optimized file size ke liye bada number
    height={350} // Optimized file size ke liye bada number
or **fill Property**
```
    height={350} // Optimized file size ke liye bada number
```
```
  <Image
        src={product.image}
        alt={product.name}
        className="object-cover group-hover:scale-105 transition-transform duration-500"
        fill // Yeh picture ko poore div me bacha dega
        sizes="(max-width: 768px) 100vw, 33vw" // Mazeed optimization ke liye [3]
    />
```
 or nextjs image component
```

import Image from 'next/image';  // ✅ Import zaroori
<div className="relative h-56 md:h-64 bg-gray-100 overflow-hidden">
                                {/* ✅ FIXED: Next.js Image component */}
                                <Image
                                    src={product.image}
                                    alt={product.name}
                                    fill //paret relative hoa chi
                                    className="object-cover group-hover:scale-105 transition-transform duration-500"
                                    width={128}
                                        height={68} // to tell next js about optimizations image pixels strength quality during loading

                                />
                                
                                {/* Brand Badge */}
                                <span className="absolute top-3 left-3 bg-[#C9973A] text-white text-xs font-bold px-3 py-1 rounded-full">
                                    {product.brand}
                                </span>
                                
                                {/* Wishlist Button */}
                                <button className="absolute top-3 right-3 bg-white/90 hover:bg-white p-2 rounded-full shadow-md transition-all duration-300 hover:scale-110">
                                    <svg className="w-5 h-5 text-gray-400 hover:text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                                    </svg>
                                </button>
                            </div>

```

**group** for parent and group-scale-100 in child  , gray-scale colr black ad white krdeta ha jb gray-scale- lro wapass original color me agata he wo 

**key value trick**
 key={`${item.id}-${index}`} 

## conditonal class style with use state
```
<div className={`fixed h-full w-64 z-50 mt-24  px-5 tracking-widest leading-relaxed border-b overflow-y-auto  bg-white/90 shadow-2xl transform transition-all duration-500 
                ease-[cubic-bezier(0.34,1.56,0.64,1)]  
        ${isopen ? `translate-x-0` : `-translate-x-full `}
        
        `}>
```
### example 2
```
<button onClick={() => Setopen(false)}>
      
    </button>
```
### example 3
```
 <Link  href={link==="Home" ? '/' : `/${link.toLocaleLowerCase()}`}
       onClick={()=>Setopen(false)}
         className="block w-full"
       >
       {link}
       </Link>
```
### onHover we use
```
const [isHovered, setIsHovered] = useState(false);
onMouseEnter={() => setIsHovered(true)}   // Hover shuru
      onMouseLeave={() => setIsHovered(false)}  // Hover khatam
```

## TEXT AREA CONTROL COMPONENT
## USER KA WRITE HOWA TEXT WAPAS DOM SY LANA , CONTROL KRNA  AND MODIFIED KRNA 
* **FIRST STEP STATE DECALARATION**
```
const [textInput, setTextInput] = useState('');
// funtion for texting saving
const handleInputChange = (event) => {
  setTextInput(event.target.value);        // ✅ Ye value ko save karta hai function me or display karta hai 
  // remember re-assign nhi krna 
};

```

* **SECOND STEP VALUE**
value mtlb jo user ny type kia wo function me save ho ga e.target.value me , or wha sy doabra textarea me show hoga 
```
 <textarea
       value={textInput}        // ✅ Ye control karta hai ke display kya hoga
      onChange={handleInputChange}  // ✅ Ye text ko save karta hai function me or display karta hai 

><textarea/>
```
```
then last me showing <div dangerouslySetInnerHTML={{ __html: clean }} />

```
ye mirror ki trah jo text are me likha wo save kry waps pkayra text area ko or usi cycle me hm isy save, modified bhi krskty ha 

### Reak hook useeffect again
* useEffect(() => { ... }, [])
Matlab: Yeh hook page load hote hi sirf ek baar chalega (kyonke aakhri me [] khali bracket hai). Yeh browser ko kehta hai ke scroll par nazar rakho.
* const handlescroll = () => setVisible(window.scrollY > 300)Matlab: Yeh ek function hai. Yeh check karta hai ke kya user ne page ko 300 pixel se zyada neeche scroll kar liya hai? Agar haan, toh setVisible(true) ho jata hai, varna false.(Note: Aapke code me scrolly likha hai, usay scrollY hona chahiye (Y capital)).
* window.addEventListener('scroll', handlescroll)
Matlab: Yahan function call ho raha hai attach! Browser ko bola ke jab bhi user page "scroll" kare, toh upar wala handlescroll function chala do.
* return () => window.removeEventListener('scroll', handlescroll)Matlab: Cleanup function. Jab yeh component screen se hatega, toh yeh browser ka scroll tracker band kar dega taake website slow na ho.

  *  **1. Effect Sirf Ek Dafa Chalta Hai (The Setup)**
 Jab aapka page load (mount) hota hai, toh useEffect sirf ek dafa chalta hai. Woh chalta hai aur browser ke andar apna ek banda (Scroll Tracker/Event Listener) bitha deta hai.Yeh bilkul aese hai jaise aapne security guard ko duty par khara kar diya aur aap khud andar chale gaye.Ab useEffect ka kaam khatam! Woh dobara nahi chal raha. Lekin jo security guard (window.addEventListener) bahar betha hai, woh ab har scroll par active hai aur apna kaam kar raha hai.
  * **2. Scroll Par Kya Chalta Hai?**
  Jab user scroll karta hai, toh useEffect dobara nahi chalta. Balki woh security guard (handlescroll function) chalta hai jo humne browser ko diya tha. Woh har scroll par check karta hai ke user 300px se neeche gaya ya nahi.
  * **3. Return (Cleanup) Ko Kaise Pata Chalta Hai?**
  React ke paas memory hoti hai. Jab useEffect pehli dafa chala tha, toh React ne yeh return () => ... wala function (cleanup) chalaya nahi tha, balki apni pocket me sambhal kar rakh liya tha.React ko pata hota hai ke: "Jab bhi yeh component screen se gayab (unmount) hoga, maine apni pocket se yeh cleanup function nikal kar chala dena hai."

### React local storage with context
```
src/
├── context/
│   └── ThemeContext.jsx   <-- Theme ka localStorage yahan best hai
├── components/
│   └── Navbar/
│       └── Navbar.jsx     <-- Yahan sirf toggle button aur UI logic rakhein
└── App.jsx                <-- Editor content ya global data ka localStorage yahan rakhein
```
***more notes on next.js notes and if you app is not complex and big then dont use context ,***
***use only then local storage***
```jsx
const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'dark');
```
or

**true false nhi use hoga or useEffect me same setStata as a dependencie mt pass krna** 
**part1**
```jsx
import { useState, useEffect } from 'react';

export default function Navbar() {
  // 1. LocalStorage se initial state uthana
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') || 'dark';
  });

  useEffect(() => {
    // 2. HTML tag par class add/remove karna aur localStorage mein save karna
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark'); //html me class add 
      localStorage.setItem('theme', 'light');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <nav className="...">
      {/* Aapka Navbar UI */}
      <button onClick={toggleTheme}>
        {theme === 'dark' ? '☀️' : '🌙'}
      </button>
    </nav>
  );
}
```
**part2 never enter setState into dependancy array**
```jsx
 const [theme,setTheme]=useState(()=>{
        return localStorage.getItem('theme')||'white'
    })
    useEffect(()=>{
         console.log('mode changes before',dark)
    if(theme==='white'){
        set_dark(false)
         localStorage.setItem('theme','white');     
    }
    if(theme==='black'){
        set_dark(true)
          localStorage.setItem('theme','black')   
    }
    console.log('mode after changes',dark)
    console.log('hello this local theme changer',localStorage.getItem('theme'))

   },[theme])

   const togglebtn=()=>{
     if(theme==='white'){
        // set_dark(!dark)      
        setTheme('black')         
     }else{     
        setTheme('white')
     }
    }
```



# LIBRARIES AND DEPENDECIES
## marked
* Yeh kya karti hai: Plain text markdown ko (jaise # Hello ya **bold**) HTML tags mein convert karti hai (jaise <h1>Hello</h1>).
```
npm install marked
<!-- how to use  -->
import { marked } from 'marked';
const html = marked.parse('# Hello **world**');
// Output: '<h1>Hello <strong>world</strong></h1>'
```
## dompurify
* eh kya karti hai: Jab markdown HTML mein convert ho jata hai, toh yeh usay saaf (sanitize) karti hai taaki koi user khatarnak script ya hack ( tags) run na kar sake. Yeh app ko XSS attacks se bachati hai. yeh must ha wrna browser block krdega  or shi nhi chly ga app ⚠️🚨❌❌❌🚫🚫 
```
npm install dompurify
<!-- how to use  -->
import DOMPurify from 'dompurify';
const dirty = marked.parse(userMarkdown);
const clean = DOMPurify.sanitize(dirty);
// Ab clean HTML safe hai render karne ke liye

```
## prismjs
* yeh kya karti hai: Yeh automatically code blocks ko colorful aur professional 
  look deti hai taake code padhne mein asan ho. code koo look or color deta ha 
```jsx
npm install prismjs
npm install marked-highlight
<!-- how to use  -->
import Prism from 'prismjs';
import 'prismjs/components/prism-javascript'; // Jis language ka code ho
import 'prismjs/components/prism-python';
import 'prismjs/components/prism-css';

import { markedHighlight } from 'marked-highlight';

// Theme
import 'prismjs/themes/prism-okaidia.css'; // Theme
import 'prismjs/themes/prism-tomorrow.css';

// GitHub markdown styling
import 'github-markdown-css/github-markdown.css';

// Languages (jitni chahiye)
import 'prismjs/components/prism-javascript';
import 'prismjs/components/prism-jsx';
import 'prismjs/components/prism-css';
import 'prismjs/components/prism-json';
import 'prismjs/components/prism-python';
import 'prismjs/components/prism-bash';
import 'prismjs/components/prism-markdown';

```
**Part 3: Prism Theme (Colors)**
```
js
import 'prismjs/themes/prism-okaidia.css';
// ya
import 'prismjs/themes/prism-tomorrow.css';
```
****
|Theme|Look|
|:--|:--|
prism.css |	Default light (GitHub-ish)|
prism-dark.css|	Simple dark|
prism-okaidia.css|	Monokai-inspired (tum use kar rahe ho)|
prism-tomorrow.css|	Tomorrow Night (modern dark)|
prism-coy.css|	Coy (playful)|
prism-solarizedlight.css|	Solarized (professional)|


**working code**

 Marked ko confiugre kro (Component Ke Bahar)
```
marked.use(markedHighlight({
    emptyLangClass: 'language-plaintext',
    langPrefix: 'language-',
    highlight(code, lang) {
        const language = Prism.languages[lang] ? lang : 'plaintext';
        return Prism.highlight(code, Prism.languages[language], language);
    }
}));
```
Iska placement: Import ke baad, function Hero() se pehle. Ye ek baar chalta hai, poore app ke liye.
```
 const previewRef = useRef(null);   // ⭐ Ref banaya preview ke liye
  // ⭐ YE ADD KARO — har render ke baad Prism chalao
    useEffect(() => {
        if (previewRef.current) {
            Prism.highlightAllUnder(previewRef.current);
        }
    }, [clean]); // ⭐ YE ADD KARO — har render ke baad Prism chalao
    

    return (
        // ...
        <div ref={previewRef} className='markdown-body' dangerouslySetInnerHTML={{ __html: clean }} />
        // ...
    );
}
```

## github-markdown-css 
* Yeh kya karti hai: Yeh preview box ko bilkul GitHub jaisa professional look deti hai (headings, lists, aur tables ki styling ke liye).

```
npm install github-markdown-css
```
(Optional note: Ek aur library prismjs bhi use hoti hai agar aapko code blocks mein syntax highlighting yani colors chahiye hon, lekin shuruat ke liye yeh upar wali 3 sabse main hain! includind github wali  iski jgha pa tailwind ka use krtky ha )
```
Kaise use hoga:

js
// main.jsx me
import 'github-markdown-css/github-markdown.css';

// Fir preview div pe class:
<div className="markdown-body">...</div>
```
## Upload Feature (FileReader)
file acceptance ka code jo wo accept kry
```
 <label className="px-3 py-2 flex gap-2 items-center bg-[#1f2937] hover:bg-[#374151] text-[#f1f5f9] border border-[#374151] rounded-md shadow transition-colors cursor-pointer ">
                 <span >Upload</span>
                <FiUpload/>
                <input type="file" accept=".md" onChange={onUpload} className="hidden" />
            </label>
```
FILE READER API CORE CONCEPT AND LOGIC NOTES
```jsx
const file = e.target.files[0];          // 1. User ki select ki hui pehli file nikali
const reader = new FileReader();         // 2. Built-in FileReader object banaya

// ✅ FIX: Pehle onload handler define karo
// ⚠️ YE CODE ABHI CHALEGA NAHI!
// Hum sirf machine ko rule de rahe hain ke:
// "Bhai, jab file read ho kar tayar ho jaye, TAB yeh andar wala code chalana."
reader.onload = (event) => {             // 3. Jab file read ho jaye, yeh function chalega
    const text = event.target.result;    // File ke andar ka sara text mil gaya
    setMarkdown(text);                   // Editor state update kar di
    // 🌟 Yahan function ke andar, bilkul aakhir mein likhna hai:
        e.target.value = '';
}; /// ye button bna dia hmny

reader.readAsText(file);                 // 4. Reader ko file read karne ki command di , ye us button ko doby ga 
// Yeh line machine ka START button dabati hai.
// Iske likhte hi machine background mein file padhna shuru kar deti hai. 
```
## DOWNLOAD FILE CONCEPT
- TEXT FILE KO STATE ME LEKAOA phla function bnao handledownlaod
```
function handleDownload(){
        console.log('downlaod button clicked')
if (!textinput) return; // Agar text nahi hai toh wapas ho jao
```
Step 2: Blob Banana (Fake File)
JavaScript mein Blob (Binary Large Object) ek aisi machine hai jo aapke plain text ko utha kar ek "temporary file" mein convert kar deti hai or browser ke temp memory ram me save krdeta ha . Isko hum batate hain ke file kis type ki hai (jaise markdown ke liye text/markdown).
- TXT FLE KI **BLOB** BNAO MTLB **BINARY LARGE OBJECT**
```
const blob = new Blob([textinput], { type: 'text/markdown' });
```
- us blob ki url link  bna
Step 3: Temporary URL Banana (createObjectURL)
Computer ki RAM ke andar us fake file (Blob) ka ek temporary link (URL) bana liya jata hai taaki browser usay access kar sakay.
```JavaScript
const url = URL.createObjectURL(blob);
```
- invisble button bnya 
Step 4: Invisible Link Bana kar Click Karwana (<a> tag)
Hum background mein chupke se ek HTML ka link (<a>) tag banate hain, usme wo temporary URL daalte hain, aur sath mein file ka naam (download="my-notes.md") set karte hain. Phir JavaScript se usay click() karwa dete hain jisse download shuru ho jata hai.
```jsx
const a = document.createElement('a'); // 1. Link banaya
a.href = url;                          // 2. URL lagaya
a.download = 'my-notes.md';            // 3. File ka naam diya
a.click();      // 4. Automatic click karwaya (Download start!)

URL.revokeObjectURL(url);
```
- then orginal button sy connect kro usko 

# Background Animation NOTES 
## CANVAS CREATION SNIPPET 1 with skeleton
```
"use client"
import React, {useEffect,useRef} from "react";

function practise_animate(){
    //1 canvas ko pkrna chimti ref sy
    const canvasRef = useRef(null);

    useEffect(()=>{
        // 2. control room
        const canvas = canvasRef.current;
        if(!canvas) return;
        const ctx= canvas.getContext("2d");
        if(!ctx) return;
        
        // 3. cleanup function 
        return()=>{
            
        }
    },[]);


    return(
      <canvas ref={canvasRef}
       className="absolute inset-0 w-full h-full pointer-events-none z-0"
      >

      </canvas>   
    )
}

export default practise_animate;

```
### MOUSE SNIPPET 2  TRACKING 
detail on notes of pages  ye use effect ke andr ayga 
```
    // 1. Mouse ki state (Data save karne ka dabba)
    const mouse = {
      x: -1000, //starting point
      y: -1000,
      targetX: -1000, //ending point 
      targetY: -1000,
      active: false,
    };

    // 2. Mouse Move Hone Par: Canvas ke mutabiq coordinates nikalna takybher screen or canva ke coordinate align hogy
    const handleMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.targetX = e.clientX - rect.left;
      mouse.targetY = e.clientY - rect.top;
      mouse.active = true;
    };

    // 3. Mouse Screen Se Baahir Jane Par: Reset karna
    const handleMouseLeave = () => {
      mouse.active = false;
      mouse.targetX = -1000;
      mouse.targetY = -1000;
    };

    // 4. Mobile Screen Par Touch Track Karna
    const handleTouchMove = (e) => {
      if (e.touches.length > 0) { // ek finger ha ye multiple fingers ha 
        const rect = canvas.getBoundingClientRect();
        mouse.targetX = e.touches[0].clientX - rect.left;
        mouse.targetY = e.touches[0].clientY - rect.top;
        mouse.active = true;
      }
    };

    // 5. Browser Events standard tracking start karna
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseleave", handleMouseLeave);
    
    // clean up function  ha 
      return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("touchmove", handleTouchMove);
    };

```
### 📦 Snippet 3: The Smart Canvas Resizer and Resolution adjusment
ye useEffect ka andr ayga isky nechy
**canvas resolution adjusting ke lia**
mtlb phly andr ki resolution set ki , phr bahar ki width  set ki lkn andr ki element brushing sy blurring mtlb smooth nai hoti is liya paint brush ko andr ke hisab pixl sy adjust kia hmny hha 
```
    // 1. Resolution aur dimensions track karne ke liye variables
    let width = 0;
    let height = 0;
    let dpr = 1; // Device Pixel Ratio for safety when program runs at start

    // 2. Resize function jo screen ke pixels ko auto-adjust karega
    const resize = () => {
      if (!canvas.parentElement) return;

      // Canvas ke parent container (div/section) ka size naapna
      width = canvas.parentElement.clientWidth; // agr full scroll bar window browser screen chy to inner.width use kro jo dosry file me hint ha
      height = canvas.parentElement.clientHeight;
      
      // Screen ki screen quality (pixel density) naapna
      dpr = window.devicePixelRatio || 1;  // Browser run-time par real screen quality se value auto-update karna  future ke lia.

      // Sharpness Fix: Canvas ke andar ke actual pixels barhana
      canvas.width = width * dpr; // yahan multiply na kry to drawing blurry ho jati  ,pixel achy hpgaty ha 4k devices ke lia 
      // inner resolutionn ha ye browser screen ki 
      canvas.height = height * dpr;

      // CSS display size ko fix rakhna ye screen canvas ki outer size ha   
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      // Paintbrush (ctx) ko scale karna taake drawing ultra-sharp ho
      ctx.scale(dpr, dpr); // screen sqeuze ya bry hoony pr scale rhy, 500px ke hisab sy 250px na kry blky 500px pr draw kry ,ye mltiply krta ha  usy pixels me paint krta ha
    };


    // isy phly animation array packet bny gy
    // 4. Engine ke chalne ka global time counter variable
    let time = 0;
    let animationFrameId;

    const render = () => {
      time += 1;

      // Mouse standard smoothing (Lerp effect)
      mouse.x += (mouse.targetX - mouse.x) * 0.1;
      mouse.y += (mouse.targetY - mouse.y) * 0.1;
       
        // const lineAlpha = (1 - dist / 130) * 0.15; // alpha rgba color ka formula ha
          
      // ERASER: Purani drawing ko bilkul saaf karna
      ctx.clearRect(0, 0, width, height);

       
      // yha pr for loop sy 60fps rendering hogy  array packet ki ctx brush ke sath



       // Engine ko batana ke agla frame dobara run kare 60fps
       animationFrameId = requestAnimationFrame(render);
    }
    // 1. Main Render Function (Jo 1 second mein 60 dafa chalega)
    // 3. Pehli dafa auto-run karna aur window par listener lagana
    resize();
    window.addEventListener("resize", resize);
    render();
    return()=>{
            window.removeEventListener("mousemove",handleMouseMove)
            window.removeEventListener("mouseleave",handleMouseLeave)
            window.removeEventListener("touchmove",handleTouchMove)
            window.removeEventListener("resize",resize)
            cancelAnimationFrame(animationFrameId)
        }

```
## ANimataion creation and running 
for smooth animation , always (for loop  one time no. of objects) then repeat by animationframe 60fps ke andr hoga 
### animation pack 1 mouse 
render ke andr mouse lerping ke nechy
```
// 3. Mouse Se Target Tak Line Draw Karna
  ctx.beginPath();
  ctx.moveTo(mouse.x, mouse.y);
  ctx.lineTo(mouse.targetX, mouse.targetY);
  ctx.strokeStyle = `rgba(107, 237, 14, 1)`; // Direct clean RGBA color
  ctx.lineWidth = 1.5;
  ctx.stroke();
```

### animaton pack 2 mouse
mouse sy  connect kry dots ko kistrah bhgana ha 

to sb sy phly ye kro
// sb khuch render ke andr hoga  phla loop ke bad ye snippet dalna 
```
// Mouse Repulsion & Connection logic
        if (mouse.active) {
          const dx = mouse.x - n.x;
          const dy = mouse.y - n.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          
          // Agar mouse node ke paas ho (150px ke andar)
          if (dist < 150) {
            // 1. Mouse se Node tak line draw karo
            const lineAlpha = (1 - dist / 150) * 0.4;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.strokeStyle = `rgba(6, 182, 212, ${lineAlpha})`; // Cyan connection line
            ctx.lineWidth = 1.5;
            ctx.stroke();

            // 2. Mouse ke hilne se nodes ko push karna (Interactive Physics)
            const force = (150 - dist) * 0.02;
            const angle = Math.atan2(dy, dx);
            n.x -= Math.cos(angle) * force;
            n.y -= Math.sin(angle) * force;
          }}
```
phr is ky bad dosra loop same rhy ga pr mouse cursor ring bna dena 
```
// Position update
        n.x += n.vx;
        n.y += n.vy;

        // Wall Bounce System (Deewar se takra kar wapas aana)
        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;
// dosra loop start hoga or isky bad ring wala snippet looop ke bhaer , baki sb khuch same rhy ga ...
 // Mouse Cursor Ring Effect
      if (mouse.active) {
        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, 8, 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(6, 182, 212, 0.6)";
        ctx.lineWidth = 2;
        ctx.stroke();
      }
```
### paint brush 1
line draw krna bss 
```
 const lineAlpha = (1 - dist / 130) * 0.15;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(n2.x, n2.y);
           // Fix 2: Backticks Ke Sath Safe RGBA Syntax
            ctx.strokeStyle = `rgba(107, 237, 14, ${lineAlpha})`;
            ctx.lineWidth = 48;
            ctx.stroke();
```
### paint brush 2 
circle draw krna 
```
// Single Node Point Draw Karna
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 5);
        ctx.fillStyle = `${n.color}0.7)`;
        ctx.fill();
```
### The dots  array  packet  when dots need in the background everywhere .
array packet object bnaya (jo screen par everywhere spread hoga) .lkn phly variable declares kr kitny. variables and array packets always render ke function ke baher hoga h
 chy 
**varible setup**
```
const threadsCount = 18;
const threadColors = [
    "rgba(99, 102, 241, ",  // Indigo
    "rgba(6, 182, 212, ",   // Cyan
    "rgba(139, 92, 246, ",  // Violet
    "rgba(59, 130, 246, "   // Blue
];
```
**array object packet**
array packet render function ke baher hoga 
```
 3. Loop chala kar 35 Floating Dots (Nodes) ka data dabba banana
    const nodeCount = 35;
    const nodes = Array.from({ length: nodeCount }).map(() => ({
      x: Math.random() * (width || 800),        // Screen par random X jagah
      y: Math.random() * (height || 600),       // Screen par random Y jagah
      vx: (Math.random() - 0.5) * 0.5,          // Left ya right ghoomne ki random speed
      vy: (Math.random() - 0.5) * 0.5,          // Upar ya neeche ghoomne ki random speed
      radius: 1.5 + Math.random() * 2,          // Dot ka size (chota-bada)
      color: threadColors[Math.floor(Math.random() * threadColors.length)],
    }));
```
**summary**
2. Part A: Floating Dots (nodes) Ka Data
- Yeh snippet screen par floating dots (nodes) ke 35 objects banata hai. Har dot ka profile yeh hota hai:
* x: Math.random() * (width || 800): Screen ki width ke andar random $X$-position.
* y: Math.random() * (height || 600): Screen ki height ke andar random $Y$-position.
* vx: (Math.random() - 0.5) * 0.5: Velocity ($X$-axis ki speed). 
* Math.random() - 0.5 isliye kiya taake answer positive (right side) ya negative (left side) dono me aa sake.
* vy: (Math.random() - 0.5) * 0.5: Velocity ($Y$-axis ki speed—upar ya neeche move karne ke liye).
* radius: Dot kitna bada dikhega ($1.5\text{px}$ se $3.5\text{px}$).
* color: threadColors array mein se random color pick karta hai.
**render function me for loop se draw hoga**
ye for loop ek dfa chly gy sirf nodes points ko phlana ke lia agr engine stop howa  , bar bar ye animateframeengine sy chly ga agr wo stop na kry to .jb tak engine chly ga 
```
// ==========================================
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        n.x += n.vx; // X position badalna
        n.y += n.vy; // Y position badalna
           // Wall Bounce System (Deewar se takra kar wapas aana)
        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;
       
        // Auto Connection Line Check (Nested Loop)
        for (let j = i + 1; j < nodes.length; j++) {
          const n2 = nodes[j];
          //phly node point sy dosry node point tk ka distance 
          const dx = n.x - n2.x;
          const dy = n.y - n2.y;
          const dist = Math.sqrt(dx * dx + dy * dy); // Distance Formulla

          // Agar faasla 130px se kam hai toh line khincho
          if (dist < 130) {
            const lineAlpha = (1 - dist / 130) * 0.15;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(n2.x, n2.y);
           // Fix 2: Backticks Ke Sath Safe RGBA Syntax
            ctx.strokeStyle = `rgba(107, 237, 14, ${lineAlpha})`;
            ctx.lineWidth = 48;
            ctx.stroke();
          }
          
          
        }}
```


### Snippet 4: the waves and Dot most Important 
1. Array.from({ length: 35 }).map(...) Yeh Kya Naya Syntax Hai?
Aap ne shayad traditional for loop dekha hoga:

Naye modern JavaScript mein Array.from({ length: 35 }).map(...) ka matlab hota hai:

"Khaali 35 dabbe (Array) banao aur .map() ke zariye har dabbe mein aik unique object daal do."

- **Canvas Wave Data (Notes)**
- **Data Object Setup:**

- **yRatio & phase:** Screen par wave ki position (jagah) aur starting angle set karte hain taake 18 lines ek doosre ke upar overlap na hoon.

- **amplitude, pulsePos & pulseSpeed:** Wave ki height (gehrai) aur uske upar sliding glowing dot ki location/speed customize karte hain.


**wavy lines setup**
- yRatio (Vertical Spacing / Position):
* Code: 0.15 + (i / threadsCount) * 0.7
* Kaam: Is mein i (index $0$ se $17$) use ho raha hai. Yeh 18 lines ko screen par upar se neeche barabar gap mein set karta hai ($15\%$ height se $85\%$ height tak). Agar yeh nahi karenge, toh saari 18 lines screen ke bilkul center mein aik doosre ke upar chhip jayengi.
- amplitude (Wave Ki Ounchai / Peak):
* Code: 25 + Math.random() * 35
* Kaam: Sine wave ka pahad (peak) kitna ooncha ya gehra banega ($25\text{px}$ se $60\text{px}$ tak).
- pulsePos & pulseSpeed (Glow Dot Motion):
* pulsePos ($0$ se $1$): Wave ki line ke upar aik bright chamakne wala glowing dot (pulse) travel karta hai. Yeh batata hai ke woh dot abhi line ke kis hisse par hai ($0.5$ matlab line ke theek center mein).
* pulseSpeed: Woh glowing dot line ke upar kitni speed se left-to-right travel karega.
```
 // 2. Loop chala kar 18 Waves ke alag-alag data dabbe banana
    const threads = Array.from({ length: threadsCount }).map((_, i) => ({
      yRatio: 0.15 + (i / threadsCount) * 0.7, // Wave screen par upar hogi ya neeche?
      amplitude: 25 + Math.random() * 35,       // Wave ki height (kitna uncha koodegi)
      frequency: 0.003 + Math.random() * 0.004, // Wave ki chorai (kitni siri-siri hogi)
      speed: 0.008 + Math.random() * 0.012,     // Wave ke chalne ki raftar
      phase: Math.random() * Math.PI * 2,       // Wave ki starting point angle
      color: threadColors[i % threadColors.length], // Array mein se match karta color
      alpha: 0.15 + Math.random() * 0.25,       // Wave ka dundhla-pan (Opacity)
      thickness: 1.2 + Math.random() * 1.5,     // Wave ki deewar ki motai
      pulsePos: Math.random(),                  // Wave par chamakne wale dot ki jagah
      pulseSpeed: 0.002 + Math.random() * 0.004,// Us chamakne wale dot ki speed
    }));
```
Wae ka packet chlany ke lia or sath uska mathematical calcualtions 
```
threads.forEach((t) => {
        t.phase += t.speed; // Wave ko aage chalane ke liye phase barhana
        t.pulsePos = (t.pulsePos + t.pulseSpeed) % 1; // Pulse dot ki position move karna

        const points = [];
        const baseY = height * t.yRatio;
        const segmentCount = 50; // Wave ko 50 tukdon mein todna smooth banane ke liye
        const stepX = width / segmentCount;

        // Wave ka path (rasta) calculate karna
        for (let s = 0; s <= segmentCount; s++) {
          const px = s * stepX;
          
          // Maths wave calculation (Math.sin + Math.cos)
          let wave =
            Math.sin(px * t.frequency + t.phase) * t.amplitude +
            Math.cos(px * t.frequency * 0.7 - t.phase * 0.5) * (t.amplitude * 0.4);

          // Mouse Interactive Force (Mouse dekh kar wave ka darna)
          if (mouse.active) {
            const mdx = px - mouse.x;
            const mdy = baseY + wave - mouse.y;
            const mDist = Math.sqrt(mdx * mdx + mdy * mdy);
            if (mDist < 220) {
              const force = (1 - mDist / 220) * 45; // 220px ke andar aane par push force
              wave += mdy > 0 ? force : -force;
            }
          }

          points.push({ x: px, y: baseY + wave });
        }

        // Pure Developer Trick: Wave points ko aapas mein Curve ke sath jodna
        ctx.beginPath();
        ctx.moveTo(points[0].x, points[0].y);
        for (let p = 1; p < points.length - 1; p++) {
          const xc = (points[p].x + points[p + 1].x) / 2;
          const yc = (points[p].y + points[p + 1].y) / 2;
          ctx.quadraticCurveTo(points[p].x, points[p].y, xc, yc); // Smooth Bezier Curve
        }
        ctx.strokeStyle = `${t.color}${t.alpha})`;
        ctx.lineWidth = t.thickness;
        ctx.stroke();

        // Wave ke upar travel karne wala Data Pulse bead
        const pulseIndex = Math.floor(t.pulsePos * (points.length - 1));
        const pulsePt = points[pulseIndex];
        if (pulsePt) {
          ctx.beginPath();
          ctx.arc(pulsePt.x, pulsePt.y, 2.5, 0, Math.PI * 2);
          ctx.fillStyle = `${t.color}1)`;
          ctx.fill();
        }
      });

```
