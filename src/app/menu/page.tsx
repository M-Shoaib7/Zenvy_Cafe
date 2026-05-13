'use client';
import { useState, useMemo, Suspense } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { useSearchParams } from 'next/navigation';
import { menuItems, categoryInfo } from '@/data/menu';
import { MenuCategory, Badge } from '@/types';
import { useCart } from '@/hooks/useCart';
import MenuItemCard from '@/components/shared/MenuItemCard';
import toast from 'react-hot-toast';

const allCategories: { key: 'all' | MenuCategory; label: string; emoji: string }[] = [
  { key: 'all', label: 'All', emoji: '✨' },
  { key: 'coffee', label: 'Coffee', emoji: '☕' },
  { key: 'cold-drinks', label: 'Cold Drinks', emoji: '🧋' },
  { key: 'pakistani', label: 'Pakistani', emoji: '🍛' },
  { key: 'chinese', label: 'Chinese', emoji: '🍜' },
  { key: 'italian', label: 'Italian', emoji: '🍝' },
  { key: 'turkish', label: 'Turkish', emoji: '🥙' },
  { key: 'desserts', label: 'Desserts', emoji: '🍰' },
];

const dietFilters: { key: 'all' | Badge; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'vegetarian', label: '🌿 Vegetarian' },
  { key: 'spicy', label: '🌶️ Spicy' },
  { key: 'chefs-special', label: '⭐ Chef\'s Special' },
];

const sortOptions = [
  { value: 'default', label: 'Popular' },
  { value: 'price-asc', label: 'Price: Low to High' },
  { value: 'price-desc', label: 'Price: High to Low' },
];

function MenuContent() {
  const searchParams = useSearchParams();
  const initialCat = searchParams.get('cat') as MenuCategory | null;

  const [activeCategory, setActiveCategory] = useState<'all' | MenuCategory>(initialCat || 'all');
  const [activeDiet, setActiveDiet] = useState<'all' | Badge>('all');
  const [search, setSearch] = useState('');
  const [sort, setSort] = useState('default');
  const { addItem } = useCart();

  const filtered = useMemo(() => {
    let items = menuItems;
    if (activeCategory !== 'all') items = items.filter(i => i.category === activeCategory);
    if (activeDiet !== 'all') items = items.filter(i => i.badges.includes(activeDiet));
    if (search.trim()) {
      const q = search.toLowerCase();
      items = items.filter(i => i.name.toLowerCase().includes(q) || i.description.toLowerCase().includes(q));
    }
    if (sort === 'price-asc') items = [...items].sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') items = [...items].sort((a, b) => b.price - a.price);
    return items;
  }, [activeCategory, activeDiet, search, sort]);

  const handleAdd = (item: typeof menuItems[0], qty: number) => {
    addItem(item, qty);
    toast.success(`${item.name} added to cart!`, {
      style: { background: '#1C0A00', color: '#F5ECD7', border: '1px solid rgba(201,168,76,0.3)' },
      iconTheme: { primary: '#C9A84C', secondary: '#0D0604' },
    });
  };

  return (
    <div>
      {/* Hero */}
      <section className="relative h-[50vh] flex items-center justify-center overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=1920&q=85"
          alt="Menu hero"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-[#0D0604]/75" />
        <div className="relative z-10 text-center px-4">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="section-label mb-4"
          >
            ZENVY CAFE
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            className="font-['Playfair_Display'] text-5xl md:text-6xl lg:text-7xl font-bold text-[#F5ECD7] mb-4"
          >
            Our <span className="text-gold-gradient">Menu</span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="font-['Cormorant_Garamond'] italic text-[#9E8A72] text-xl"
          >
            A culinary journey across four world cuisines
          </motion.p>
        </div>
      </section>

      {/* Sticky filter bar */}
      <div className="sticky top-[64px] z-30 bg-[#0D0604]/95 backdrop-blur-xl border-b border-[#C9A84C]/15 py-4 shadow-lg">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          {/* Category pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-3 scrollbar-hide">
            {allCategories.map(cat => (
              <button
                key={cat.key}
                onClick={() => setActiveCategory(cat.key)}
                className={`flex-none flex items-center gap-1.5 px-4 py-2 rounded text-sm font-semibold transition-all duration-200 whitespace-nowrap
                  ${activeCategory === cat.key
                    ? 'bg-[#C9A84C] text-[#0D0604]'
                    : 'border border-[#C9A84C]/20 text-[#9E8A72] hover:text-[#C9A84C] hover:border-[#C9A84C]/50'
                  }`}
              >
                <span>{cat.emoji}</span> {cat.label}
              </button>
            ))}
          </div>

          {/* Second row: diet filter + search + sort */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mt-3">
            {/* Diet */}
            <div className="flex items-center gap-2 flex-wrap">
              {dietFilters.map(d => (
                <button
                  key={d.key}
                  onClick={() => setActiveDiet(d.key)}
                  className={`px-3 py-1 rounded text-xs font-semibold transition-all duration-200
                    ${activeDiet === d.key
                      ? 'bg-[#C9A84C]/20 text-[#C9A84C] border border-[#C9A84C]/50'
                      : 'border border-[#C9A84C]/10 text-[#9E8A72] hover:text-[#C9A84C]'
                    }`}
                >
                  {d.label}
                </button>
              ))}
            </div>

            {/* Search */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9E8A72]" />
              <input
                type="text"
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Search dishes..."
                className="w-full bg-[#1C0A00] border border-[#C9A84C]/20 rounded pl-9 pr-9 py-2.5 text-[#F5ECD7] placeholder:text-[#9E8A72]/50 focus:outline-none focus:border-[#C9A84C]/50 text-sm transition-colors"
              />
              {search && (
                <button onClick={() => setSearch('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#9E8A72] hover:text-[#C9A84C]">
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Sort */}
            <div className="relative">
              <SlidersHorizontal className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9E8A72]" />
              <select
                value={sort}
                onChange={e => setSort(e.target.value)}
                className="bg-[#1C0A00] border border-[#C9A84C]/20 rounded pl-9 pr-4 py-2.5 text-[#F5ECD7] focus:outline-none focus:border-[#C9A84C]/50 text-sm transition-colors appearance-none"
              >
                {sortOptions.map(o => (
                  <option key={o.value} value={o.value}>{o.label}</option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Menu grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        {/* Results count */}
        <div className="flex items-center justify-between mb-8">
          <p className="text-[#9E8A72] text-sm">
            Showing <span className="text-[#C9A84C] font-semibold">{filtered.length}</span> items
            {activeCategory !== 'all' && ` in ${categoryInfo[activeCategory]?.label}`}
          </p>
        </div>

        <AnimatePresence mode="popLayout">
          {filtered.length === 0 ? (
            <motion.div
              key="empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <p className="text-6xl mb-4">🍽️</p>
              <p className="text-[#9E8A72] text-lg">No items found. Try adjusting your filters.</p>
            </motion.div>
          ) : (
            <motion.div
              key="grid"
              layout
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
            >
              {filtered.map(item => (
                <MenuItemCard key={item.id} item={item} onAddToCart={handleAdd} />
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

export default function MenuPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#0D0604]" />}>
      <MenuContent />
    </Suspense>
  );
}
