import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react';

const RelationshipCounter = () => {
  const startDate = new Date(2026, 6, 4, 4, 0, 0); // 4 Julai 2026, 4:00 AM
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const diff = now.getTime() - startDate.getTime();
  
  const days = Math.floor(Math.max(0, diff) / (1000 * 60 * 60 * 24));
  const hours = Math.floor((Math.max(0, diff) % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((Math.max(0, diff) % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((Math.max(0, diff) % (1000 * 60)) / 1000);

  return (
    <div className="mt-6 p-4 md:p-6 bg-[#FFF1F2] border-2 border-[#E11D48] shadow-[4px_4px_0px_#E11D48] w-full max-w-[320px]">
      <div className="text-[10px] font-bold uppercase tracking-widest text-[#E11D48] mb-3 text-center">Tempoh Kebahagiaan:</div>
      <div className="flex gap-2 md:gap-4 justify-center items-center">
        <div className="flex flex-col items-center min-w-[45px]">
          <span className="text-2xl md:text-3xl font-black text-[#1a1a1a]">{days}</span>
          <span className="text-[9px] uppercase font-bold text-[#E11D48]">Hari</span>
        </div>
        <div className="text-[#1a1a1a] font-bold text-xl mb-4">:</div>
        <div className="flex flex-col items-center min-w-[45px]">
          <span className="text-2xl md:text-3xl font-black text-[#1a1a1a]">{hours}</span>
          <span className="text-[9px] uppercase font-bold text-[#E11D48]">Jam</span>
        </div>
        <div className="text-[#1a1a1a] font-bold text-xl mb-4">:</div>
        <div className="flex flex-col items-center min-w-[45px]">
          <span className="text-2xl md:text-3xl font-black text-[#1a1a1a]">{minutes}</span>
          <span className="text-[9px] uppercase font-bold text-[#E11D48]">Minit</span>
        </div>
        <div className="text-[#1a1a1a] font-bold text-xl mb-4">:</div>
        <div className="flex flex-col items-center min-w-[45px]">
          <span className="text-2xl md:text-3xl font-black text-[#1a1a1a]">{seconds}</span>
          <span className="text-[9px] uppercase font-bold text-[#E11D48]">Saat</span>
        </div>
      </div>
      <div className="text-[11px] italic text-[#4b5563] mt-4 font-serif text-center border-t border-[#FB7185] pt-2">
        Mula genap pada 4/7/2026 - 4:00 AM 🌸
      </div>
    </div>
  );
};

const FloatingHearts = () => {
  const hearts = Array.from({ length: 20 });
  return (
    <div className="fixed inset-0 pointer-events-none z-10 overflow-hidden">
      {hearts.map((_, i) => {
        const left = `${Math.random() * 100}vw`;
        const animationDuration = Math.random() * 2 + 3;
        const delay = Math.random() * 2;
        return (
          <motion.div
            key={i}
            initial={{ y: '100vh', scale: 0.5, opacity: 1 }}
            animate={{ y: '-10vh', scale: 1.5, opacity: 0 }}
            transition={{
              duration: animationDuration,
              delay: delay,
              repeat: Infinity,
              ease: 'linear',
            }}
            className="absolute text-[#FB7185] text-2xl opacity-70"
            style={{ left }}
          >
            ❤️
          </motion.div>
        );
      })}
    </div>
  );
};

export default function App() {
  const [isSuccess, setIsSuccess] = useState(false);
  const [noBtnPos, setNoBtnPos] = useState<{ top: number; left: number } | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const noBtnRef = useRef<HTMLButtonElement>(null);

  const moveNoButton = () => {
    if (!containerRef.current || !noBtnRef.current) return;
    const container = containerRef.current;
    const btn = noBtnRef.current;
    
    const containerWidth = container.clientWidth;
    const containerHeight = container.clientHeight;
    
    const btnWidth = btn.clientWidth || 100;
    const btnHeight = btn.clientHeight || 50;

    const padding = 20;
    const randomX = Math.random() * (containerWidth - btnWidth - padding * 2) + padding;
    const randomY = Math.random() * (containerHeight - btnHeight - 200) + 100; 

    setNoBtnPos({ left: randomX, top: randomY });
  };

  const handleYes = () => {
    setIsSuccess(true);
  };

  return (
    <div 
      ref={containerRef}
      className="min-h-screen bg-[#FFF1F2] text-[#1a1a1a] font-sans flex flex-col justify-between p-6 md:p-12 box-border border-[8px] md:border-[12px] border-[#FB7185] relative overflow-hidden w-full h-full"
    >
      {isSuccess && <FloatingHearts />}
      
      <div className="absolute text-[120px] md:text-[240px] text-[rgba(251,113,133,0.15)] -z-10 top-1/2 right-[5%] -translate-y-1/2 rotate-12 pointer-events-none">
        ❤
      </div>

      <header className="z-10 relative pointer-events-none">
        <div className="text-[10px] md:text-[12px] font-bold uppercase tracking-[0.2em] text-[#FB7185] mb-2">
          Warkah Untuk:
        </div>
        <h1 className="text-[60px] md:text-[100px] lg:text-[140px] leading-[0.85] font-black tracking-tighter uppercase m-0 relative">
          SUFI<br/>SOLEHAH<br/>
          <span className="font-serif italic font-normal normal-case tracking-normal text-[#E11D48]">
            Mohd Soffian
          </span>
        </h1>
      </header>

      <main className="grid grid-cols-1 md:grid-cols-2 gap-10 items-end mt-auto mb-10 z-10">
        {!isSuccess ? (
          <div className="bg-white p-6 md:p-10 border border-[#1a1a1a] shadow-[8px_8px_0px_#FB7185] md:shadow-[12px_12px_0px_#FB7185]">
            <div className="text-[10px] md:text-[12px] font-bold uppercase tracking-[0.2em] text-[#FB7185] mb-3">Soalan Penting</div>
            <h2 className="text-2xl md:text-[32px] my-3 leading-[1.2] font-bold">Awak sayang saya tak? 🥺</h2>
            <div className="flex gap-4 md:gap-5 mt-8 h-[50px] items-center">
              <button
                id="btn-yes"
                onClick={handleYes}
                className="px-6 py-3 md:px-8 md:py-4 text-[16px] md:text-[18px] font-bold border-2 border-[#1a1a1a] cursor-pointer bg-[#E11D48] text-white z-20 hover:bg-[#be123c] active:scale-95 transition-all w-fit h-fit"
              >
                Mestilah!
              </button>
              <button
                id="btn-no"
                ref={noBtnRef}
                onMouseEnter={moveNoButton}
                onTouchStart={(e) => { e.preventDefault(); moveNoButton(); }}
                onClick={moveNoButton}
                className="px-6 py-3 md:px-8 md:py-4 text-[16px] md:text-[18px] font-bold border-2 border-[#1a1a1a] cursor-pointer bg-white text-[#1a1a1a] z-50 transition-all duration-200 w-fit h-fit"
                style={noBtnPos ? { position: 'absolute', left: `${noBtnPos.left}px`, top: `${noBtnPos.top}px` } : {}}
              >
                Taknak
              </button>
            </div>
          </div>
        ) : (
          <div className="bg-white p-6 md:p-10 border border-[#1a1a1a] shadow-[8px_8px_0px_#FB7185] md:shadow-[12px_12px_0px_#FB7185] flex flex-col justify-center items-center">
            <motion.div
              animate={{ y: [0, -15, 0], scale: [1, 1.1, 1] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
              className="text-[60px] md:text-[80px] mb-4"
            >
              💖
            </motion.div>
            <div className="text-[20px] md:text-[28px] text-[#E11D48] font-bold tracking-tight uppercase text-center leading-tight">
              I Love You More!
            </div>
            <div className="text-[14px] md:text-[16px] font-serif italic text-[#1a1a1a] mt-3 text-center">
              Sufi Solehah Binti Mohd Soffian 🥰<br/>
              Terima kasih sebab selalu ada.
            </div>
            <RelationshipCounter />
          </div>
        )}

        <div className="text-right pb-5 hidden md:block z-10 pointer-events-none">
          <p className="font-serif italic text-[18px] lg:text-[20px] text-[#4b5563] leading-[1.6] max-w-[400px] ml-auto">
            "Setiap hari saya bersyukur awak ada dalam hidup saya. Terima kasih sebab selalu sabar dengan saya."
          </p>
        </div>
      </main>

      <footer className="z-10 relative pointer-events-none">
        <div className="h-[2px] bg-[#1a1a1a] w-full my-4 md:my-6"></div>
        <div className="flex flex-col md:flex-row justify-between items-center text-[10px] md:text-[14px] font-bold tracking-[0.05em] uppercase gap-2 md:gap-0">
          <div>Ikhlas daripada Seseorang</div>
          <div>2026 &bull; MOHAMAD FIKRIE</div>
        </div>
      </footer>
    </div>
  );
}
