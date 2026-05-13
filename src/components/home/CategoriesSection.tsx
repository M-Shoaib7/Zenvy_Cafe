'use client';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import SectionHeading from '@/components/shared/SectionHeading';

const categories = [
  {
    name: 'Coffee & Beverages',
    count: '20 items',
    href: '/menu?cat=coffee',
    image: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800&q=80',
    emoji: '☕',
  },
  {
    name: 'Pakistani Cuisine',
    count: '10 items',
    href: '/menu?cat=pakistani',
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=800&q=80',
    emoji: '🍛',
  },
  {
    name: 'International Cuisine',
    count: '24 items',
    href: '/menu',
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800&q=80',
    emoji: '🌍',
  },
  {
    name: 'Desserts & Bakery',
    count: '8 items',
    href: '/menu?cat=desserts',
    image: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=800&q=80',
    emoji: '🍰',
  },
];

export default function CategoriesSection() {
  return (
    <section className="py-20 md:py-28 bg-[#1C0A00]/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <SectionHeading
          label="EXPLORE"
          title="Discover Our"
          highlight="Culinary World"
          subtitle="Four distinct cuisines, one extraordinary dining experience"
          className="mb-12"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          {categories.map((cat, i) => (
            <motion.div
              key={cat.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <Link href={cat.href} className="group block relative h-64 md:h-80 rounded-2xl overflow-hidden">
                {/* Image */}
                <Image
                  src={cat.image}
                  alt={cat.name}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  sizes="(max-width: 640px) 100vw, 50vw"
                />
                {/* Default overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D0604]/90 via-[#0D0604]/40 to-transparent transition-opacity duration-300" />
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-[#C9A84C]/15 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                {/* Gold border on hover */}
                <div className="absolute inset-0 border-2 border-[#C9A84C]/0 group-hover:border-[#C9A84C]/50 rounded-2xl transition-all duration-300" />

                {/* Content */}
                <div className="absolute inset-0 p-6 flex flex-col justify-end">
                  <div className="transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
                    <span className="text-3xl mb-2 block">{cat.emoji}</span>
                    <h3 className="font-['Playfair_Display'] font-bold text-[#F5ECD7] text-xl md:text-2xl mb-1">{cat.name}</h3>
                    <p className="text-[#9E8A72] text-sm mb-3">{cat.count}</p>
                    <div className="flex items-center gap-2 text-[#C9A84C] text-sm font-semibold opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                      Explore <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
