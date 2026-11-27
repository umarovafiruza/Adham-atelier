'use client';

import React from 'react';

interface SizeSelectorProps {
  sizes: string[];
  selectedSize: string;
  onSelectSize: (size: string) => void;
  outOfStockSizes?: string[];
  onOpenSizeGuide?: () => void;
}

export const SizeSelector: React.FC<SizeSelectorProps> = ({
  sizes,
  selectedSize,
  onSelectSize,
  outOfStockSizes = [],
  onOpenSizeGuide,
}) => {
  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-2.5">
        <span className="text-xs font-medium uppercase tracking-wider text-[#0B0D12]">
          O‘lchamni tanlang: <span className="font-semibold">{selectedSize}</span>
        </span>
        {onOpenSizeGuide && (
          <button
            type="button"
            onClick={onOpenSizeGuide}
            className="text-[11px] text-[#6E6E73] underline underline-offset-4 hover:text-[#0B0D12] transition-colors cursor-pointer"
          >
            Size Guide
          </button>
        )}
      </div>

      <div className="flex flex-wrap gap-2">
        {sizes.map((size) => {
          const isSelected = selectedSize === size;
          const isOutOfStock = outOfStockSizes.includes(size);

          return (
            <button
              key={size}
              type="button"
              disabled={isOutOfStock}
              onClick={() => onSelectSize(size)}
              className={`min-w-[46px] h-[34px] px-3.5 rounded-full text-xs font-medium transition-all duration-150 flex items-center justify-center select-none ${
                isOutOfStock
                  ? 'bg-[#FAFAFA] text-[#A1A1AA] line-through cursor-not-allowed opacity-40'
                  : isSelected
                  ? 'bg-[#0B0D12] text-white shadow-none'
                  : 'bg-[#F5F5F5] text-[#0B0D12] hover:bg-[#EAEAEA] cursor-pointer'
              }`}
            >
              {size}
            </button>
          );
        })}
      </div>
    </div>
  );
};
