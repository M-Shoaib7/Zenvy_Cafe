'use client';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { useState } from 'react';
import { Calendar, Clock, Users } from 'lucide-react';
import SectionHeading from '@/components/shared/SectionHeading';

export default function BookingCTASection() {
  const router = useRouter();
  const [form, setForm] = useState({ name: '', date: '', time: '', guests: '2' });

  const handleSubmit = (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    const params = new URLSearchParams(form);
    router.push(`/booking?${params.toString()}`);
  };

  return (
    <section className="py-20 md:py-28 bg-[#0D0604]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 rounded overflow-hidden border border-[#C9A84C]/15 shadow-[0_0_60px_rgba(0,0,0,0.5)]">
          {/* Form side */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-[#1C0A00] p-10 md:p-14"
          >
            <SectionHeading
              label="RESERVATIONS"
              title="Reserve Your"
              highlight="Perfect Evening"
              center={false}
              className="mb-8"
            />

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-[#9E8A72] text-xs font-semibold uppercase tracking-wider mb-2">Full Name</label>
                <input
                  type="text"
                  value={form.name}
                  onChange={e => setForm(p => ({ ...p, name: e.target.value }))}
                  placeholder="Your name"
                  className="w-full bg-[#0D0604] border border-[#C9A84C]/20 rounded px-4 py-3 text-[#F5ECD7] placeholder:text-[#9E8A72]/50 focus:outline-none focus:border-[#C9A84C]/60 transition-colors text-sm"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[#9E8A72] text-xs font-semibold uppercase tracking-wider mb-2">
                    <Calendar className="w-3 h-3 inline mr-1" />Date
                  </label>
                  <input
                    type="date"
                    value={form.date}
                    onChange={e => setForm(p => ({ ...p, date: e.target.value }))}
                    min={new Date().toISOString().split('T')[0]}
                    className="w-full bg-[#0D0604] border border-[#C9A84C]/20 rounded px-4 py-3 text-[#F5ECD7] focus:outline-none focus:border-[#C9A84C]/60 transition-colors text-sm"
                  />
                </div>
                <div>
                  <label className="block text-[#9E8A72] text-xs font-semibold uppercase tracking-wider mb-2">
                    <Clock className="w-3 h-3 inline mr-1" />Time
                  </label>
                  <select
                    value={form.time}
                    onChange={e => setForm(p => ({ ...p, time: e.target.value }))}
                    className="w-full bg-[#0D0604] border border-[#C9A84C]/20 rounded px-4 py-3 text-[#F5ECD7] focus:outline-none focus:border-[#C9A84C]/60 transition-colors text-sm"
                  >
                    <option value="">Select time</option>
                    {Array.from({ length: 23 }, (_, i) => {
                      const h = Math.floor(i / 2) + 12;
                      const m = i % 2 === 0 ? '00' : '30';
                      if (h > 23) return null;
                      const h12 = h > 12 ? h - 12 : h;
                      const ampm = h >= 12 ? 'PM' : 'AM';
                      return <option key={i} value={`${h12}:${m} ${ampm}`}>{h12}:{m} {ampm}</option>;
                    })}
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-[#9E8A72] text-xs font-semibold uppercase tracking-wider mb-2">
                  <Users className="w-3 h-3 inline mr-1" />Guests
                </label>
                <div className="flex items-center gap-3">
                  <button type="button" onClick={() => setForm(p => ({ ...p, guests: String(Math.max(1, +p.guests - 1)) }))}
                    className="w-10 h-10 rounded border border-[#C9A84C]/20 text-[#C9A84C] hover:bg-[#C9A84C]/10 transition-colors flex items-center justify-center text-lg font-bold">−</button>
                  <span className="font-['Playfair_Display'] text-[#F5ECD7] text-xl font-bold w-8 text-center">{form.guests}</span>
                  <button type="button" onClick={() => setForm(p => ({ ...p, guests: String(Math.min(20, +p.guests + 1)) }))}
                    className="w-10 h-10 rounded border border-[#C9A84C]/20 text-[#C9A84C] hover:bg-[#C9A84C]/10 transition-colors flex items-center justify-center text-lg font-bold">+</button>
                  <span className="text-[#9E8A72] text-sm">guests</span>
                </div>
              </div>
              <button
                type="submit"
                className="w-full py-4 rounded bg-[#C9A84C] text-[#0D0604] font-bold text-lg hover:bg-[#E8C96A] hover:shadow-[0_0_24px_rgba(201,168,76,0.5)] transition-all duration-300"
              >
                Book Now →
              </button>
            </form>
          </motion.div>

          {/* Image side */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative min-h-100 lg:min-h-0"
          >
            <Image
              src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=900&q=85"
              alt="Restaurant table"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
            <div className="absolute inset-0 bg-linear-to-r from-[#1C0A00]/60 via-transparent to-transparent" />
            <div className="absolute bottom-8 right-8 glass-dark rounded p-5 max-w-50">
              <p className="text-[#C9A84C] text-xs font-semibold uppercase tracking-wider mb-1">Open Hours</p>
              <p className="text-[#F5ECD7] text-sm font-semibold">Tue–Thu: 10AM–11PM</p>
              <p className="text-[#F5ECD7] text-sm font-semibold">Fri–Sat: 10AM–12AM</p>
              <p className="text-[#F5ECD7] text-sm font-semibold">Sun: 11AM–11PM</p>
              <p className="text-red-400/80 text-xs mt-1">Mon: Closed</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
