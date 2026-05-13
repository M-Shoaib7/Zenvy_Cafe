'use client';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import SectionHeading from '@/components/shared/SectionHeading';

const testimonials = [
  {
    id: '1',
    name: 'Aisha Malik',
    avatar: 'AM',
    rating: 5,
    review: 'The Saffron Cardamom Latte is unlike anything I\'ve ever tasted. It\'s not just a coffee — it\'s a warm embrace. Zenvy Cafe has become my second home in Karachi.',
    cuisine: 'Coffee & Beverages',
    date: 'December 2024',
  },
  {
    id: '2',
    name: 'Omar Farooq',
    avatar: 'OF',
    rating: 5,
    review: 'As someone who grew up in Istanbul, I was skeptical about Turkish food in Karachi. But the Adana Kebab here brought tears to my eyes — authentic, charcoal-kissed perfection.',
    cuisine: 'Turkish Cuisine',
    date: 'November 2024',
  },
  {
    id: '3',
    name: 'Priya Sharma',
    avatar: 'PS',
    rating: 5,
    review: 'The Truffle Mushroom Pasta is restaurant-quality. The ambiance is stunning, the staff is incredibly warm, and the live music in the evenings makes it truly magical.',
    cuisine: 'Italian Cuisine',
    date: 'January 2025',
  },
];

export default function TestimonialsSection() {
  return (
    <section className="py-20 md:py-28 bg-[#1C0A00]/30 relative overflow-hidden">
      {/* Gold accent lines */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#C9A84C]/30 to-transparent" />
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[#C9A84C]/30 to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <SectionHeading
          label="TESTIMONIALS"
          title="What Our"
          highlight="Guests Say"
          subtitle="Real stories from the people who matter most"
          className="mb-14"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.15 }}
              whileHover={{ y: -6 }}
              className="bg-[#0D0604]/80 border border-[#C9A84C]/10 rounded-2xl p-7 hover:border-[#C9A84C]/30 hover:shadow-[0_8px_40px_rgba(201,168,76,0.12)] transition-all duration-300 relative"
            >
              {/* Quote mark */}
              <div className="absolute top-5 right-6 font-['Playfair_Display'] text-[80px] leading-none text-[#C9A84C]/8 select-none">"</div>

              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} className="w-4 h-4 fill-[#C9A84C] text-[#C9A84C]" />
                ))}
              </div>

              <p className="font-['Cormorant_Garamond'] italic text-[#F5ECD7] text-base leading-relaxed mb-6">
                "{t.review}"
              </p>

              <div className="flex items-center gap-4">
                <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#C9A84C] to-[#A88830] flex items-center justify-center text-[#0D0604] font-bold text-sm shrink-0">
                  {t.avatar}
                </div>
                <div>
                  <p className="text-[#F5ECD7] font-semibold text-sm">{t.name}</p>
                  <p className="text-[#9E8A72] text-xs">{t.cuisine} · {t.date}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
