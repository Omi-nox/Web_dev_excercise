"use client"
import React, {useEffect,useRef} from "react";

function Practise_animate(){
    //1 canvas ko pkrna chimti ref sy
    const canvasRef = useRef(null);

    useEffect(()=>{
        // 2. control room
        const canvas = canvasRef.current;
        if(!canvas) return;
        const ctx= canvas.getContext("2d");
        if(!ctx) return;
        
           // 1. Mouse ki state (Data save karne ka dabba)
    const mouse = {
      x: -1000,
      y: -1000,
      targetX: -1000,
      targetY: -1000,
      active: false,
    };

    // 2. Mouse Move Hone Par: Canvas ke mutabiq coordinates nikalna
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
      if (e.touches.length > 0) {
        const rect = canvas.getBoundingClientRect();
        mouse.targetX = e.touches[0].clientX - rect.left;
        mouse.targetY = e.touches[0].clientY - rect.top;
        mouse.active = true;
      }
    };

    // 5. Browser Events standard tracking start karna
    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("mouseleave", handleMouseLeave);
    window.addEventListener("touchmove", handleTouchMove);



        // 3. cleanup function     // 1. Resolution aur dimensions track karne ke liye variables
    let width = 0;
    let height = 0;
    let dpr = 1; // Device Pixel Ratio

    // 2. Resize function jo screen ke pixels ko auto-adjust karega
    const resize = () => {
      if (!canvas.parentElement) return;

      // Canvas ke parent container (div/section) ka size naapna
      width = canvas.parentElement.clientWidth;
      height = canvas.parentElement.clientHeight;
      
      // Screen ki screen quality (pixel density) naapna
      dpr = window.devicePixelRatio || 1;

      // Sharpness Fix: Canvas ke andar ke actual pixels barhana
      canvas.width = width * dpr;
      canvas.height = height * dpr;

      // CSS display size ko fix rakhna
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;

      // Paintbrush (ctx) ko scale karna taake drawing ultra-sharp ho
      ctx.scale(dpr, dpr);
    };
     // 1. AI Threads (Waves) ke rangon ka palette
    const threadsCount = 18;
    const threadColors = [
      "rgba(99, 102, 241, ",  // Indigo (#6366f1)
      "rgba(6, 182, 212, ",   // Cyan (#06b6d4)
      "rgba(139, 92, 246, ",  // Violet (#8b5cf6)
      "rgba(59, 130, 246, ",  // Blue (#3b82f6)
    ];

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
    // array packet nodes for mouse arounding 
    const nodeCount = 45;
   
    // 3. Loop chala kar 35 Floating Dots (Nodes) ka data dabba banana
    const nodes = Array.from({ length: nodeCount }).map(() => ({
      x: Math.random() * (width || 800),        // Screen par random X jagah
      y: Math.random() * (height || 600),       // Screen par random Y jagah
      vx: (Math.random() - 0.5) * 0.5,          // Left ya right ghoomne ki random speed
      vy: (Math.random() - 0.5) * 0.5,          // Upar ya neeche ghoomne ki random speed
      radius: 1.5 + Math.random() * 2,          // Dot ka size (chota-bada)
      color: threadColors[Math.floor(Math.random() * threadColors.length)],
    }));

    // 4. Engine ke chalne ka global time counter variable
    let time = 0;
    let animationFrameId;
    // 1. Main Render Function (Jo 1 second mein 60 dafa chalega)
    const render = () => {
      time += 1;

      // Mouse standard smoothing (Lerp effect)
      mouse.x += (mouse.targetX - mouse.x) * 0.1;
      mouse.y += (mouse.targetY - mouse.y) * 0.1;

      // ERASER: Purani drawing ko bilkul saaf karna
      ctx.clearRect(0, 0, width, height);

      // ==========================================
      // PART A: FLOATING NODES & CONNECTIONS DRAW KARNA
      // ==========================================
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        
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
          }
        }

        // Position update
        n.x += n.vx;
        n.y += n.vy;

        // Wall Bounce System (Deewar se takra kar wapas aana)
        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;

        // Auto Connection Line Check (Node to Node)
        for (let j = i + 1; j < nodes.length; j++) {
          const n2 = nodes[j];
          const dx = n.x - n2.x;
          const dy = n.y - n2.y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 130) {
            const lineAlpha = (1 - dist / 130) * 0.25;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(n2.x, n2.y);
            ctx.strokeStyle = `rgba(99, 102, 241, ${lineAlpha})`; // Indigo connection line
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }

        // Single Node Point Draw Karna
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.radius, 0, Math.PI * 2);
        ctx.fillStyle = `${n.color}0.8)`;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(n.x+n.x+n.x+n.y+n.y+n.y, n.y+n.y+n.y+n.x+n.x+n.x, n.radius, 0, Math.PI *15);
        ctx.fillStyle = `${n.color}0.8)`;
        ctx.fill();
      }

      // Mouse Cursor Ring Effect
      if (mouse.active) {
        ctx.beginPath();
        ctx.arc(mouse.x, mouse.y, 8, 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(6, 182, 212, 0.6)";
        ctx.lineWidth = 2;
        ctx.stroke();
      }

      // Engine ko batana ke agla frame dobara run kare
      animationFrameId = requestAnimationFrame(render);  
    }
    // 3. Pehli dafa auto-run karna aur window par listener lagana
    resize();
    window.addEventListener("resize", resize);
    render();

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none z-0"
    />
  );
}

export default Practise_animate;

