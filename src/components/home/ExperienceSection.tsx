'use client';
import Image from 'next/image';
import { motion } from 'framer-motion';

const features = [
  {
    icon: '🌿',
    title: '100% Halal',
    desc: 'Every ingredient is certified halal. No compromises, no exceptions — because trust matters.',
  },
  {
    icon: '👨‍🍳',
    title: 'Master Chefs',
    desc: 'Authentic recipes from 4 world cuisines, crafted by chefs trained in their home countries.',
  },
  {
    icon: '🎵',
    title: 'Live Ambiance',
    desc: 'Soothing live music every evening from 6PM, creating an atmosphere beyond the plate.',
  },
];

export default function ExperienceSection() {
  return (
    <section className="relative py-28 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1920&q=85"
          alt="Zenvy Cafe experience"
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-[#0D0604]/80" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#0D0604]/50 via-transparent to-[#0D0604]/50" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 text-center">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="section-label mb-6"
        >
          THE ZENVY EXPERIENCE
        </motion.p>
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="font-['Playfair_Display'] text-4xl md:text-5xl lg:text-6xl font-bold text-[#F5ECD7] mb-14"
        >
          AN EXPERIENCE BEYOND <span className="text-gold-gradient">THE PLATE</span>
        </motion.h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {features.map((feat, i) => (
            <motion.div
              key={feat.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              className="glass rounded-2xl p-8 hover:border-[#C9A84C]/30 hover:shadow-[0_8px_40px_rgba(201,168,76,0.15)] transition-all duration-300 group"
            >
              <div className="text-5xl mb-5">{feat.icon}</div>
              <h3 className="font-['Playfair_Display'] font-bold text-[#F5ECD7] text-xl mb-3 group-hover:text-[#C9A84C] transition-colors">{feat.title}</h3>
              <p className="text-[#9E8A72] text-sm leading-relaxed">{feat.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
