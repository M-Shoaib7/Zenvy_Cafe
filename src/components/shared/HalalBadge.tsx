'use client';
import { Leaf } from 'lucide-react';

interface HalalBadgeProps {
  size?: 'sm' | 'md';
  className?: string;
}

export default function HalalBadge({ size = 'sm', className = '' }: HalalBadgeProps) {
  const base = size === 'sm'
    ? 'text-[10px] px-2 py-0.5 gap-1'
    : 'text-xs px-2.5 py-1 gap-1.5';

  return (
    <span className={`inline-flex items-center rounded-full font-semibold bg-emerald-900/60 text-emerald-400 border border-emerald-700/50 ${base} ${className}`}>
      <Leaf className={size === 'sm' ? 'w-2.5 h-2.5' : 'w-3 h-3'} />
      Halal
    </span>
  );
}
