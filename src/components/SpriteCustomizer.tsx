'use client';

import { PlantSprite } from '@/components/sprites/PlantSprite';
import {
  FLOWER_COLOR_OPTIONS,
  LEAF_COLOR_OPTIONS,
  POT_COLOR_OPTIONS,
  SPRITE_TYPES,
  type SpriteConfig,
} from '@/types/plant';

interface SpriteCustomizerProps {
  value: SpriteConfig;
  onChange: (next: SpriteConfig) => void;
}

export function SpriteCustomizer({ value, onChange }: SpriteCustomizerProps) {
  return (
    <div className="space-y-4">
      <div>
        <p className="font-pixel mb-2 text-xs text-[#6F6158]">Formato da planta</p>
        <div className="grid grid-cols-4 gap-2">
          {SPRITE_TYPES.map((item) => {
            const selected = value.type === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onChange({ ...value, type: item.id })}
                className={`flex flex-col items-center gap-1 rounded-md border-2 p-1.5 text-center transition ${
                  selected
                    ? 'border-[#3B312B] bg-[#E4F2E5] shadow-[2px_2px_0_#3B312B]'
                    : 'border-[#3B312B]/25 bg-[#FFFDF9] hover:border-[#3B312B]/60'
                }`}
              >
                <PlantSprite
                  config={{ ...value, type: item.id }}
                  size={36}
                  animate={false}
                />
                <span className="text-[11px] leading-tight font-bold text-[#3B312B]">
                  {item.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <p className="font-pixel mb-2 text-xs text-[#6F6158]">Cor das folhas</p>
        <div className="flex flex-wrap gap-2">
          {LEAF_COLOR_OPTIONS.map((opt) => {
            const selected = value.leafColor === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => onChange({ ...value, leafColor: opt.id })}
                className={`inline-flex items-center gap-1.5 rounded-md border-2 px-2.5 py-1.5 text-xs font-bold ${
                  selected
                    ? 'border-[#3B312B] bg-[#F3EBDC] shadow-[2px_2px_0_#3B312B]'
                    : 'border-[#3B312B]/25 bg-[#FFFDF9]'
                }`}
              >
                <span
                  className="inline-block h-3.5 w-3.5 rounded-xs border border-[#3B312B]"
                  style={{ backgroundColor: opt.swatch }}
                />
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <p className="font-pixel mb-2 text-xs text-[#6F6158]">Cor das flores (se tiver)</p>
        <div className="flex flex-wrap gap-2">
          {FLOWER_COLOR_OPTIONS.map((opt) => {
            const selected = value.flowerColor === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => onChange({ ...value, flowerColor: opt.id })}
                className={`inline-flex items-center gap-1.5 rounded-md border-2 px-2.5 py-1.5 text-xs font-bold ${
                  selected
                    ? 'border-[#3B312B] bg-[#F3EBDC] shadow-[2px_2px_0_#3B312B]'
                    : 'border-[#3B312B]/25 bg-[#FFFDF9]'
                }`}
              >
                <span
                  className="inline-block h-3.5 w-3.5 rounded-xs border border-[#3B312B]"
                  style={{ backgroundColor: opt.swatch }}
                />
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <p className="font-pixel mb-2 text-xs text-[#6F6158]">Cor do vasinho</p>
        <div className="flex flex-wrap gap-2">
          {POT_COLOR_OPTIONS.map((opt) => {
            const selected = value.potColor === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => onChange({ ...value, potColor: opt.id })}
                className={`inline-flex items-center gap-1.5 rounded-md border-2 px-2.5 py-1.5 text-xs font-bold ${
                  selected
                    ? 'border-[#3B312B] bg-[#F3EBDC] shadow-[2px_2px_0_#3B312B]'
                    : 'border-[#3B312B]/25 bg-[#FFFDF9]'
                }`}
              >
                <span
                  className="inline-block h-3.5 w-3.5 rounded-xs border border-[#3B312B]"
                  style={{ backgroundColor: opt.swatch }}
                />
                {opt.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
