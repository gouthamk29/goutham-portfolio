import { FileUser } from "lucide-react";
import { useEffect, useRef } from "react";
import './../styles/hero.css'
export function Hero(){

  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(()=>{
    
    const canvas = canvasRef.current;
    if(!canvas) return;
    const ctx = canvas?.getContext('2d');

    if(!ctx){
      return;
    }

    const resize = () =>{
      const dpr = window.devicePixelRatio || 1;
      canvas.width = canvas.clientWidth *dpr;
      canvas.height = canvas.clientHeight *dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    };

    resize();
    window.addEventListener("resize",resize);


    class Circle {
      x: number
      radius: number
      vx: number
      vy: number
      y: number
      red:number;
      blue:number;
      green:number;
      constructor(){
        this.radius = Math.random() * 6 + 3;
        this.x = Math.random() * canvas?.clientWidth!;
        this.y = Math.random() * canvas?.clientHeight!;
        this.vx = (Math.random()-0.5)*1.5;
        this.vy = (Math.random()-0.5)*1.5;
        this.red = Math.ceil(Math.random()*255);
        this.green = Math.ceil(Math.random()*255);
        this.blue = Math.ceil(Math.random()*255);
      }

      update(){
        this.x +=this.vx;
        this.y +=this.vy;

        if(this.x <= this.radius || this.x >= canvas?.clientWidth!-this.radius){
          this.vx *=-1;
        }

        if(this.y <= this.radius || this.y >= canvas?.clientHeight!-this.radius){
          this.vy *=-1;
        }
      }

      draw(){
        ctx?.beginPath();
        ctx?.arc(this.x,this.y,this.radius,0,Math.PI*2);
        ctx!.fillStyle = "rgba(255,255,255,0.6)";
        ctx!.fillStyle = `rgba(${this.red},${this.green},${this.blue},0.6)`
        ctx?.fill();
      }
    }

    const circles = Array.from({length:80},()=>new Circle());

    const animate = ()=>{
      ctx.clearRect(0, 0, canvas.width, canvas.height);


      circles.forEach(circle=>{
        circle.update();
        circle.draw();
      });

      requestAnimationFrame(animate);
    }
    animate();
    return ()=>{
      window.removeEventListener('resize',resize);
    }
  },[]);


  return <main className='hero-wrapper'>
            <canvas ref={canvasRef} className='canvas-element'/>
            <p className='hero-intro-main'> Hi There,<br/>
              I'm Goutham, A Web Developer.
            </p>
            <div className='hero-section-p'>
              <p>I specialise in building Full stack web application.</p>
              <div className='hero-btn'>
                <button className='hero-resume-button' 
                   onClick={() => window.open("https://drive.google.com/file/d/1DcNM0sVEceqSADiOYiqdRA_Q8G-QdzMW/view?usp=sharing", "_blank")}
                >
                  <FileUser/>
                  Resume
                  </button>
                <button className='hero-github-button'
                  onClick={()=>{window.open("https://github.com/gouthamk29/","_blank")}}
                >
                  <img src='./icons/github.svg' alt='github portfolio link' width='28' height='28'/>
                  Github
                  
                </button>
              </div>
            </div>
          </main>
}

