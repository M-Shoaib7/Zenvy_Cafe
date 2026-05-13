'use client';
import Image from 'next/image';
import { useState, Suspense } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSearchParams } from 'next/navigation';
import {
  Check, Calendar, Clock, Users, User, Phone, Mail,
  Sofa, Star, MessageSquare, ChevronDown,
  ShieldCheck, Gift, UserCheck
} from 'lucide-react';
import { useBooking } from '@/hooks/useBooking';
import { Booking } from '@/types';
import toast from 'react-hot-toast';

const timeSlots: string[] = [];
for (let h = 12; h <= 23; h++) {
  ['00', '30'].forEach(m => {
    if (h === 23 && m === '30') return;
    const h12 = h > 12 ? h - 12 : h;
    const ampm = h >= 12 ? 'PM' : 'AM';
    timeSlots.push(`${h12}:${m} ${ampm}`);
  });
}

const seatingOptions: { value: Booking['seatingPreference']; label: string; emoji: string }[] = [
  { value: 'indoor', label: 'Indoor', emoji: '🏠' },
  { value: 'outdoor', label: 'Outdoor', emoji: '🌿' },
  { value: 'private', label: 'Private Dining', emoji: '✨' },
  { value: 'bar', label: 'Bar Seating', emoji: '🍸' },
];

const occasionOptions: { value: Booking['occasion']; label: string; emoji: string }[] = [
  { value: 'none', label: 'No Special Occasion', emoji: '' },
  { value: 'birthday', label: 'Birthday', emoji: '🎂' },
  { value: 'anniversary', label: 'Anniversary', emoji: '💑' },
  { value: 'business', label: 'Business Meeting', emoji: '💼' },
  { value: 'date-night', label: 'Date Night', emoji: '💕' },
  { value: 'family', label: 'Family Gathering', emoji: '👨‍👩‍👧‍👦' },
];

const whyBookCards = [
  { Icon: ShieldCheck, title: 'Guaranteed Seating', desc: 'Your table is reserved and waiting. No waiting in queues on your special day.' },
  { Icon: Gift, title: 'Special Occasion Setup', desc: 'Tell us about your celebration and we\'ll make it unforgettable with decorations.' },
  { Icon: UserCheck, title: 'Dedicated Host Service', desc: 'A personal host assigned to ensure every moment of your visit is perfect.' },
];

function BookingContent() {
  const searchParams = useSearchParams();
  const { addBooking, bookings } = useBooking();
  const [showBookings, setShowBookings] = useState(false);
  const [confirmedBooking, setConfirmedBooking] = useState<Booking | null>(null);

  const [form, setForm] = useState({
    fullName: searchParams.get('name') || '',
    phone: '',
    email: '',
    date: searchParams.get('date') || '',
    time: searchParams.get('time') || '',
    guests: parseInt(searchParams.get('guests') || '2'),
    seatingPreference: 'indoor' as Booking['seatingPreference'],
    occasion: 'none' as Booking['occasion'],
    specialRequests: '',
  });

  const [errors, setErrors] = useState<Partial<Record<keyof typeof form, string>>>({});

  const validate = () => {
    const e: typeof errors = {};
    if (!form.fullName.trim()) e.fullName = 'Name is required';
    if (!form.phone.trim()) e.phone = 'Phone is required';
    if (!form.date) e.date = 'Date is required';
    if (!form.time) e.time = 'Time is required';
    // Check Monday
    if (form.date) {
      const day = new Date(form.date).getDay();
      if (day === 1) e.date = 'We are closed on Mondays';
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    const booking = addBooking(form);
    setConfirmedBooking(booking);
    toast.success('Reservation confirmed!', {
      style: { background: '#1C0A00', color: '#F5ECD7', border: '1px solid rgba(201,168,76,0.3)' },
    });
  };

  const inputClass = "w-full bg-[#0D0604] border border-[#C9A84C]/20 rounded px-4 py-3.5 text-[#F5ECD7] placeholder:text-[#9E8A72]/50 focus:outline-none focus:border-[#C9A84C]/60 transition-colors text-sm";
  const labelClass = "block text-[#9E8A72] text-xs font-semibold uppercase tracking-wider mb-2";

  return (
    <div>
      {/* Hero */}
      <section className="relative h-[45vh] flex items-center justify-center overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&q=85"
          alt="Book a table"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-[#0D0604]/75" />
        <div className="relative z-10 text-center px-4">
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="section-label mb-4">RESERVATIONS</motion.p>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }} className="font-['Playfair_Display'] text-5xl md:text-6xl font-bold text-[#F5ECD7] mb-3">
            Reserve Your <span className="text-gold-gradient">Table</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="font-['Cormorant_Garamond'] italic text-[#9E8A72] text-lg">
            We'll confirm via WhatsApp within 30 minutes
          </motion.p>
        </div>
      </section>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16">
        {/* Booking form */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-[#1C0A00]/80 border border-[#C9A84C]/15 rounded p-8 md:p-12 mb-16"
        >
          <h2 className="font-['Playfair_Display'] text-3xl font-bold text-[#F5ECD7] mb-2">Make a Reservation</h2>
          <p className="text-[#9E8A72] text-sm mb-8">Fill in the details below and we'll get back to you within 30 minutes on WhatsApp.</p>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Name + Phone */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className={labelClass}><User className="w-3 h-3 inline mr-1" />Full Name *</label>
                <input value={form.fullName} onChange={e => setForm(p => ({ ...p, fullName: e.target.value }))} placeholder="Your full name" className={`${inputClass} ${errors.fullName ? 'border-red-500' : ''}`} />
                {errors.fullName && <p className="text-red-400 text-xs mt-1">{errors.fullName}</p>}
              </div>
              <div>
                <label className={labelClass}><Phone className="w-3 h-3 inline mr-1" />Phone Number *</label>
                <input type="tel" value={form.phone} onChange={e => setForm(p => ({ ...p, phone: e.target.value }))} placeholder="+92 300 000 0000" className={`${inputClass} ${errors.phone ? 'border-red-500' : ''}`} />
                {errors.phone && <p className="text-red-400 text-xs mt-1">{errors.phone}</p>}
              </div>
            </div>

            {/* Email */}
            <div>
              <label className={labelClass}><Mail className="w-3 h-3 inline mr-1" />Email Address</label>
              <input type="email" value={form.email} onChange={e => setForm(p => ({ ...p, email: e.target.value }))} placeholder="your@email.com" className={inputClass} />
            </div>

            {/* Date + Time */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div>
                <label className={labelClass}><Calendar className="w-3 h-3 inline mr-1" />Date *</label>
                <input type="date" value={form.date} onChange={e => setForm(p => ({ ...p, date: e.target.value }))} min={new Date().toISOString().split('T')[0]} className={`${inputClass} ${errors.date ? 'border-red-500' : ''}`} />
                {errors.date && <p className="text-red-400 text-xs mt-1">{errors.date}</p>}
              </div>
              <div>
                <label className={labelClass}><Clock className="w-3 h-3 inline mr-1" />Time *</label>
                <select value={form.time} onChange={e => setForm(p => ({ ...p, time: e.target.value }))} className={`${inputClass} appearance-none ${errors.time ? 'border-red-500' : ''}`}>
                  <option value="">Select time</option>
                  {timeSlots.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
                {errors.time && <p className="text-red-400 text-xs mt-1">{errors.time}</p>}
              </div>
            </div>

            {/* Guests */}
            <div>
              <label className={labelClass}><Users className="w-3 h-3 inline mr-1" />Number of Guests</label>
              <div className="flex items-center gap-4">
                <button type="button" onClick={() => setForm(p => ({ ...p, guests: Math.max(1, p.guests - 1) }))}
                  className="w-11 h-11 rounded border border-[#C9A84C]/20 text-[#C9A84C] hover:bg-[#C9A84C]/10 transition-colors flex items-center justify-center text-xl font-bold">−</button>
                <span className="font-['Playfair_Display'] text-[#F5ECD7] text-2xl font-bold w-12 text-center">{form.guests}</span>
                <button type="button" onClick={() => setForm(p => ({ ...p, guests: Math.min(20, p.guests + 1) }))}
                  className="w-11 h-11 rounded border border-[#C9A84C]/20 text-[#C9A84C] hover:bg-[#C9A84C]/10 transition-colors flex items-center justify-center text-xl font-bold">+</button>
                <span className="text-[#9E8A72] text-sm">guests (max 20)</span>
              </div>
            </div>

            {/* Seating preference */}
            <div>
              <label className={labelClass}><Sofa className="w-3 h-3 inline mr-1" />Seating Preference</label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {seatingOptions.map(opt => (
                  <button key={opt.value} type="button" onClick={() => setForm(p => ({ ...p, seatingPreference: opt.value }))}
                    className={`py-3 rounded border text-sm font-semibold transition-all
                      ${form.seatingPreference === opt.value
                        ? 'bg-[#C9A84C]/15 border-[#C9A84C]/50 text-[#C9A84C]'
                        : 'border-[#C9A84C]/15 text-[#9E8A72] hover:text-[#C9A84C]'
                      }`}
                  >
                    {opt.emoji} {opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Occasion */}
            <div>
              <label className={labelClass}><Star className="w-3 h-3 inline mr-1" />Special Occasion</label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {occasionOptions.map(opt => (
                  <button key={opt.value} type="button" onClick={() => setForm(p => ({ ...p, occasion: opt.value }))}
                    className={`py-3 px-4 rounded border text-xs font-semibold transition-all text-left
                      ${form.occasion === opt.value
                        ? 'bg-[#C9A84C]/15 border-[#C9A84C]/50 text-[#C9A84C]'
                        : 'border-[#C9A84C]/15 text-[#9E8A72] hover:text-[#C9A84C]'
                      }`}
                  >
                    {opt.emoji && <span className="mr-1">{opt.emoji}</span>}{opt.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Special requests */}
            <div>
              <label className={labelClass}><MessageSquare className="w-3 h-3 inline mr-1" />Special Requests</label>
              <textarea value={form.specialRequests} onChange={e => setForm(p => ({ ...p, specialRequests: e.target.value }))} placeholder="Dietary requirements, cake request, decorations, accessibility needs..." rows={3} className={`${inputClass} resize-none`} />
            </div>

            <motion.button whileTap={{ scale: 0.98 }} type="submit" className="w-full py-4 rounded bg-[#C9A84C] text-[#0D0604] font-bold text-base hover:bg-[#E8C96A] hover:shadow-[0_0_20px_rgba(201,168,76,0.4)] transition-all duration-300">
              Confirm Reservation
            </motion.button>
          </form>
        </motion.div>

        {/* Why book with us */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          {whyBookCards.map((card, i) => (
            <motion.div key={card.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
              className="bg-[#1C0A00]/60 border border-[#C9A84C]/10 rounded p-6 text-center hover:border-[#C9A84C]/30 transition-all">
              <div className="w-12 h-12 rounded bg-[#C9A84C]/10 border border-[#C9A84C]/30 flex items-center justify-center mx-auto mb-4">
                <card.Icon className="w-5 h-5 text-[#C9A84C]" />
              </div>
              <h3 className="font-['Playfair_Display'] font-bold text-[#F5ECD7] text-base mb-2">{card.title}</h3>
              <p className="text-[#9E8A72] text-sm leading-relaxed">{card.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* View my bookings */}
        <div className="text-center">
          <button onClick={() => setShowBookings(!showBookings)} className="inline-flex items-center gap-2 text-[#C9A84C] font-semibold text-sm hover:text-[#E8C96A] transition-colors">
            View My Bookings
            <ChevronDown className={`w-4 h-4 transition-transform ${showBookings ? 'rotate-180' : ''}`} />
          </button>

          <AnimatePresence>
            {showBookings && (
              <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="mt-6 space-y-3">
                {bookings.length === 0 ? (
                  <p className="text-[#9E8A72] text-sm">No bookings yet. Make your first reservation above!</p>
                ) : (
                  bookings.map(b => (
                    <div key={b.id} className="bg-[#1C0A00]/60 border border-[#C9A84C]/10 rounded p-5 text-left flex items-center justify-between gap-4">
                      <div>
                        <p className="text-[#C9A84C] font-bold text-sm">{b.id}</p>
                        <p className="text-[#F5ECD7] font-semibold">{b.fullName} · {b.guests} guests</p>
                        <p className="text-[#9E8A72] text-xs">{b.date} at {b.time} · {b.seatingPreference} seating</p>
                      </div>
                      <span className={`px-3 py-1 rounded text-xs font-bold border
                        ${b.status === 'confirmed' ? 'bg-emerald-900/40 text-emerald-400 border-emerald-700/40'
                        : b.status === 'cancelled' ? 'bg-red-900/40 text-red-400 border-red-700/40'
                        : 'bg-amber-900/40 text-amber-400 border-amber-700/40'}`}>
                        {b.status.charAt(0).toUpperCase() + b.status.slice(1)}
                      </span>
                    </div>
                  ))
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Confirmation Modal */}
      <AnimatePresence>
        {confirmedBooking && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center px-4 overflow-y-auto py-8">
            <motion.div initial={{ scale: 0.85, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.85, opacity: 0 }}
              transition={{ type: 'spring', damping: 20 }}
              className="bg-[#1C0A00] border border-[#C9A84C]/30 rounded p-10 max-w-md w-full text-center">
              <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.2, type: 'spring', damping: 15 }}
                className="w-20 h-20 rounded bg-[#C9A84C]/10 border-2 border-[#C9A84C] flex items-center justify-center mx-auto mb-6">
                <Check className="w-10 h-10 text-[#C9A84C]" />
              </motion.div>

              <h2 className="font-['Playfair_Display'] text-3xl font-bold text-[#F5ECD7] mb-2">Reservation Confirmed!</h2>
              <p className="text-[#9E8A72] text-sm mb-4">Your booking reference</p>
              <p className="text-[#C9A84C] font-bold text-2xl font-['Playfair_Display'] mb-6">{confirmedBooking.id}</p>

              <div className="bg-[#0D0604] rounded p-5 mb-6 text-left space-y-2.5">
                {[
                  ['Name', confirmedBooking.fullName],
                  ['Date', confirmedBooking.date],
                  ['Time', confirmedBooking.time],
                  ['Guests', `${confirmedBooking.guests} guests`],
                  ['Seating', confirmedBooking.seatingPreference],
                  ...(confirmedBooking.occasion !== 'none' ? [['Occasion', confirmedBooking.occasion]] : []),
                ].map(([label, value]) => (
                  <div key={label} className="flex justify-between text-sm">
                    <span className="text-[#9E8A72]">{label}</span>
                    <span className="text-[#F5ECD7] font-semibold capitalize">{value}</span>
                  </div>
                ))}
              </div>

              <div className="bg-emerald-900/20 border border-emerald-700/30 rounded p-4 mb-6">
                <p className="text-emerald-400 text-sm font-semibold">
                  📱 We'll confirm via WhatsApp within 30 minutes
                </p>
              </div>

              <button onClick={() => setConfirmedBooking(null)} className="w-full py-3.5 rounded bg-[#C9A84C] text-[#0D0604] font-bold hover:bg-[#E8C96A] transition-all">
                Done
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function BookingPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#0D0604]" />}>
      <BookingContent />
    </Suspense>
  );
}
