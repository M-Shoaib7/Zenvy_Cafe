'use client';
import Image from 'next/image';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MapPin, Phone, Mail, Clock,
  Check, ChevronDown, Send
} from 'lucide-react';

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}
import toast from 'react-hot-toast';

const faqItems = [
  {
    q: 'Is Zenvy Cafe 100% Halal?',
    a: 'Absolutely. Every single ingredient we use is sourced from certified halal suppliers. Our kitchen is a dedicated halal kitchen, and we have never and will never compromise on this commitment.',
  },
  {
    q: 'Do you offer catering services?',
    a: 'Yes! We offer full catering services for corporate events, weddings, birthdays, and private gatherings. Please contact us at hello@zenvycafe.pk or call us to discuss your requirements.',
  },
  {
    q: 'Is there parking available?',
    a: 'Yes, we have dedicated valet parking available at the entrance. There is also a large parking area in the Zamzama Boulevard complex that is available to our guests.',
  },
  {
    q: 'Can I host a private event at Zenvy Cafe?',
    a: 'We have a beautiful private dining room that can accommodate up to 30 guests. It\'s perfect for corporate dinners, engagement parties, and intimate celebrations. Please contact us to check availability.',
  },
  {
    q: 'Do you accept reservations for large groups?',
    a: 'We welcome large groups! For parties of 10 or more, we recommend booking at least 48 hours in advance. Use our online booking form or call us directly to make arrangements.',
  },
  {
    q: 'What are your vegetarian options?',
    a: 'We have a wide variety of vegetarian dishes including Palak Paneer, Dal Makhani, Penne Arrabbiata, Margherita Pizza, Truffle Mushroom Pasta, Caesar Salad, Mercimek Soup, and all our vegetarian desserts and beverages.',
  },
  {
    q: 'Do you offer home delivery?',
    a: 'Yes! We offer delivery within a 10 km radius of our location in DHA Phase 5 Karachi. You can place a delivery order through our website\'s Order page. Delivery fee is Rs. 150.',
  },
  {
    q: 'Is there a dress code?',
    a: 'We welcome guests in smart casual to formal attire. While we don\'t enforce a strict dress code, we do ask that guests maintain a level of elegance befitting our dining experience. Beach or sportswear is not recommended.',
  },
];

const subjects = [
  'General Inquiry',
  'Reservation',
  'Catering',
  'Feedback',
  'Corporate Events',
  'Other',
];

function FAQItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border border-[#C9A84C]/10 rounded overflow-hidden hover:border-[#C9A84C]/25 transition-colors">
      <button
        onClick={() => setOpen(!open)}
        className="w-full flex items-center justify-between gap-4 p-5 text-left"
      >
        <span className="text-[#F5ECD7] font-semibold text-sm">{q}</span>
        <ChevronDown className={`w-4 h-4 text-[#C9A84C] shrink-0 transition-transform duration-300 ${open ? 'rotate-180' : ''}`} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <p className="px-5 pb-5 text-[#9E8A72] text-sm leading-relaxed border-t border-[#C9A84C]/10 pt-4">{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function ContactPage() {
  const [form, setForm] = useState({ fullName: '', email: '', phone: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.SyntheticEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.fullName || !form.email || !form.message || !form.subject) {
      toast.error('Please fill all required fields.');
      return;
    }
    setSubmitted(true);
    toast.success('Message sent! We\'ll respond within 24 hours.', {
      style: { background: '#1C0A00', color: '#F5ECD7', border: '1px solid rgba(201,168,76,0.3)' },
    });
  };

  const inputClass = "w-full bg-[#0D0604] border border-[#C9A84C]/20 rounded px-4 py-3.5 text-[#F5ECD7] placeholder:text-[#9E8A72]/50 focus:outline-none focus:border-[#C9A84C]/60 transition-colors text-sm";
  const labelClass = "block text-[#9E8A72] text-xs font-semibold uppercase tracking-wider mb-2";

  return (
    <div>
      {/* Hero */}
      <section className="relative h-[40vh] flex items-center justify-center overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?w=1920&q=85"
          alt="Contact Zenvy Cafe"
          fill
          priority
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-[#0D0604]/75" />
        <div className="relative z-10 text-center px-4">
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="section-label mb-4">GET IN TOUCH</motion.p>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35 }} className="font-['Playfair_Display'] text-5xl md:text-6xl font-bold text-[#F5ECD7] mb-3">
            Contact <span className="text-gold-gradient">Us</span>
          </motion.h1>
          <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="font-['Cormorant_Garamond'] italic text-[#9E8A72] text-lg">
            We'd love to hear from you
          </motion.p>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        {/* Split layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          {/* Left: Contact info */}
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }}>
            <p className="section-label mb-3">FIND US</p>
            <h2 className="font-['Playfair_Display'] text-3xl font-bold text-[#F5ECD7] mb-8">
              We're Right Here
            </h2>

            <div className="space-y-6 mb-8">
              {[
                {
                  Icon: MapPin,
                  label: 'Address',
                  content: 'Plot 45, Zamzama Boulevard, DHA Phase 5, Karachi, Pakistan',
                  link: null,
                },
                {
                  Icon: Phone,
                  label: 'Phone',
                  content: '+92 321 555 0123',
                  link: 'tel:+923215550123',
                },
                {
                  Icon: Mail,
                  label: 'Email',
                  content: 'hello@zenvycafe.pk',
                  link: 'mailto:hello@zenvycafe.pk',
                },
              ].map(({ Icon, label, content, link }) => (
                <div key={label} className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded bg-[#C9A84C]/10 border border-[#C9A84C]/20 flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-[#C9A84C]" />
                  </div>
                  <div>
                    <p className="text-[#9E8A72] text-xs font-semibold uppercase tracking-wider mb-1">{label}</p>
                    {link ? (
                      <a href={link} className="text-[#F5ECD7] hover:text-[#C9A84C] transition-colors text-sm font-medium">{content}</a>
                    ) : (
                      <p className="text-[#F5ECD7] text-sm font-medium">{content}</p>
                    )}
                  </div>
                </div>
              ))}

              {/* Hours */}
              <div className="flex items-start gap-4">
                <div className="w-11 h-11 rounded bg-[#C9A84C]/10 border border-[#C9A84C]/20 flex items-center justify-center shrink-0">
                  <Clock className="w-5 h-5 text-[#C9A84C]" />
                </div>
                <div>
                  <p className="text-[#9E8A72] text-xs font-semibold uppercase tracking-wider mb-2">Opening Hours</p>
                  <div className="space-y-1 text-sm">
                    <p className="text-red-400/80">Monday: Closed</p>
                    <p className="text-[#F5ECD7]">Tuesday – Thursday: 10:00 AM – 11:00 PM</p>
                    <p className="text-[#F5ECD7]">Friday – Saturday: 10:00 AM – 12:00 AM</p>
                    <p className="text-[#F5ECD7]">Sunday: 11:00 AM – 11:00 PM</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Social media */}
            <div>
              <p className="text-[#9E8A72] text-xs font-semibold uppercase tracking-wider mb-4">Follow Us</p>
              <div className="flex gap-3">
                {[
                  { Icon: InstagramIcon, label: 'Instagram', href: '#' },
                  { Icon: FacebookIcon, label: 'Facebook', href: '#' },
                ].map(({ Icon, label, href }) => (
                  <a key={label} href={href} aria-label={label}
                    className="flex items-center gap-2 px-4 py-2.5 rounded border border-[#C9A84C]/20 text-[#9E8A72] hover:text-[#C9A84C] hover:border-[#C9A84C]/50 hover:bg-[#C9A84C]/5 transition-all text-sm font-medium">
                    <Icon />
                    {label}
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right: Contact form */}
          <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4 }}>
            {submitted ? (
              <div className="bg-[#1C0A00]/80 border border-[#C9A84C]/15 rounded p-10 text-center h-full flex flex-col items-center justify-center">
                <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', damping: 15 }}
                  className="w-20 h-20 rounded bg-[#C9A84C]/10 border-2 border-[#C9A84C] flex items-center justify-center mb-6">
                  <Check className="w-10 h-10 text-[#C9A84C]" />
                </motion.div>
                <h3 className="font-['Playfair_Display'] text-2xl font-bold text-[#F5ECD7] mb-2">Message Sent!</h3>
                <p className="text-[#9E8A72] text-sm mb-6">Thank you for reaching out. We'll get back to you within 24 hours.</p>
                <button onClick={() => setSubmitted(false)} className="px-6 py-3 rounded border border-[#C9A84C]/30 text-[#C9A84C] font-semibold hover:bg-[#C9A84C]/10 transition-all text-sm">
                  Send Another Message
                </button>
              </div>
            ) : (
              <div className="bg-[#1C0A00]/80 border border-[#C9A84C]/15 rounded p-8">
                <h3 className="font-['Playfair_Display'] text-2xl font-bold text-[#F5ECD7] mb-6">Send Us a Message</h3>
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className={labelClass}>Full Name *</label>
                      <input value={form.fullName} onChange={e => setForm(p => ({ ...p, fullName: e.target.value }))} placeholder="Your name" className={inputClass} />
                    </div>
                    <div>
                      <label className={labelClass}>Email *</label>
                      <input type="email" value={form.email} onChange={e => setForm(p => ({ ...p, email: e.target.value }))} placeholder="your@email.com" className={inputClass} />
                    </div>
                  </div>
                  <div>
                    <label className={labelClass}>Phone (optional)</label>
                    <input type="tel" value={form.phone} onChange={e => setForm(p => ({ ...p, phone: e.target.value }))} placeholder="+92 300 000 0000" className={inputClass} />
                  </div>
                  <div>
                    <label className={labelClass}>Subject *</label>
                    <select value={form.subject} onChange={e => setForm(p => ({ ...p, subject: e.target.value }))} className={`${inputClass} appearance-none`}>
                      <option value="">Select a subject...</option>
                      {subjects.map(s => <option key={s} value={s}>{s}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className={labelClass}>Message *</label>
                    <textarea value={form.message} onChange={e => setForm(p => ({ ...p, message: e.target.value }))} placeholder="How can we help you?" rows={4} className={`${inputClass} resize-none`} />
                  </div>
                  <button type="submit" className="w-full flex items-center justify-center gap-2 py-4 rounded bg-[#C9A84C] text-[#0D0604] font-bold text-base hover:bg-[#E8C96A] hover:shadow-[0_0_20px_rgba(201,168,76,0.4)] transition-all duration-300">
                    <Send className="w-4 h-4" /> Send Message
                  </button>
                </form>
              </div>
            )}
          </motion.div>
        </div>

        {/* Map */}
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="mb-20 rounded overflow-hidden border border-[#C9A84C]/15 relative">
          <div className="relative h-100 bg-[#1C0A00]">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3619.5948977827!2d67.0694!3d24.7921!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMjTCsDQ3JzMxLjYiTiA2N8KwMDQnMTUuNCJF!5e0!3m2!1sen!2s!4v1!5m2!1sen!2s"
              width="100%"
              height="400"
              style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) saturate(0.8)' }}
              allowFullScreen
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Zenvy Cafe Location"
            />
          </div>
          {/* Address overlay */}
          <div className="absolute bottom-6 left-6 glass-dark rounded p-4 max-w-xs">
            <p className="text-[#C9A84C] font-bold text-sm mb-1">Zenvy Cafe</p>
            <p className="text-[#F5ECD7] text-xs">Plot 45, Zamzama Boulevard</p>
            <p className="text-[#F5ECD7] text-xs">DHA Phase 5, Karachi</p>
          </div>
        </motion.div>

        {/* FAQ */}
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <div className="text-center mb-10">
            <p className="section-label mb-3">FAQ</p>
            <h2 className="font-['Playfair_Display'] text-4xl font-bold text-[#F5ECD7] mb-2">
              Frequently Asked <span className="text-gold-gradient">Questions</span>
            </h2>
            <div className="w-16 h-0.5 bg-[#C9A84C] mx-auto mt-4" />
          </div>

          <div className="max-w-3xl mx-auto space-y-3">
            {faqItems.map((item, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 10 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}>
                <FAQItem q={item.q} a={item.a} />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
