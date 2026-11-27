'use client';

import React from 'react';

interface MarqueeBarProps {
  text?: string;
}

export const MarqueeBar: React.FC<MarqueeBarProps> = ({
  text = "500 000 SO'MDAN YUQORI BUYURTMALAR UCHUN BEPUL YETKAZIB BERISH • YANGI KUZ-QISH KOLLEKSIYASI SOTUVDA • 14 KUN KAFOLATLI QAYTARISH • EXCLUSIVE CONTEMPORARY MENSWEAR",
}) => {
  return (
    <div className="h-8 bg-[#0B0D12] text-white flex items-center overflow-hidden whitespace-nowrap border-b border-[#0B0D12] select-none">
      <div className="animate-marquee flex items-center space-x-12 text-[11px] font-medium tracking-[0.12em] uppercase">
        <span className="inline-block px-4">{text}</span>
        <span className="inline-block px-4">{text}</span>
        <span className="inline-block px-4">{text}</span>
        <span className="inline-block px-4">{text}</span>
      </div>
    </div>
  );
};
