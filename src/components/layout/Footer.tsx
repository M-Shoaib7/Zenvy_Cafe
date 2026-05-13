'use client';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Clock } from 'lucide-react';

const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-4 h-4">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const FacebookIcon = () => (
  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const footerLinks = {
  about: [
    { label: 'Our Story', href: '/#about' },
    { label: 'Meet the Team', href: '/#about' },
    { label: 'Gallery', href: '/#gallery' },
    { label: 'Press', href: '/contact' },
  ],
  quickLinks: [
    { label: 'Home', href: '/' },
    { label: 'Menu', href: '/menu' },
    { label: 'Order Online', href: '/order' },
    { label: 'Book a Table', href: '/booking' },
    { label: 'Contact Us', href: '/contact' },
  ],
  cuisines: [
    { label: '☕ Coffee & Beverages', href: '/menu?cat=coffee' },
    { label: '🍛 Pakistani Cuisine', href: '/menu?cat=pakistani' },
    { label: '🍜 Chinese Cuisine', href: '/menu?cat=chinese' },
    { label: '🍝 Italian Cuisine', href: '/menu?cat=italian' },
    { label: '🥙 Turkish Cuisine', href: '/menu?cat=turkish' },
    { label: '🍰 Desserts', href: '/menu?cat=desserts' },
  ],
};

export default function Footer() {
  return (
    <footer className="relative bg-[#0D0604] border-t border-[#C9A84C]/20">
      {/* Gold top accent */}
      <div className="h-px w-full bg-linear-to-r from-transparent via-[#C9A84C] to-transparent" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand */}
          <div>
            <Link href="/" className="flex items-center gap-3 mb-4 group w-fit">
              <div className="w-10 h-10 rounded-full bg-linear-to-br from-[#C9A84C] to-[#A88830] flex items-center justify-center">
                <span className="font-['Playfair_Display'] font-black text-[#0D0604] text-xl">Z</span>
              </div>
              <div className="flex flex-col leading-none">
                <span className="font-['Playfair_Display'] font-bold text-[#F5ECD7] text-lg">Zenvy</span>
                <span className="text-[#C9A84C] text-[10px] font-semibold tracking-[0.2em] uppercase">Cafe</span>
              </div>
            </Link>
            <p className="font-['Cormorant_Garamond'] italic text-[#9E8A72] text-base leading-relaxed mb-6">
              "Where Every Sip Tells a Story"
            </p>
            <p className="text-[#9E8A72] text-sm leading-relaxed mb-6">
              A symphony of Pakistani warmth, Italian elegance, Chinese tradition, and Turkish heritage — all under one roof in the heart of Karachi.
            </p>
            {/* Social icons */}
            <div className="flex items-center gap-3">
              {[
                { href: '#', label: 'Instagram', custom: <InstagramIcon /> },
                { href: '#', label: 'Facebook', custom: <FacebookIcon /> },
                {
                  href: '#',
                  label: 'TikTok',
                  custom: (
                    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                      <path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.33-6.34V9.07a8.16 8.16 0 004.77 1.52V7.12a4.85 4.85 0 01-1-.43z" />
                    </svg>
                  )
                },
                {
                  href: '#',
                  label: 'WhatsApp',
                  custom: (
                    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                    </svg>
                  )
                },
              ].map(({ href, label, custom }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-9 h-9 rounded-full border border-[#C9A84C]/20 flex items-center justify-center text-[#9E8A72] hover:text-[#C9A84C] hover:border-[#C9A84C]/60 hover:bg-[#C9A84C]/10 transition-all duration-300"
                >
                  {custom}
                </a>
              ))}
            </div>
          </div>

          {/* About */}
          <div>
            <h4 className="font-['Playfair_Display'] font-bold text-[#F5ECD7] text-lg mb-5">About</h4>
            <ul className="space-y-3">
              {footerLinks.about.map(link => (
                <li key={link.label}>
                  <Link href={link.href} className="text-[#9E8A72] hover:text-[#C9A84C] text-sm transition-colors duration-200">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <h4 className="font-['Playfair_Display'] font-bold text-[#F5ECD7] text-lg mt-8 mb-5">Quick Links</h4>
            <ul className="space-y-3">
              {footerLinks.quickLinks.map(link => (
                <li key={link.label}>
                  <Link href={link.href} className="text-[#9E8A72] hover:text-[#C9A84C] text-sm transition-colors duration-200">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Cuisines */}
          <div>
            <h4 className="font-['Playfair_Display'] font-bold text-[#F5ECD7] text-lg mb-5">Our Cuisines</h4>
            <ul className="space-y-3">
              {footerLinks.cuisines.map(link => (
                <li key={link.label}>
                  <Link href={link.href} className="text-[#9E8A72] hover:text-[#C9A84C] text-sm transition-colors duration-200">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-['Playfair_Display'] font-bold text-[#F5ECD7] text-lg mb-5">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 text-[#C9A84C] mt-0.5 shrink-0" />
                <span className="text-[#9E8A72] text-sm">Plot 45, Zamzama Boulevard, DHA Phase 5, Karachi, Pakistan</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-[#C9A84C] shrink-0" />
                <a href="tel:+923215550123" className="text-[#9E8A72] hover:text-[#C9A84C] text-sm transition-colors">+92 321 555 0123</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-[#C9A84C] shrink-0" />
                <a href="mailto:hello@zenvycafe.pk" className="text-[#9E8A72] hover:text-[#C9A84C] text-sm transition-colors">hello@zenvycafe.pk</a>
              </li>
              <li className="flex items-start gap-3">
                <Clock className="w-4 h-4 text-[#C9A84C] mt-0.5 shrink-0" />
                <div className="text-[#9E8A72] text-sm space-y-1">
                  <p className="text-red-400/80">Mon: Closed</p>
                  <p>Tue–Thu: 10AM – 11PM</p>
                  <p>Fri–Sat: 10AM – 12AM</p>
                  <p>Sun: 11AM – 11PM</p>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-[#C9A84C]/10 pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[#9E8A72] text-xs text-center sm:text-left">
            © 2024 Zenvy Cafe · Karachi, Pakistan · All Rights Reserved
          </p>
          <div className="flex items-center gap-2 text-emerald-400 text-xs font-semibold">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            100% Halal Certified
          </div>
        </div>
      </div>
    </footer>
  );
}
