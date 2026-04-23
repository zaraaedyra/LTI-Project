"use client";

export function HeaderIllustration() {
  return (
    <div className="relative w-full h-48 md:h-64 lg:h-80 overflow-hidden bg-gradient-to-b from-emerald-400 via-emerald-500 to-emerald-600">
      {/* Sky gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-sky-300/30 to-transparent" />
      
      {/* Clouds */}
      <svg className="absolute top-4 left-[10%] w-20 h-12 text-white/80" viewBox="0 0 100 60">
        <ellipse cx="30" cy="40" rx="25" ry="15" fill="currentColor" />
        <ellipse cx="55" cy="35" rx="20" ry="12" fill="currentColor" />
        <ellipse cx="75" cy="40" rx="18" ry="12" fill="currentColor" />
        <ellipse cx="50" cy="45" rx="30" ry="15" fill="currentColor" />
      </svg>
      <svg className="absolute top-8 right-[15%] w-16 h-10 text-white/70" viewBox="0 0 100 60">
        <ellipse cx="30" cy="40" rx="25" ry="15" fill="currentColor" />
        <ellipse cx="55" cy="35" rx="20" ry="12" fill="currentColor" />
        <ellipse cx="75" cy="40" rx="18" ry="12" fill="currentColor" />
      </svg>
      
      {/* Sun */}
      <div className="absolute top-6 right-[25%] w-12 h-12 md:w-16 md:h-16 rounded-full bg-yellow-300 shadow-lg shadow-yellow-300/50" />
      
      {/* Mountains/Hills Background */}
      <svg className="absolute bottom-0 left-0 right-0 h-32 md:h-40" viewBox="0 0 1200 200" preserveAspectRatio="none">
        {/* Far hills */}
        <path d="M0,150 Q150,80 300,130 T600,100 T900,120 T1200,90 L1200,200 L0,200 Z" fill="#22c55e" opacity="0.6" />
        {/* Mid hills */}
        <path d="M0,180 Q200,100 400,150 T800,120 T1200,140 L1200,200 L0,200 Z" fill="#16a34a" opacity="0.8" />
        {/* Front hills */}
        <path d="M0,200 Q100,140 250,170 T500,150 T750,165 T1000,145 T1200,170 L1200,200 L0,200 Z" fill="#15803d" />
      </svg>
      
      {/* Trees */}
      <svg className="absolute bottom-0 left-[5%] w-16 h-24 md:w-20 md:h-32" viewBox="0 0 60 100">
        {/* Tree trunk */}
        <rect x="26" y="70" width="8" height="30" fill="#8B4513" />
        {/* Tree foliage */}
        <ellipse cx="30" cy="50" rx="25" ry="30" fill="#166534" />
        <ellipse cx="30" cy="35" rx="20" ry="25" fill="#15803d" />
        <ellipse cx="30" cy="25" rx="15" ry="18" fill="#16a34a" />
      </svg>
      
      <svg className="absolute bottom-0 left-[15%] w-12 h-20 md:w-16 md:h-28" viewBox="0 0 60 100">
        <rect x="26" y="70" width="8" height="30" fill="#8B4513" />
        <ellipse cx="30" cy="50" rx="22" ry="28" fill="#15803d" />
        <ellipse cx="30" cy="35" rx="18" ry="22" fill="#16a34a" />
        <ellipse cx="30" cy="25" rx="12" ry="15" fill="#22c55e" />
      </svg>
      
      <svg className="absolute bottom-0 right-[10%] w-14 h-22 md:w-18 md:h-30" viewBox="0 0 60 100">
        <rect x="26" y="70" width="8" height="30" fill="#8B4513" />
        <ellipse cx="30" cy="50" rx="24" ry="28" fill="#166534" />
        <ellipse cx="30" cy="35" rx="19" ry="23" fill="#15803d" />
        <ellipse cx="30" cy="25" rx="14" ry="17" fill="#16a34a" />
      </svg>
      
      <svg className="absolute bottom-0 right-[20%] w-10 h-16 md:w-14 md:h-24" viewBox="0 0 60 100">
        <rect x="26" y="70" width="8" height="30" fill="#8B4513" />
        <ellipse cx="30" cy="55" rx="20" ry="25" fill="#15803d" />
        <ellipse cx="30" cy="40" rx="16" ry="20" fill="#16a34a" />
        <ellipse cx="30" cy="30" rx="10" ry="12" fill="#22c55e" />
      </svg>
      
      {/* Small buildings/houses */}
      <svg className="absolute bottom-4 left-[25%] w-12 h-16 md:w-16 md:h-20" viewBox="0 0 60 80">
        {/* House body */}
        <rect x="10" y="40" width="40" height="40" fill="#fef3c7" />
        {/* Roof */}
        <polygon points="5,40 30,15 55,40" fill="#dc2626" />
        {/* Door */}
        <rect x="22" y="55" width="12" height="25" fill="#92400e" />
        {/* Window */}
        <rect x="38" y="50" width="8" height="8" fill="#7dd3fc" />
      </svg>
      
      <svg className="absolute bottom-6 left-[35%] w-10 h-14 md:w-14 md:h-18" viewBox="0 0 60 80">
        <rect x="10" y="40" width="40" height="40" fill="#e0f2fe" />
        <polygon points="5,40 30,15 55,40" fill="#f97316" />
        <rect x="22" y="55" width="12" height="25" fill="#78350f" />
        <rect x="14" y="48" width="8" height="8" fill="#7dd3fc" />
      </svg>
      
      <svg className="absolute bottom-4 right-[30%] w-14 h-18 md:w-18 md:h-22" viewBox="0 0 70 90">
        <rect x="10" y="35" width="50" height="55" fill="#fef9c3" />
        <polygon points="5,35 35,5 65,35" fill="#16a34a" />
        <rect x="27" y="55" width="14" height="35" fill="#92400e" />
        <rect x="14" y="45" width="10" height="10" fill="#7dd3fc" />
        <rect x="46" y="45" width="10" height="10" fill="#7dd3fc" />
      </svg>
      
      {/* People silhouettes */}
      <svg className="absolute bottom-2 left-[45%] w-6 h-10 md:w-8 md:h-12" viewBox="0 0 30 50">
        <circle cx="15" cy="8" r="6" fill="#fbbf24" />
        <ellipse cx="15" cy="30" rx="8" ry="15" fill="#3b82f6" />
        <rect x="6" y="40" width="4" height="10" fill="#1e3a8a" />
        <rect x="20" y="40" width="4" height="10" fill="#1e3a8a" />
      </svg>
      
      <svg className="absolute bottom-2 left-[48%] w-5 h-8 md:w-7 md:h-10" viewBox="0 0 30 50">
        <circle cx="15" cy="8" r="5" fill="#fbbf24" />
        <ellipse cx="15" cy="28" rx="7" ry="12" fill="#ec4899" />
        <rect x="7" y="38" width="4" height="8" fill="#831843" />
        <rect x="19" y="38" width="4" height="8" fill="#831843" />
      </svg>
      
      {/* Birds */}
      <svg className="absolute top-16 left-[40%] w-4 h-2" viewBox="0 0 20 10">
        <path d="M0,5 Q5,0 10,5 Q15,0 20,5" stroke="#1f2937" strokeWidth="1.5" fill="none" />
      </svg>
      <svg className="absolute top-20 left-[50%] w-3 h-1.5" viewBox="0 0 20 10">
        <path d="M0,5 Q5,0 10,5 Q15,0 20,5" stroke="#1f2937" strokeWidth="1.5" fill="none" />
      </svg>
      <svg className="absolute top-14 right-[35%] w-4 h-2" viewBox="0 0 20 10">
        <path d="M0,5 Q5,0 10,5 Q15,0 20,5" stroke="#1f2937" strokeWidth="1.5" fill="none" />
      </svg>
      
      {/* Grass at the very bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-4 bg-gradient-to-t from-emerald-700 to-emerald-600" />
    </div>
  );
}
