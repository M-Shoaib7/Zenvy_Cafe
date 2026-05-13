'use client';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { useEffect, useState } from 'react';

const words = ['Experience', 'the', 'Art', 'of'];

function Particles() {
  const [particles, setParticles] = useState<{ id: number; left: string; delay: string; duration: string; size: string }[]>([]);

  useEffect(() => {
    setParticles(
      Array.from({ length: 20 }, (_, i) => ({
        id: i,
        left: `${Math.random() * 100}%`,
        delay: `${Math.random() * 8}s`,
        duration: `${6 + Math.random() * 8}s`,
        size: `${2 + Math.random() * 3}px`,
      }))
    );
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {particles.map(p => (
        <div
          key={p.id}
          className="particle"
          style={{
            left: p.left,
            animationDelay: p.delay,
            animationDuration: p.duration,
            width: p.size,
            height: p.size,
            bottom: 0,
          }}
        />
      ))}
    </div>
  );
}

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background image */}
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=1920&q=90"
          alt="Zenvy Cafe Hero"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-linear-to-b from-[#0D0604]/80 via-[#0D0604]/60 to-[#0D0604]/90" />
        <div className="absolute inset-0 bg-linear-to-r from-[#0D0604]/60 via-transparent to-[#0D0604]/60" />
      </div>

      {/* Particles */}
      <Particles />

      {/* Content */}
      <div className="relative z-10 text-center px-4 sm:px-6 max-w-5xl mx-auto pt-20">
        {/* Label */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 2.6 }}
          className="section-label mb-6 tracking-[0.4em]"
        >
          ESTABLISHED 2024 · KARACHI, PAKISTAN
        </motion.p>

        {/* Animated words */}
        <h1 className="font-['Playfair_Display'] text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-tight mb-4">
          <div className="flex flex-wrap justify-center gap-x-4 mb-2">
            {words.map((word, i) => (
              <motion.span
                key={i}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 2.8 + i * 0.12 }}
                className="text-[#F5ECD7]"
              >
                {word}
              </motion.span>
            ))}
          </div>
          <motion.span
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 3.35 }}
            className="block text-gold-gradient"
          >
            Perfect Flavor
          </motion.span>
        </h1>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 3.6 }}
          className="font-['Cormorant_Garamond'] italic text-[#9E8A72] text-lg sm:text-xl md:text-2xl max-w-2xl mx-auto mt-4 leading-relaxed"
        >
          A symphony of Pakistani warmth, Italian elegance, Chinese tradition, and Turkish heritage — all under one roof.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 3.9 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-10"
        >
          <Link
            href="/menu"
            className="group relative px-10 py-4 rounded text-[#0D0604] font-bold text-lg overflow-hidden
                       bg-linear-to-r from-[#E8C96A] via-[#C9A84C] to-[#A88830]
                       hover:shadow-[0_0_36px_rgba(201,168,76,0.7)] hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
          >
            Explore Our Menu
          </Link>
          <Link
            href="/booking"
            className="px-10 py-4 rounded border border-[#F5ECD7]/40 text-[#F5ECD7] font-semibold text-lg
                       hover:border-[#C9A84C] hover:text-[#C9A84C] hover:bg-[#C9A84C]/10 transition-all duration-300"
          >
            Reserve a Table
          </Link>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 4.2, duration: 0.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[#9E8A72]"
      >
        <span className="text-xs tracking-widest uppercase">Scroll</span>
        <ChevronDown className="w-5 h-5 bounce-scroll" />
      </motion.div>
    </section>
  );
}
