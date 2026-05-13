'use client';

const items = [
  '☕ Specialty Coffee',
  '🍜 Chinese Cuisine',
  '🍝 Italian Pasta',
  '🥙 Turkish Kebabs',
  '🍛 Pakistani Karahi',
  '✨ Halal Certified',
  '🎵 Live Music',
  '🌿 Fresh Ingredients',
  '🍰 Artisan Desserts',
  '🧋 Craft Beverages',
];

export default function MarqueeStrip() {
  const repeated = [...items, ...items, ...items, ...items];

  return (
    <div className="bg-[#1C0A00] border-y border-[#C9A84C]/20 py-4 overflow-hidden select-none">
      <div className="marquee-track">
        {repeated.map((item, i) => (
          <span key={i} className="inline-flex items-center text-[#C9A84C] font-semibold text-sm tracking-wide whitespace-nowrap">
            <span className="px-6">{item}</span>
            <span className="text-[#C9A84C]/30 mx-1">·</span>
          </span>
        ))}
      </div>
    </div>
  );
}
