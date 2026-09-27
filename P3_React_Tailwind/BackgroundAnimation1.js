"use client"
import { useEffect, useRef } from "react"

class Particles {//1 fisrt yha se
    //class ka constructor ek dffa chly ga
    constructor(canvasWidth) {
        this.canvasWidth = canvasWidth;
        this.x = Math.random() * canvasWidth;
        this.y = 0;
        this.speedY = Math.random() * 2 + 0.5;
        this.speedX = Math.random() * 2 - 1;
        this.size = Math.random() * 3 + 1;

    }
    update(canvasHeight) { //height updation ka function
        this.y += this.speedY;
        this.x += this.speedX;

        if (this.y > canvasHeight) {
            this.y = 0;
            this.x = Math.random() * this.canvasWidth
        }
    }

    draw(ctx) {// drowing ka nakhra  ctx na canva pr jha draw krna ha
        ctx.fillStyle = "rgba(255,182,193,0.7)"; // brush ka color
        ctx.beginPath();// new drawing start krna ha
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2)// x,y pos or size crcle ka, pi*2 ka mtlb 360
        ctx.fill();// color ko fill krna ha arc ko circle ko , ye stroke ha
    }
}

export default function BackgroundAnimation() {
    const canvasRef = useRef(null);  //2 yha pr
    // document.getElementById('myCanvas'). Lekin React mein hum direct DOM ko touch nahi karte.
    //  React hume aik chimti (tweezers) deta hai jisko useRef() kehte hain.
    // ref use for to store reference canvas ya html tag pkrny ke lia


    useEffect(() => {// 3. thenn yha pr aya 

        const particlesArray = [];
        const numbersofParticles = 50;
        const canvas = canvasRef.current; //crrent canvas fetch/pkr ny ke lia like  document.getElementById kro
        const ctx = canvas.getContext("2d"); // chart pr likhny ke lia pen/brush , we gona write throgh js, canva yha store krdia
        // ye chart ke full screen cover krtaha 
        const resizeCanvas = () => {
            canvas.width = window.innerWidth; // chart ki width mobile ya laptop ke jitny screen ha us k barabr
            canvas.height = window.innerHeight; //chart ki height mobile ya laptop ke jitny screen ha us k barabr
        };
        resizeCanvas();
        window.addEventListener("resize", resizeCanvas);
        // yeh loop sirf ek dfa chly ga ta k 50 particles Array mein store hojaen is lo ,or array ek dfa bny ga
        for (let i = 0; i < numbersofParticles; i++) {
            particlesArray.push(new Particles(canvas.width)); // constructor ke zriya uska obj ke sary detail mil jaty ha 
            // or automatically memory me save horha ha array me by reference object
        }

        let animationFrameId;

        const render = () => { //Eraser purani drawing ko mitana taky colors gich mich na hogy for new line
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            particlesArray.forEach((item) => {
                item.update(canvas.height);
                // ye array ke andr store values ki sae object refernce lekr
                // uske method ko call krky whi values add up krky change krdeta ha 
                item.draw(ctx); //ctx ko bol yha yha draw kr
            })
            animationFrameId = requestAnimationFrame(render);// loop lagatar chly waka engine setInterval ke ult ha....
            //  Yeh browser ka built-in function hai jo render naam ke function ko baar baar (aik second mein 60 dafa)
            // 50 particles ke lia chl rha ha 
            // automatic chalata rehta hai. Isi wajah se cheezain hilti hui nazar aati hain.

        };
        render();

    }, [])
    return ( //2. then yha pr aya 
        <canvas //html ka built-in tag ha boss khali chart
            ref={canvasRef} // listen React capture him thorough tweexer
            className="fixed top-0 left-0 w-full h-full -z-[10] pointer-events-none"
        />
    )
}
// Smart Engine: Browser ne hume requestAnimationFrame(render) diya. Yeh kehta hai: "Jab user ki screen refresh hone ke liye tayar ho (60Hz screen par har 16 millisecond baad), mujhe batao, main tabhi naya frame draw karunga."
// Auto-Pause (Kamaal ka feature): Agar aapka user e-commerce site khol kar kisi doosray tab par chala jaye (ya browser ko minimize kar de), to yeh loop khud-ba-khud ruk jata hai. Is se user ka laptop slow nahi hota aur battery bachti hai.