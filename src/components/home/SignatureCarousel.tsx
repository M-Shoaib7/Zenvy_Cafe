'use client';
import useEmblaCarousel from 'embla-carousel-react';
import Autoplay from 'embla-carousel-autoplay';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, Leaf, Star } from 'lucide-react';
import SectionHeading from '@/components/shared/SectionHeading';
import { signatureItems } from '@/data/menu';
import { useCallback } from 'react';

export default function SignatureCarousel() {
  const [emblaRef, emblaApi] = useEmblaCarousel(
    { loop: true, align: 'start', slidesToScroll: 1 },
    [Autoplay({ delay: 3500, stopOnInteraction: false })]
  );

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  return (
    <section className="py-20 md:py-28 bg-[#0D0604] overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-end justify-between mb-12">
          <SectionHeading
            label="SIGNATURES"
            title="Chef's"
            highlight="Signatures"
            center={false}
          />
          <div className="flex gap-3">
            <button
              onClick={scrollPrev}
              className="w-11 h-11 rounded border border-[#C9A84C]/30 flex items-center justify-center text-[#C9A84C] hover:bg-[#C9A84C] hover:text-[#0D0604] transition-all duration-300"
              aria-label="Previous"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={scrollNext}
              className="w-11 h-11 rounded border border-[#C9A84C]/30 flex items-center justify-center text-[#C9A84C] hover:bg-[#C9A84C] hover:text-[#0D0604] transition-all duration-300"
              aria-label="Next"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        <div className="overflow-hidden" ref={emblaRef}>
          <div className="flex gap-6">
            {signatureItems.map((item, i) => (
              <div
                key={item.id}
                className="flex-none w-70 sm:w-80 group"
              >
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.08 }}
                  className="bg-[#1C0A00]/60 border border-[#C9A84C]/10 rounded-2xl overflow-hidden hover:border-[#C9A84C]/40 hover:shadow-[0_8px_40px_rgba(201,168,76,0.15)] transition-all duration-300"
                >
                  <div className="relative h-52 overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.name}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-110"
                      sizes="320px"
                    />
                    <div className="absolute inset-0 bg-linear-to-t from-[#0D0604] via-transparent to-transparent" />
                    <div className="absolute top-3 right-3 bg-[#C9A84C] text-[#0D0604] rounded-full px-2.5 py-0.5 text-[10px] font-black flex items-center gap-1">
                      <Star className="w-2.5 h-2.5 fill-current" /> Chef's Pick
                    </div>
                  </div>
                  <div className="p-5">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-lg">{item.cuisineEmoji}</span>
                      <span className="inline-flex items-center gap-1 text-[10px] px-1.5 py-0.5 rounded-full bg-emerald-900/60 text-emerald-400 border border-emerald-700/50 font-semibold">
                        <Leaf className="w-2.5 h-2.5" /> Halal
                      </span>
                    </div>
                    <h3 className="font-['Playfair_Display'] font-bold text-[#F5ECD7] text-base mb-1">{item.name}</h3>
                    <p className="text-[#9E8A72] text-xs mb-4 line-clamp-2">{item.description}</p>
                    <div className="flex items-center justify-between">
                      <span className="font-['Playfair_Display'] text-[#C9A84C] font-bold text-lg">Rs. {item.price.toLocaleString()}</span>
                      <Link
                        href="/order"
                        className="text-xs font-bold px-4 py-2 rounded bg-[#C9A84C]/10 text-[#C9A84C] border border-[#C9A84C]/30 hover:bg-[#C9A84C] hover:text-[#0D0604] transition-all duration-300"
                      >
                        Order Now
                      </Link>
                    </div>
                  </div>
                </motion.div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
