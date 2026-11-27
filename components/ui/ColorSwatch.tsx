'use client';

import React from 'react';

interface ColorOption {
  name: string;
  hex: string;
}

interface ColorSwatchProps {
  colors: ColorOption[];
  selectedColor: string;
  onSelectColor: (colorName: string) => void;
}

export const ColorSwatch: React.FC<ColorSwatchProps> = ({
  colors,
  selectedColor,
  onSelectColor,
}) => {
  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-2.5">
        <span className="text-xs font-medium uppercase tracking-wider text-[#0B0D12]">
          Rang: <span className="font-semibold">{selectedColor}</span>
        </span>
      </div>

      <div className="flex items-center gap-3">
        {colors.map((color) => {
          const isSelected = selectedColor === color.name;
          const isWhite = color.hex.toLowerCase() === '#ffffff';

          return (
            <button
              key={color.name}
              type="button"
              title={color.name}
              onClick={() => onSelectColor(color.name)}
              className={`relative w-7 h-7 rounded-full flex items-center justify-center transition-all cursor-pointer ${
                isSelected
                  ? 'ring-2 ring-offset-2 ring-[#0B0D12]'
                  : 'hover:scale-105'
              }`}
            >
              <span
                className={`w-full h-full rounded-full block border ${
                  isWhite ? 'border-[#D4D4D8]' : 'border-transparent'
                }`}
                style={{ backgroundColor: color.hex }}
              />
              {isSelected && (
                <span
                  className={`absolute w-1.5 h-1.5 rounded-full ${
                    isWhite || color.hex.toLowerCase() === '#f8f8f8' || color.hex.toLowerCase() === '#cfd8dc'
                      ? 'bg-black'
                      : 'bg-white'
                  }`}
                />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};
