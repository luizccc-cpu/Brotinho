import type { SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement> & { size?: number };

export function PixelLeaf({ size = 20, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 12 12" width={size} height={size} shapeRendering="crispEdges" aria-hidden="true" {...props}>
      <rect x="6" y="1" width="4" height="2" fill="#4F8A5B" />
      <rect x="4" y="2" width="5" height="3" fill="#74B87E" />
      <rect x="3" y="4" width="6" height="3" fill="#4F8A5B" />
      <rect x="4" y="7" width="3" height="2" fill="#3B6D45" />
      <rect x="2" y="8" width="2" height="2" fill="#3B6D45" />
      <rect x="6" y="3" width="2" height="2" fill="#A5DBA8" />
    </svg>
  );
}

export function PixelDrop({ size = 20, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 12 12" width={size} height={size} shapeRendering="crispEdges" aria-hidden="true" {...props}>
      <rect x="5" y="1" width="2" height="2" fill="#4B9CD3" />
      <rect x="4" y="3" width="4" height="2" fill="#4B9CD3" />
      <rect x="3" y="5" width="6" height="4" fill="#4B9CD3" />
      <rect x="4" y="9" width="4" height="2" fill="#3279AD" />
      <rect x="4" y="5" width="2" height="2" fill="#A3DAFF" />
    </svg>
  );
}

export function PixelSun({ size = 20, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 12 12" width={size} height={size} shapeRendering="crispEdges" aria-hidden="true" {...props}>
      <rect x="5" y="0" width="2" height="2" fill="#E3A530" />
      <rect x="5" y="10" width="2" height="2" fill="#E3A530" />
      <rect x="0" y="5" width="2" height="2" fill="#E3A530" />
      <rect x="10" y="5" width="2" height="2" fill="#E3A530" />
      <rect x="2" y="2" width="1" height="1" fill="#E3A530" />
      <rect x="9" y="2" width="1" height="1" fill="#E3A530" />
      <rect x="2" y="9" width="1" height="1" fill="#E3A530" />
      <rect x="9" y="9" width="1" height="1" fill="#E3A530" />
      <rect x="3" y="3" width="6" height="6" fill="#F2C14E" />
      <rect x="4" y="4" width="2" height="2" fill="#FFF0A8" />
    </svg>
  );
}

export function PixelMist({ size = 20, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 12 12" width={size} height={size} shapeRendering="crispEdges" aria-hidden="true" {...props}>
      <rect x="4" y="2" width="5" height="2" fill="#77B9D9" />
      <rect x="2" y="4" width="8" height="3" fill="#9BD1EA" />
      <rect x="3" y="8" width="3" height="1" fill="#4B9CD3" />
      <rect x="7" y="9" width="2" height="2" fill="#4B9CD3" />
      <rect x="4" y="10" width="1" height="1" fill="#77B9D9" />
    </svg>
  );
}

export function PixelPaw({ size = 20, safe = true, ...props }: IconProps & { safe?: boolean }) {
  const color = safe ? '#4F8A5B' : '#C96A4B';
  return (
    <svg viewBox="0 0 12 12" width={size} height={size} shapeRendering="crispEdges" aria-hidden="true" {...props}>
      <rect x="2" y="3" width="2" height="2" fill={color} />
      <rect x="5" y="2" width="2" height="2" fill={color} />
      <rect x="8" y="3" width="2" height="2" fill={color} />
      <rect x="3" y="6" width="6" height="4" fill={color} />
      <rect x="4" y="5" width="4" height="1" fill={color} />
    </svg>
  );
}

export function PixelCalendar({ size = 20, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 12 12" width={size} height={size} shapeRendering="crispEdges" aria-hidden="true" {...props}>
      <rect x="2" y="1" width="2" height="2" fill="currentColor" />
      <rect x="8" y="1" width="2" height="2" fill="currentColor" />
      <rect x="1" y="2" width="10" height="2" fill="currentColor" />
      <rect x="1" y="4" width="1" height="7" fill="currentColor" />
      <rect x="10" y="4" width="1" height="7" fill="currentColor" />
      <rect x="2" y="10" width="8" height="1" fill="currentColor" />
      <rect x="3" y="5" width="2" height="2" fill="#4B9CD3" />
      <rect x="7" y="5" width="2" height="2" fill="currentColor" opacity="0.35" />
      <rect x="3" y="8" width="2" height="1" fill="currentColor" opacity="0.35" />
      <rect x="7" y="8" width="2" height="1" fill="#4B9CD3" />
    </svg>
  );
}

export function PixelGear({ size = 20, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 12 12" width={size} height={size} shapeRendering="crispEdges" aria-hidden="true" {...props}>
      <rect x="5" y="1" width="2" height="2" fill="currentColor" />
      <rect x="5" y="9" width="2" height="2" fill="currentColor" />
      <rect x="1" y="5" width="2" height="2" fill="currentColor" />
      <rect x="9" y="5" width="2" height="2" fill="currentColor" />
      <rect x="2" y="2" width="2" height="2" fill="currentColor" />
      <rect x="8" y="2" width="2" height="2" fill="currentColor" />
      <rect x="2" y="8" width="2" height="2" fill="currentColor" />
      <rect x="8" y="8" width="2" height="2" fill="currentColor" />
      <rect x="3" y="3" width="6" height="6" fill="currentColor" />
      <rect x="5" y="5" width="2" height="2" fill="#FBF7EF" />
    </svg>
  );
}

export function PixelCamera({ size = 22, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 12 12" width={size} height={size} shapeRendering="crispEdges" aria-hidden="true" {...props}>
      <rect x="4" y="2" width="4" height="1" fill="currentColor" />
      <rect x="1" y="3" width="10" height="7" fill="currentColor" />
      <rect x="4" y="5" width="4" height="3" fill="#FFFDF9" />
      <rect x="5" y="6" width="2" height="1" fill="#4B9CD3" />
      <rect x="9" y="4" width="1" height="1" fill="#F2C14E" />
    </svg>
  );
}

export function PixelPlus({ size = 18, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 12 12" width={size} height={size} shapeRendering="crispEdges" aria-hidden="true" {...props}>
      <rect x="5" y="2" width="2" height="8" fill="currentColor" />
      <rect x="2" y="5" width="8" height="2" fill="currentColor" />
    </svg>
  );
}

export function PixelAlert({ size = 18, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 12 12" width={size} height={size} shapeRendering="crispEdges" aria-hidden="true" {...props}>
      <rect x="5" y="1" width="2" height="2" fill="#D9912B" />
      <rect x="4" y="3" width="4" height="2" fill="#D9912B" />
      <rect x="3" y="5" width="6" height="3" fill="#D9912B" />
      <rect x="2" y="8" width="8" height="2" fill="#D9912B" />
      <rect x="5" y="4" width="2" height="3" fill="#FFFDF9" />
      <rect x="5" y="8" width="2" height="1" fill="#FFFDF9" />
    </svg>
  );
}

export function PixelCheck({ size = 18, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 12 12" width={size} height={size} shapeRendering="crispEdges" aria-hidden="true" {...props}>
      <rect x="9" y="2" width="2" height="2" fill="currentColor" />
      <rect x="7" y="4" width="2" height="2" fill="currentColor" />
      <rect x="5" y="6" width="2" height="2" fill="currentColor" />
      <rect x="3" y="8" width="2" height="2" fill="currentColor" />
      <rect x="1" y="6" width="2" height="2" fill="currentColor" />
    </svg>
  );
}

export function PixelBook({ size = 18, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 12 12" width={size} height={size} shapeRendering="crispEdges" aria-hidden="true" {...props}>
      <rect x="2" y="2" width="4" height="8" fill="currentColor" />
      <rect x="6" y="2" width="4" height="8" fill="currentColor" opacity="0.85" />
      <rect x="3" y="4" width="2" height="1" fill="#FFFDF9" />
      <rect x="3" y="6" width="2" height="1" fill="#FFFDF9" />
      <rect x="7" y="4" width="2" height="1" fill="#FFFDF9" />
    </svg>
  );
}

export function PixelUndo({ size = 18, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 12 12" width={size} height={size} shapeRendering="crispEdges" aria-hidden="true" {...props}>
      <rect x="3" y="2" width="2" height="2" fill="currentColor" />
      <rect x="1" y="4" width="2" height="2" fill="currentColor" />
      <rect x="3" y="6" width="2" height="2" fill="currentColor" />
      <rect x="3" y="4" width="6" height="2" fill="currentColor" />
      <rect x="8" y="6" width="2" height="3" fill="currentColor" />
      <rect x="5" y="8" width="4" height="2" fill="currentColor" />
    </svg>
  );
}

export function PixelDownload({ size = 18, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 12 12" width={size} height={size} shapeRendering="crispEdges" aria-hidden="true" {...props}>
      <rect x="5" y="1" width="2" height="6" fill="currentColor" />
      <rect x="3" y="5" width="2" height="2" fill="currentColor" />
      <rect x="7" y="5" width="2" height="2" fill="currentColor" />
      <rect x="5" y="7" width="2" height="1" fill="currentColor" />
      <rect x="2" y="9" width="8" height="2" fill="currentColor" />
    </svg>
  );
}

export function PixelUpload({ size = 18, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 12 12" width={size} height={size} shapeRendering="crispEdges" aria-hidden="true" {...props}>
      <rect x="5" y="3" width="2" height="5" fill="currentColor" />
      <rect x="3" y="3" width="2" height="2" fill="currentColor" />
      <rect x="7" y="3" width="2" height="2" fill="currentColor" />
      <rect x="5" y="1" width="2" height="2" fill="currentColor" />
      <rect x="2" y="9" width="8" height="2" fill="currentColor" />
    </svg>
  );
}

export function PixelTrash({ size = 18, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 12 12" width={size} height={size} shapeRendering="crispEdges" aria-hidden="true" {...props}>
      <rect x="4" y="1" width="4" height="1" fill="currentColor" />
      <rect x="2" y="2" width="8" height="2" fill="currentColor" />
      <rect x="3" y="4" width="6" height="7" fill="currentColor" />
      <rect x="4" y="5" width="1" height="4" fill="#FFFDF9" />
      <rect x="7" y="5" width="1" height="4" fill="#FFFDF9" />
    </svg>
  );
}

export function PixelSparkle({ size = 18, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 12 12" width={size} height={size} shapeRendering="crispEdges" aria-hidden="true" {...props}>
      <rect x="5" y="1" width="2" height="10" fill="#F2C14E" />
      <rect x="1" y="5" width="10" height="2" fill="#F2C14E" />
      <rect x="4" y="4" width="4" height="4" fill="#FFF2A8" />
    </svg>
  );
}

export function PixelEdit({ size = 18, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 12 12" width={size} height={size} shapeRendering="crispEdges" aria-hidden="true" {...props}>
      <rect x="8" y="1" width="3" height="2" fill="currentColor" />
      <rect x="6" y="3" width="3" height="2" fill="currentColor" />
      <rect x="4" y="5" width="3" height="2" fill="currentColor" />
      <rect x="2" y="7" width="3" height="2" fill="currentColor" />
      <rect x="1" y="9" width="2" height="2" fill="currentColor" />
    </svg>
  );
}

export function PixelImage({ size = 18, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 12 12" width={size} height={size} shapeRendering="crispEdges" aria-hidden="true" {...props}>
      <rect x="1" y="2" width="10" height="8" fill="currentColor" />
      <rect x="2" y="3" width="8" height="6" fill="#FFFDF9" />
      <rect x="3" y="4" width="2" height="2" fill="#F2C14E" />
      <rect x="5" y="6" width="2" height="2" fill="#4F8A5B" />
      <rect x="7" y="5" width="2" height="3" fill="#4F8A5B" />
      <rect x="3" y="7" width="7" height="2" fill="#74B87E" />
    </svg>
  );
}

export function PixelBell({ size = 18, ...props }: IconProps) {
  return (
    <svg viewBox="0 0 12 12" width={size} height={size} shapeRendering="crispEdges" aria-hidden="true" {...props}>
      <rect x="5" y="1" width="2" height="1" fill="currentColor" />
      <rect x="4" y="2" width="4" height="2" fill="currentColor" />
      <rect x="3" y="4" width="6" height="4" fill="currentColor" />
      <rect x="2" y="8" width="8" height="1" fill="currentColor" />
      <rect x="5" y="10" width="2" height="1" fill="currentColor" />
      <rect x="4" y="4" width="1" height="3" fill="#FFFDF9" opacity="0.45" />
    </svg>
  );
}
