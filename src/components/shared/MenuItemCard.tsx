'use client';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { Star, Flame, Plus, Minus, ShoppingCart, Leaf } from 'lucide-react';
import { MenuItem } from '@/types';
import { useState } from 'react';

interface MenuItemCardProps {
  item: MenuItem;
  onAddToCart?: (item: MenuItem, qty: number) => void;
  compact?: boolean;
}

const badgeConfig = {
  halal: { label: 'Halal', color: 'bg-emerald-900/60 text-emerald-400 border-emerald-700/50', Icon: Leaf },
  spicy: { label: 'Spicy', color: 'bg-red-900/60 text-red-400 border-red-700/50', Icon: Flame },
  'chefs-special': { label: "Chef's Special", color: 'bg-amber-900/60 text-amber-400 border-amber-700/50', Icon: Star },
  vegetarian: { label: 'Veg', color: 'bg-green-900/60 text-green-400 border-green-700/50', Icon: Leaf },
  new: { label: 'New', color: 'bg-blue-900/60 text-blue-400 border-blue-700/50', Icon: Star },
};

export default function MenuItemCard({ item, onAddToCart, compact = false }: MenuItemCardProps) {
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);

  const handleAdd = () => {
    onAddToCart?.(item, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      whileHover={{ y: -4 }}
      transition={{ duration: 0.3 }}
      className="group relative bg-[#1C0A00]/60 border border-[#C9A84C]/10 rounded-2xl overflow-hidden
                 hover:border-[#C9A84C]/40 hover:shadow-[0_8px_40px_rgba(201,168,76,0.15)] transition-all duration-300 menu-card"
    >
      {/* Image */}
      <div className={`relative overflow-hidden ${compact ? 'h-44' : 'h-52'}`}>
        <Image
          src={item.image}
          alt={item.name}
          fill
          className="object-cover menu-card-image transition-transform duration-500"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-linear-to-t from-[#0D0604] via-transparent to-transparent opacity-80" />
        {/* Cuisine emoji */}
        <div className="absolute top-3 left-3 w-8 h-8 rounded bg-black/50 backdrop-blur-sm flex items-center justify-center text-base">
          {item.cuisineEmoji}
        </div>
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="flex flex-wrap gap-1 mb-2">
          {item.badges.filter(b => b !== 'halal').slice(0, 2).map(badge => {
            const cfg = badgeConfig[badge];
            if (!cfg) return null;
            return (
              <span key={badge} className={`inline-flex items-center gap-1 text-[10px] px-1.5 py-0.5 rounded border font-semibold ${cfg.color}`}>
                <cfg.Icon className="w-2.5 h-2.5" />
                {cfg.label}
              </span>
            );
          })}
          {item.badges.includes('halal') && (
            <span className="inline-flex items-center gap-1 text-[10px] px-1.5 py-0.5 rounded border font-semibold bg-emerald-900/60 text-emerald-400 border-emerald-700/50">
              <Leaf className="w-2.5 h-2.5" /> Halal
            </span>
          )}
        </div>

        <h3 className="font-['Playfair_Display'] font-semibold text-[#F5ECD7] text-base leading-snug mb-1">
          {item.name}
        </h3>
        {!compact && (
          <p className="text-[#9E8A72] text-xs leading-relaxed mb-3 line-clamp-2">{item.description}</p>
        )}

        <div className="flex items-center justify-between mt-3">
          <span className="font-['Playfair_Display'] text-[#C9A84C] font-bold text-lg">
            Rs. {item.price.toLocaleString()}
          </span>

          {onAddToCart ? (
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1 bg-[#0D0604] border border-[#C9A84C]/20 rounded overflow-hidden">
                <button
                  onClick={() => setQty(q => Math.max(1, q - 1))}
                  className="w-7 h-7 flex items-center justify-center text-[#C9A84C] hover:bg-[#C9A84C]/10 transition-colors"
                >
                  <Minus className="w-3 h-3" />
                </button>
                <span className="w-6 text-center text-[#F5ECD7] text-sm font-medium">{qty}</span>
                <button
                  onClick={() => setQty(q => q + 1)}
                  className="w-7 h-7 flex items-center justify-center text-[#C9A84C] hover:bg-[#C9A84C]/10 transition-colors"
                >
                  <Plus className="w-3 h-3" />
                </button>
              </div>
              <motion.button
                whileTap={{ scale: 0.9 }}
                onClick={handleAdd}
                className={`h-7 px-3 rounded text-xs font-semibold transition-all duration-300 flex items-center gap-1
                  ${added
                    ? 'bg-emerald-600 text-white'
                    : 'bg-[#C9A84C] text-[#1C0A00] hover:bg-[#E8C96A]'
                  }`}
              >
                <ShoppingCart className="w-3 h-3" />
                {added ? 'Added!' : 'Add'}
              </motion.button>
            </div>
          ) : null}
        </div>
      </div>
    </motion.div>
  );
}
