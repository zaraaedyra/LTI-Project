"use client";

export function DecorativeLeaves() {
  return (
    <>
      {/* Top left leaves */}
      <svg className="absolute top-0 left-0 w-32 h-40 text-emerald-500/30 -rotate-12" viewBox="0 0 100 120">
        <path d="M30,100 Q20,60 40,30 Q60,10 70,40 Q75,70 50,90 Q35,100 30,100 Z" fill="currentColor" />
        <path d="M45,50 L50,90" stroke="currentColor" strokeWidth="2" fill="none" opacity="0.5" />
      </svg>
      <svg className="absolute top-10 left-20 w-20 h-28 text-emerald-600/25 rotate-12" viewBox="0 0 100 120">
        <path d="M30,100 Q20,60 40,30 Q60,10 70,40 Q75,70 50,90 Q35,100 30,100 Z" fill="currentColor" />
      </svg>
      
      {/* Top right leaves */}
      <svg className="absolute top-0 right-0 w-36 h-44 text-emerald-500/25 rotate-[30deg]" viewBox="0 0 100 120">
        <path d="M30,100 Q20,60 40,30 Q60,10 70,40 Q75,70 50,90 Q35,100 30,100 Z" fill="currentColor" />
        <path d="M45,50 L50,90" stroke="currentColor" strokeWidth="2" fill="none" opacity="0.5" />
      </svg>
      <svg className="absolute top-16 right-24 w-24 h-32 text-emerald-400/20 -rotate-6" viewBox="0 0 100 120">
        <path d="M30,100 Q20,60 40,30 Q60,10 70,40 Q75,70 50,90 Q35,100 30,100 Z" fill="currentColor" />
      </svg>
      
      {/* Bottom left leaves */}
      <svg className="absolute bottom-0 left-0 w-28 h-36 text-emerald-500/20 rotate-[150deg]" viewBox="0 0 100 120">
        <path d="M30,100 Q20,60 40,30 Q60,10 70,40 Q75,70 50,90 Q35,100 30,100 Z" fill="currentColor" />
      </svg>
      <svg className="absolute bottom-12 left-16 w-16 h-24 text-amber-500/15 rotate-[170deg]" viewBox="0 0 100 120">
        <path d="M30,100 Q20,60 40,30 Q60,10 70,40 Q75,70 50,90 Q35,100 30,100 Z" fill="currentColor" />
      </svg>
      
      {/* Bottom right leaves */}
      <svg className="absolute bottom-0 right-0 w-32 h-40 text-emerald-600/20 rotate-[200deg]" viewBox="0 0 100 120">
        <path d="M30,100 Q20,60 40,30 Q60,10 70,40 Q75,70 50,90 Q35,100 30,100 Z" fill="currentColor" />
      </svg>
      <svg className="absolute bottom-8 right-20 w-20 h-28 text-amber-400/15 rotate-[220deg]" viewBox="0 0 100 120">
        <path d="M30,100 Q20,60 40,30 Q60,10 70,40 Q75,70 50,90 Q35,100 30,100 Z" fill="currentColor" />
      </svg>
    </>
  );
}
