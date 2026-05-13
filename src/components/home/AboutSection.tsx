'use client';
import Image from 'next/image';
import Link from 'next/link';
import { motion, useInView } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';
import { ArrowRight } from 'lucide-react';

function CountUp({ end, suffix = '' }: { end: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let start = 0;
    const duration = 1500;
    const step = end / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [inView, end]);

  return <span ref={ref}>{count.toLocaleString()}{suffix}</span>;
}

const stats = [
  { value: 50, suffix: '+', label: 'Menu Items' },
  { value: 4, suffix: '', label: 'World Cuisines' },
  { value: 10000, suffix: '+', label: 'Happy Guests' },
  { value: 100, suffix: '%', label: 'Halal Certified' },
];

export default function AboutSection() {
  return (
    <section id="about" className="py-20 md:py-28 bg-[#0D0604]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="section-label mb-4">OUR STORY</p>
            <h2 className="font-['Playfair_Display'] text-4xl md:text-5xl font-bold text-[#F5ECD7] leading-tight mb-2">
              More Than a Cafe —
            </h2>
            <h2 className="font-['Playfair_Display'] text-4xl md:text-5xl font-bold text-gold-gradient leading-tight mb-6">
              It's a Journey
            </h2>
            <div className="w-12 h-0.5 bg-[#C9A84C] mb-8" />
            <p className="text-[#9E8A72] text-base leading-relaxed mb-4">
              Zenvy Cafe was born from a simple yet profound belief: that food is the universal language that transcends borders, cultures, and generations. Nestled in the heart of Karachi, we've created a sanctuary where the rich aromas of Pakistani spices meet the delicate elegance of Italian pasta, where Chinese wok artistry dances with Turkish charcoal grills.
            </p>
            <p className="text-[#9E8A72] text-base leading-relaxed mb-4">
              Every dish on our menu is a love letter to a culinary tradition — crafted by chefs who've trained in the streets of Lahore, the trattorias of Florence, the night markets of Shanghai, and the bazaars of Istanbul.
            </p>
            <p className="font-['Cormorant_Garamond'] italic text-[#C9A84C] text-xl leading-relaxed mb-8">
              "We don't just serve food. We serve memories, stories, and the warmth of a thousand kitchens."
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 text-[#C9A84C] font-semibold hover:gap-4 transition-all duration-300"
            >
              Learn More <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <div className="relative h-[500px] rounded-2xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=900&q=85"
                alt="Zenvy Cafe interior"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0D0604]/60 via-transparent to-transparent" />
            </div>
            {/* Floating badge */}
            <div className="absolute -bottom-6 -left-6 glass-dark rounded-2xl p-5 shadow-xl">
              <p className="font-['Playfair_Display'] text-[#C9A84C] text-3xl font-bold">100%</p>
              <p className="text-[#F5ECD7] text-sm font-semibold">Halal Certified</p>
              <p className="text-[#9E8A72] text-xs">Every dish, every ingredient</p>
            </div>
            {/* Gold accent border */}
            <div className="absolute -top-4 -right-4 w-32 h-32 border-t-2 border-r-2 border-[#C9A84C]/40 rounded-tr-2xl" />
          </motion.div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="text-center p-6 rounded-2xl border border-[#C9A84C]/10 bg-[#1C0A00]/40 hover:border-[#C9A84C]/30 transition-all duration-300"
            >
              <p className="font-['Playfair_Display'] text-4xl font-bold text-gold-gradient mb-2">
                <CountUp end={stat.value} suffix={stat.suffix} />
              </p>
              <p className="text-[#9E8A72] text-sm font-medium">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
