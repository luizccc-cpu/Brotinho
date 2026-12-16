'use client';

import type { SpriteConfig } from '@/types/plant';
import {
  FLOWER_PALETTES,
  LEAF_PALETTES,
  POT_PALETTES,
  SPRITE_MATRICES,
} from '@/components/sprites/spriteData';

interface PlantSpriteProps {
  config: SpriteConfig;
  size?: number;
  mood?: 'happy' | 'thirsty' | 'watered';
  animate?: boolean;
  className?: string;
}

const OUTLINE_COLOR = '#3B312B';
const SOIL_COLOR = '#6E4832';
const TRUNK_COLOR = '#8C5D3B';
const TRUNK_LIGHT = '#B17D54';

export function PlantSprite({
  config,
  size = 76,
  mood = 'happy',
  animate = true,
  className = '',
}: PlantSpriteProps) {
  const matrix = SPRITE_MATRICES[config.type] ?? SPRITE_MATRICES.leafy;
  const leafPalette = LEAF_PALETTES[config.leafColor] ?? LEAF_PALETTES.verde;
  const flowerPalette = FLOWER_PALETTES[config.flowerColor] ?? null;
  const potPalette = POT_PALETTES[config.potColor] ?? POT_PALETTES.terracota;

  const resolvePixelColor = (ch: string): string | null => {
    switch (ch) {
      case '.':
        return null;
      case 'o':
        return OUTLINE_COLOR;
      case 'g':
        return leafPalette.main;
      case 'G':
        return leafPalette.light;
      case 's':
        return leafPalette.dark;
      case 'v':
        return leafPalette.variegated;
      case 't':
        return TRUNK_COLOR;
      case 'T':
        return TRUNK_LIGHT;
      case 'f':
        return flowerPalette ? flowerPalette.main : leafPalette.light;
      case 'F':
        return flowerPalette ? flowerPalette.center : leafPalette.main;
      case 'p':
        return potPalette.main;
      case 'P':
        return potPalette.light;
      case 'd':
        return potPalette.dark;
      case 'e':
        return SOIL_COLOR;
      default:
        return null;
    }
  };

  const rects: { x: number; y: number; fill: string }[] = [];
  for (let y = 0; y < matrix.length; y += 1) {
    const row = matrix[y];
    for (let x = 0; x < row.length; x += 1) {
      const fill = resolvePixelColor(row[x]);
      if (fill) {
        rects.push({ x, y, fill });
      }
    }
  }

  return (
    <div
      className={`relative inline-flex items-center justify-center select-none ${
        animate ? 'pixel-bob' : ''
      } ${className}`}
      style={{ width: size, height: size }}
    >
      <svg
        viewBox="0 0 16 16"
        width={size}
        height={size}
        shapeRendering="crispEdges"
        aria-hidden="true"
      >
        {rects.map((pixel) => (
          <rect
            key={`${pixel.x}-${pixel.y}`}
            x={pixel.x}
            y={pixel.y}
            width={1}
            height={1}
            fill={pixel.fill}
          />
        ))}
      </svg>

      {mood === 'thirsty' && (
        <svg
          viewBox="0 0 8 8"
          width={Math.max(18, Math.round(size * 0.28))}
          height={Math.max(18, Math.round(size * 0.28))}
          shapeRendering="crispEdges"
          className="droplet-float absolute -top-1 -right-1 drop-shadow-[1px_1px_0_#3B312B]"
          aria-hidden="true"
        >
          <rect x="3" y="0" width="2" height="1" fill="#3B312B" />
          <rect x="2" y="1" width="1" height="2" fill="#3B312B" />
          <rect x="5" y="1" width="1" height="2" fill="#3B312B" />
          <rect x="1" y="3" width="1" height="3" fill="#3B312B" />
          <rect x="6" y="3" width="1" height="3" fill="#3B312B" />
          <rect x="2" y="6" width="4" height="1" fill="#3B312B" />
          <rect x="3" y="1" width="2" height="2" fill="#6EC2F7" />
          <rect x="2" y="3" width="4" height="3" fill="#4B9CD3" />
          <rect x="3" y="3" width="1" height="2" fill="#B9E5FF" />
        </svg>
      )}

      {mood === 'watered' && (
        <svg
          viewBox="0 0 16 16"
          width={size}
          height={size}
          shapeRendering="crispEdges"
          className="sparkle-pop pointer-events-none absolute inset-0"
          aria-hidden="true"
        >
          {/* Brilhinho esquerdo */}
          <rect x="1" y="2" width="1" height="3" fill="#F2C14E" />
          <rect x="0" y="3" width="3" height="1" fill="#F2C14E" />
          <rect x="1" y="3" width="1" height="1" fill="#FFFDF8" />
          {/* Brilhinho direito */}
          <rect x="13" y="1" width="1" height="3" fill="#6EC2F7" />
          <rect x="12" y="2" width="3" height="1" fill="#6EC2F7" />
          <rect x="13" y="2" width="1" height="1" fill="#FFFDF8" />
          {/* Brilhinho inferior */}
          <rect x="14" y="8" width="1" height="1" fill="#F2C14E" />
        </svg>
      )}
    </div>
  );
}
