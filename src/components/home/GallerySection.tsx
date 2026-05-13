'use client';
import Image from 'next/image';
import { motion } from 'framer-motion';
import SectionHeading from '@/components/shared/SectionHeading';

function InstagramIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className={className}>
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

const galleryImages = [
  { src: 'https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=400&q=80', alt: 'Coffee art' },
  { src: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?w=400&q=80', alt: 'Biryani' },
  { src: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?w=400&q=80', alt: 'Cafe interior' },
  { src: 'https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=400&q=80', alt: 'Cheesecake' },
  { src: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&q=80', alt: 'Table setting' },
  { src: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=400&q=80', alt: 'Barista' },
];

export default function GallerySection() {
  return (
    <section id="gallery" className="py-20 md:py-28 bg-[#0D0604]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <SectionHeading
          label="INSTAGRAM"
          title="Follow Our Journey"
          highlight="@ZenvyCafe"
          subtitle="Moments of beauty, one plate at a time"
          className="mb-10"
        />

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {galleryImages.map((img, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              className="group relative aspect-square rounded-xl overflow-hidden"
            >
              <Image
                src={img.src}
                alt={img.alt}
                fill
                className="object-cover transition-transform duration-500 group-hover:scale-110"
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 17vw"
              />
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-[#C9A84C]/0 group-hover:bg-[#C9A84C]/25 transition-all duration-300 flex items-center justify-center">
                <InstagramIcon className="w-6 h-6 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 drop-shadow-lg" />
              </div>
            </motion.div>
          ))}
        </div>

        <div className="text-center mt-8">
          <a
            href="#"
            className="inline-flex items-center gap-2 text-[#9E8A72] hover:text-[#C9A84C] transition-colors text-sm font-medium"
          >
            <InstagramIcon className="w-4 h-4" />
            Follow us on Instagram @ZenvyCafe
          </a>
        </div>
      </div>
    </section>
  );
}
