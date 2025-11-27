import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { DiyaLamp } from './SacredComponents';

// --- BAGMATI PRAVAAH (River of Light) ---
export const BagmatiRiver = () => {
  return (
    <div className="absolute bottom-0 left-0 right-0 h-32 overflow-hidden pointer-events-none z-0">
      <div className="absolute inset-0 bg-gradient-to-t from-stone-900 via-stone-900/50 to-transparent z-10" />
      
      {/* Moving Water Texture */}
      <motion.div 
        animate={{ x: [-100, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        className="absolute bottom-0 left-0 w-[200%] h-full opacity-30 flex"
      >
         {[...Array(2)].map((_, i) => (
           <div key={i} className="w-1/2 h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]" />
         ))}
      </motion.div>

      {/* Floating Diyas */}
      {[...Array(15)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute bottom-4"
          initial={{ x: "110vw", y: Math.random() * 40, opacity: 0 }}
          animate={{ 
            x: "-10vw", 
            y: [Math.random() * 40, Math.random() * 40 + 10, Math.random() * 40],
            opacity: [0, 1, 1, 0]
          }}
          transition={{ 
            duration: 15 + Math.random() * 20, 
            repeat: Infinity, 
            delay: Math.random() * 20,
            ease: "linear" 
          }}
        >
          <div className="relative w-4 h-3">
             <div className="absolute bottom-0 w-full h-2 bg-amber-800 rounded-b-full" />
             <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-orange-400 rounded-full blur-[1px] animate-pulse" />
             <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-4 h-4 bg-orange-500/30 rounded-full blur-sm" />
          </div>
        </motion.div>
      ))}
    </div>
  );
};

// --- PRAYER FLAGS ---
export const PrayerFlags = () => {
  const colors = ['#003893', '#FDFBF7', '#DC143C', '#008000', '#FFD700']; // Blue, White, Red, Green, Yellow
  
  return (
    <div className="absolute top-0 left-0 right-0 h-12 overflow-hidden pointer-events-none z-10 opacity-80">
      <svg className="w-full h-full" preserveAspectRatio="none">
        <path d="M0,0 Q50,20 100,0 T200,0 T300,0 T400,0 T500,0 T600,0 T700,0 T800,0 T900,0 T1000,0 V20 H0 Z" fill="none" stroke="rgba(0,0,0,0.1)" />
      </svg>
      <div className="flex w-[120%] -ml-4">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="w-12 h-10 mx-0.5 shadow-sm origin-top-left"
            style={{ 
              backgroundColor: colors[i % 5],
              clipPath: 'polygon(0 0, 100% 0, 100% 80%, 0 100%)'
            }}
            animate={{ rotate: [0, 5, 0] }}
            transition={{ 
              duration: 3 + Math.random(), 
              repeat: Infinity, 
              ease: "easeInOut",
              delay: i * 0.1
            }}
          >
             <div className="w-full h-full opacity-10 flex items-center justify-center text-[8px]">
               ॐ
             </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

// --- TIKA CONFETTI ---
interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: string;
  rotation: number;
  rotationSpeed: number;
  gravity: number;
  drag: number;
}

export const TikaConfetti = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles: Particle[] = [];
    const colors = ['#DC143C', '#FFD700', '#FFFFFF', '#FF0000']; // Red (Tika), Gold, White (Rice), Red

    for (let i = 0; i < 150; i++) {
      particles.push({
        x: canvas.width / 2,
        y: canvas.height / 2,
        vx: (Math.random() - 0.5) * 15,
        vy: (Math.random() - 0.5) * 15 - 5,
        size: Math.random() * 8 + 4,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * 360,
        rotationSpeed: (Math.random() - 0.5) * 10,
        gravity: 0.1,
        drag: 0.96
      });
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      particles.forEach((p, index) => {
        p.vy += p.gravity;
        p.vx *= p.drag;
        p.vy *= p.drag;
        p.x += p.vx;
        p.y += p.vy;
        p.rotation += p.rotationSpeed;

        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rotation * Math.PI) / 180);
        ctx.fillStyle = p.color;
        
        // Draw Tika shape (irregular circle) or Rice shape (oval)
        if (p.color === '#FFFFFF') {
           ctx.beginPath();
           ctx.ellipse(0, 0, p.size/2, p.size, 0, 0, 2 * Math.PI);
           ctx.fill();
        } else {
           ctx.fillRect(-p.size/2, -p.size/2, p.size, p.size);
        }
        
        ctx.restore();

        if (p.y > canvas.height) particles.splice(index, 1);
      });

      if (particles.length > 0) requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
       canvas.width = window.innerWidth;
       canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return <canvas ref={canvasRef} className="fixed inset-0 pointer-events-none z-50" />;
};

// --- SACRED DIYA RING (For Punya Kosh) ---
export const SacredDiyaRing = ({ count = 8 }: { count?: number }) => {
  return (
    <div className="relative w-64 h-64 mx-auto flex items-center justify-center">
      {/* Central Sacred Geometry */}
      <div className="absolute inset-0 bg-amber-500/10 rounded-full blur-3xl animate-pulse" />
      <div className="relative z-10 w-32 h-32 bg-stone-900 border-4 border-amber-500/30 rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(245,158,11,0.3)]">
         <div className="text-6xl text-amber-500 drop-shadow-md font-sacred">ॐ</div>
      </div>

      {/* Rotating Ring */}
      <div className="absolute inset-0 animate-spin-slow">
        {[...Array(count)].map((_, i) => {
          const angle = (i * 360) / count;
          const radius = 120; // px
          const x = radius * Math.cos((angle * Math.PI) / 180);
          const y = radius * Math.sin((angle * Math.PI) / 180);
          
          return (
            <div 
              key={i}
              className="absolute w-8 h-8 -ml-4 -mt-4 transform"
              style={{ 
                left: '50%', 
                top: '50%',
                transform: `translate(${x}px, ${y}px) rotate(${angle + 90}deg)`
              }}
            >
               <DiyaLamp size="sm" />
            </div>
          );
        })}
      </div>
      
      {/* Inner Rotating Ring (Counter) */}
      <div className="absolute inset-0 animate-spin-slow" style={{ animationDirection: 'reverse', animationDuration: '30s' }}>
        {[...Array(4)].map((_, i) => {
          const angle = (i * 360) / 4 + 45;
          const radius = 80;
          const x = radius * Math.cos((angle * Math.PI) / 180);
          const y = radius * Math.sin((angle * Math.PI) / 180);
          return (
            <div 
               key={i}
               className="absolute w-2 h-2 bg-amber-200 rounded-full blur-[1px]"
               style={{
                  left: '50%', 
                  top: '50%',
                  transform: `translate(${x}px, ${y}px)`
               }}
            />
          );
        })}
      </div>
    </div>
  );
};