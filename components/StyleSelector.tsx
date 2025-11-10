'use client';

import { Check } from 'lucide-react';

interface StyleSelectorProps {
  selectedStyle: string;
  onStyleSelect: (style: string) => void;
}

const STYLES = [
  {
    id: 'modern',
    name: 'Modern',
    description: 'Clean lines, neutral colors, minimalist furniture',
    gradient: 'from-slate-500 to-slate-700',
  },
  {
    id: 'minimal',
    name: 'Minimal',
    description: 'Simple, functional, clutter-free spaces',
    gradient: 'from-gray-400 to-gray-600',
  },
  {
    id: 'luxury',
    name: 'Luxury',
    description: 'Elegant, high-end finishes, sophisticated',
    gradient: 'from-amber-500 to-yellow-700',
  },
  {
    id: 'rustic',
    name: 'Rustic',
    description: 'Natural materials, warm tones, cozy',
    gradient: 'from-orange-600 to-red-700',
  },
  {
    id: 'industrial',
    name: 'Industrial',
    description: 'Exposed brick, metal accents, urban feel',
    gradient: 'from-stone-600 to-zinc-700',
  },
  {
    id: 'bohemian',
    name: 'Bohemian',
    description: 'Eclectic, colorful, artistic patterns',
    gradient: 'from-rose-500 to-pink-600',
  },
  {
    id: 'scandinavian',
    name: 'Scandinavian',
    description: 'Light, airy, functional design',
    gradient: 'from-sky-400 to-blue-600',
  },
  {
    id: 'coastal',
    name: 'Coastal',
    description: 'Beach-inspired, light blues, natural textures',
    gradient: 'from-cyan-400 to-teal-600',
  },
];

export default function StyleSelector({ selectedStyle, onStyleSelect }: StyleSelectorProps) {
  return (
    <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200">
      <h2 className="text-xl font-semibold text-slate-900 mb-4">
        Choose Design Style
      </h2>

      <div className="grid grid-cols-2 gap-3">
        {STYLES.map((style) => (
          <button
            key={style.id}
            onClick={() => onStyleSelect(style.id)}
            className={`
              relative p-4 rounded-xl text-left transition-all
              ${selectedStyle === style.id
                ? 'ring-2 ring-emerald-600 bg-emerald-50'
                : 'bg-slate-50 hover:bg-slate-100'
              }
            `}
          >
            <div className={`w-full h-20 bg-gradient-to-br ${style.gradient} rounded-lg mb-3`} />

            <div className="flex items-start justify-between gap-2">
              <div>
                <h3 className="font-semibold text-slate-900 mb-1">
                  {style.name}
                </h3>
                <p className="text-xs text-slate-600 line-clamp-2">
                  {style.description}
                </p>
              </div>

              {selectedStyle === style.id && (
                <div className="flex-shrink-0 w-6 h-6 bg-emerald-600 rounded-full flex items-center justify-center">
                  <Check className="w-4 h-4 text-white" />
                </div>
              )}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
