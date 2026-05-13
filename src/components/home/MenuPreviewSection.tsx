'use client';
import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { useCart } from '@/hooks/useCart';
import MenuItemCard from '@/components/shared/MenuItemCard';
import SectionHeading from '@/components/shared/SectionHeading';
import { menuItems } from '@/data/menu';
import { MenuItem, MenuCategory } from '@/types';
import toast from 'react-hot-toast';

const tabs: { key: MenuCategory; label: string; emoji: string }[] = [
  { key: 'coffee', label: 'Coffee', emoji: '☕' },
  { key: 'pakistani', label: 'Pakistani', emoji: '🍛' },
  { key: 'chinese', label: 'Chinese', emoji: '🍜' },
  { key: 'italian', label: 'Italian', emoji: '🍝' },
  { key: 'turkish', label: 'Turkish', emoji: '🥙' },
];

export default function MenuPreviewSection() {
  const [activeTab, setActiveTab] = useState<MenuCategory>('coffee');
  const { addItem } = useCart();

  const filtered = menuItems.filter(i => i.category === activeTab).slice(0, 6);

  const handleAdd = (item: MenuItem, qty: number) => {
    addItem(item, qty);
    toast.success(`${item.name} added to cart!`, {
      style: { background: '#1C0A00', color: '#F5ECD7', border: '1px solid rgba(201,168,76,0.3)' },
      iconTheme: { primary: '#C9A84C', secondary: '#0D0604' },
    });
  };

  return (
    <section className="py-20 md:py-28 bg-[#0D0604]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <SectionHeading
          label="OUR MENU"
          title="A Taste of"
          highlight="Every World"
          subtitle="From the streets of Lahore to the trattorias of Florence"
          className="mb-12"
        />

        {/* Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {tabs.map(tab => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`relative px-5 py-2.5 rounded text-sm font-semibold transition-all duration-300
                ${activeTab === tab.key
                  ? 'bg-[#C9A84C] text-[#0D0604] shadow-[0_0_20px_rgba(201,168,76,0.3)]'
                  : 'border border-[#C9A84C]/20 text-[#9E8A72] hover:text-[#C9A84C] hover:border-[#C9A84C]/50'
                }`}
            >
              <span className="mr-1.5">{tab.emoji}</span>
              {tab.label}
            </button>
          ))}
        </div>

        {/* Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.35 }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filtered.map(item => (
              <MenuItemCard key={item.id} item={item} onAddToCart={handleAdd} />
            ))}
          </motion.div>
        </AnimatePresence>

        <div className="text-center mt-12">
          <Link
            href="/menu"
            className="inline-flex items-center gap-2 px-10 py-4 rounded border border-[#C9A84C]/40 text-[#C9A84C] font-bold text-base hover:bg-[#C9A84C] hover:text-[#0D0604] hover:shadow-[0_0_24px_rgba(201,168,76,0.4)] transition-all duration-300"
          >
            View Full Menu →
          </Link>
        </div>
      </div>
    </section>
  );
}
