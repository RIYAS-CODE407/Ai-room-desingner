'use client';

import { Check } from 'lucide-react';

interface ColorPaletteProps {
  selectedColors: string[];
  onColorsChange: (colors: string[]) => void;
}

const COLORS = [
  { name: 'White', hex: '#FFFFFF', border: true },
  { name: 'Beige', hex: '#F5F5DC' },
  { name: 'Gray', hex: '#9CA3AF' },
  { name: 'Navy', hex: '#1E3A8A' },
  { name: 'Forest', hex: '#166534' },
  { name: 'Sage', hex: '#84A98C' },
  { name: 'Terracotta', hex: '#E07A5F' },
  { name: 'Blush', hex: '#F4ACB7' },
  { name: 'Charcoal', hex: '#374151' },
  { name: 'Cream', hex: '#FFFDD0' },
  { name: 'Teal', hex: '#0D9488' },
  { name: 'Burgundy', hex: '#7F1D1D' },
];

export default function ColorPalette({ selectedColors, onColorsChange }: ColorPaletteProps) {
  const toggleColor = (hex: string) => {
    if (selectedColors.includes(hex)) {
      onColorsChange(selectedColors.filter(c => c !== hex));
    } else {
      if (selectedColors.length < 3) {
        onColorsChange([...selectedColors, hex]);
      }
    }
  };

  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold text-slate-900">
          Color Preferences
        </h2>
        <span className="text-sm text-slate-600">
          Select up to 3 colors
        </span>
      </div>

      <div className="grid grid-cols-6 gap-3">
        {COLORS.map((color) => {
          const isSelected = selectedColors.includes(color.hex);

          return (
            <button
              key={color.hex}
              onClick={() => toggleColor(color.hex)}
              className={`
                relative aspect-square rounded-xl transition-all
                ${isSelected ? 'ring-2 ring-emerald-600 ring-offset-2 scale-105' : 'hover:scale-105'}
                ${color.border ? 'border-2 border-slate-300' : ''}
              `}
              style={{ backgroundColor: color.hex }}
              title={color.name}
            >
              {isSelected && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/20 rounded-xl">
                  <div className="w-6 h-6 bg-emerald-600 rounded-full flex items-center justify-center">
                    <Check className="w-4 h-4 text-white" />
                  </div>
                </div>
              )}
            </button>
          );
        })}
      </div>

      {selectedColors.length > 0 && (
        <div className="mt-4 pt-4 border-t border-slate-200">
          <p className="text-sm text-slate-600 mb-2">Selected colors:</p>
          <div className="flex gap-2">
            {selectedColors.map((color) => {
              const colorData = COLORS.find(c => c.hex === color);
              return (
                <div
                  key={color}
                  className="px-3 py-1 rounded-lg text-sm font-medium bg-slate-100 text-slate-700"
                >
                  {colorData?.name}
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
