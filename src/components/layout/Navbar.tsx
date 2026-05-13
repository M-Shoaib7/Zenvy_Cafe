'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingCart, Menu, X, Moon, Sun, MapPin, Phone } from 'lucide-react';
import { useTheme } from 'next-themes';
import { useCart } from '@/hooks/useCart';

const navLinks = [
  { label: 'Home', href: '/' },
  { label: 'Menu', href: '/menu' },
  { label: 'Order', href: '/order' },
  { label: 'Booking', href: '/booking' },
  { label: 'Contact', href: '/contact' },
];

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { resolvedTheme, setTheme } = useTheme();
  const { totalItems } = useCart();
  const pathname = usePathname();

  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => { setMobileOpen(false); }, [pathname]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileOpen]);

  return (
    <>
      <motion.header
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-500"
      >
        {/* Top golden accent line — only when scrolled */}
        <motion.div
          animate={{ opacity: scrolled ? 1 : 0, scaleX: scrolled ? 1 : 0 }}
          transition={{ duration: 0.4 }}
          className="h-px w-full bg-linear-to-r from-transparent via-[#C9A84C]/70 to-transparent origin-center"
        />

        <div className={`transition-all duration-500 ${
          scrolled
            ? 'bg-[#0D0604]/96 backdrop-blur-2xl shadow-[0_8px_40px_rgba(0,0,0,0.6)] border-b border-[#C9A84C]/10'
            : 'bg-transparent'
        }`}>
          <div className="max-w-7xl mx-auto px-5 sm:px-8">
            <div className={`flex items-center justify-between transition-all duration-500 ${
              scrolled ? 'h-16' : 'h-20'
            }`}>

              {/* ── Logo ── */}
              <Link href="/" className="flex items-center gap-3.5 group shrink-0">
                <div className="relative">
                  <div className={`rounded bg-linear-to-br from-[#E8C96A] via-[#C9A84C] to-[#A88830] flex items-center justify-center shadow-[0_4px_20px_rgba(201,168,76,0.35)] group-hover:shadow-[0_4px_28px_rgba(201,168,76,0.6)] transition-all duration-300 group-hover:scale-105 ${
                    scrolled ? 'w-9 h-9' : 'w-11 h-11'
                  }`}>
                    <span className={`font-['Playfair_Display'] font-black text-[#0D0604] leading-none transition-all duration-300 ${
                      scrolled ? 'text-lg' : 'text-xl'
                    }`}>Z</span>
                  </div>
                  <div className="absolute inset-0 rounded border border-[#C9A84C]/30 scale-110 opacity-0 group-hover:opacity-100 transition-all duration-500" />
                </div>
                <div className="flex flex-col leading-none gap-0.5">
                  <span className={`font-['Playfair_Display'] font-bold text-[#F5ECD7] tracking-wide transition-all duration-300 ${
                    scrolled ? 'text-base' : 'text-lg'
                  }`}>
                    Zenvy<span className="text-[#C9A84C]">.</span>
                  </span>
                  <span className="text-[#C9A84C] text-[9px] font-bold tracking-[0.3em] uppercase">
                    Cafe & Restaurant
                  </span>
                </div>
              </Link>

              {/* ── Desktop Navigation ── */}
              <nav className="hidden lg:flex items-center">
                <div className="w-px h-5 bg-[#C9A84C]/15 mx-6" />
                <div className="flex items-center gap-1">
                  {navLinks.map(link => {
                    const isActive = pathname === link.href;
                    return (
                      <Link
                        key={link.href}
                        href={link.href}
                        className="relative px-4 py-2 group"
                      >
                        {isActive && (
                          <motion.div
                            layoutId="nav-pill"
                            className="absolute inset-0 rounded bg-[#C9A84C]/10 border border-[#C9A84C]/25"
                            transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                          />
                        )}
                        <span className={`relative z-10 text-[13px] font-semibold tracking-wide transition-colors duration-200 ${
                          isActive ? 'text-[#C9A84C]' : 'text-[#9E8A72] group-hover:text-[#F5ECD7]'
                        }`}>
                          {link.label}
                        </span>
                        {!isActive && (
                          <span className="absolute bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[#C9A84C] scale-0 group-hover:scale-100 transition-transform duration-200" />
                        )}
                      </Link>
                    );
                  })}
                </div>
                <div className="w-px h-5 bg-[#C9A84C]/15 mx-6" />
              </nav>

              {/* ── Right Actions ── */}
              <div className="flex items-center gap-2">

                {/* Theme toggle */}
                <button
                  onClick={() => setTheme(resolvedTheme === 'dark' ? 'light' : 'dark')}
                  className="hidden sm:flex w-9 h-9 rounded items-center justify-center text-[#9E8A72] hover:text-[#C9A84C] border border-transparent hover:border-[#C9A84C]/25 hover:bg-[#C9A84C]/8 transition-all duration-200"
                  aria-label="Toggle theme"
                >
                  {mounted
                    ? resolvedTheme === 'dark'
                      ? <Sun className="w-4.5 h-4.5" />
                      : <Moon className="w-4.5 h-4.5" />
                    : <Moon className="w-4.5 h-4.5" />
                  }
                </button>

                {/* Cart */}
                <Link
                  href="/order"
                  className="relative flex w-9 h-9 rounded items-center justify-center text-[#9E8A72] hover:text-[#C9A84C] border border-transparent hover:border-[#C9A84C]/25 hover:bg-[#C9A84C]/8 transition-all duration-200"
                  aria-label="View cart"
                >
                  <ShoppingCart className="w-4.5 h-4.5" />
                  <AnimatePresence>
                    {totalItems > 0 && (
                      <motion.span
                        initial={{ scale: 0, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0, opacity: 0 }}
                        className="absolute -top-0.5 -right-0.5 min-w-4.25 h-4.25 rounded-full bg-[#C9A84C] text-[#0D0604] text-[9px] font-black flex items-center justify-center px-1 shadow-[0_0_8px_rgba(201,168,76,0.6)]"
                      >
                        {totalItems > 9 ? '9+' : totalItems}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </Link>

                {/* Reserve Now CTA */}
                <Link
                  href="/booking"
                  className="hidden md:flex items-center gap-2 ml-2 px-6 py-2.5 rounded text-[13px] font-bold text-[#0D0604] transition-all duration-300
                    bg-linear-to-r from-[#E8C96A] via-[#C9A84C] to-[#A88830]
                    hover:shadow-[0_0_28px_rgba(201,168,76,0.55)] hover:scale-[1.02] active:scale-[0.97]"
                >
                  Reserve a Table
                </Link>

                {/* Hamburger — mobile only */}
                <button
                  onClick={() => setMobileOpen(!mobileOpen)}
                  className="lg:hidden flex items-center justify-center w-9 h-9 rounded border border-[#C9A84C]/20 text-[#F5ECD7] hover:text-[#C9A84C] hover:border-[#C9A84C]/50 hover:bg-[#C9A84C]/8 transition-all duration-200 ml-1"
                  aria-label="Toggle menu"
                >
                  <motion.div animate={{ rotate: mobileOpen ? 90 : 0 }} transition={{ duration: 0.25 }}>
                    {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
                  </motion.div>
                </button>
              </div>

            </div>
          </div>
        </div>
      </motion.header>

      {/* ══════════════════════════════════════
          Mobile full-screen overlay
      ══════════════════════════════════════ */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-40 lg:hidden overflow-hidden"
          >
            <div className="absolute inset-0 bg-[#0D0604]/98 backdrop-blur-2xl" />
            <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-125 h-125 rounded-full bg-[#C9A84C]/5 blur-3xl pointer-events-none" />

            <div className="relative h-full flex flex-col">
              {/* Top bar */}
              <div className="flex items-center justify-between px-5 py-5">
                <Link href="/" className="flex items-center gap-3 group" onClick={() => setMobileOpen(false)}>
                  <div className="w-10 h-10 rounded bg-linear-to-br from-[#E8C96A] via-[#C9A84C] to-[#A88830] flex items-center justify-center shadow-lg">
                    <span className="font-['Playfair_Display'] font-black text-[#0D0604] text-xl leading-none">Z</span>
                  </div>
                  <div className="flex flex-col leading-none gap-0.5">
                    <span className="font-['Playfair_Display'] font-bold text-[#F5ECD7] text-base tracking-wide">
                      Zenvy<span className="text-[#C9A84C]">.</span>
                    </span>
                    <span className="text-[#C9A84C] text-[9px] font-bold tracking-[0.3em] uppercase">Cafe & Restaurant</span>
                  </div>
                </Link>
                <button
                  onClick={() => setMobileOpen(false)}
                  className="w-9 h-9 rounded border border-[#C9A84C]/25 flex items-center justify-center text-[#9E8A72] hover:text-[#C9A84C] hover:border-[#C9A84C]/50 transition-all"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="h-px mx-5 bg-linear-to-r from-transparent via-[#C9A84C]/30 to-transparent" />

              {/* Nav links */}
              <nav className="flex-1 flex flex-col justify-center px-8 gap-1">
                {navLinks.map((link, i) => {
                  const isActive = pathname === link.href;
                  return (
                    <motion.div
                      key={link.href}
                      initial={{ opacity: 0, x: -30 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.07 + 0.1, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    >
                      <Link
                        href={link.href}
                        className={`flex items-center justify-between py-4 border-b group transition-colors duration-200 ${
                          isActive
                            ? 'border-[#C9A84C]/20 text-[#C9A84C]'
                            : 'border-[#C9A84C]/8 text-[#9E8A72] hover:text-[#F5ECD7]'
                        }`}
                      >
                        <span className="font-['Playfair_Display'] text-3xl font-bold">{link.label}</span>
                        <span className={`text-sm transition-all duration-300 ${
                          isActive ? 'opacity-100 text-[#C9A84C]' : 'opacity-0 -translate-x-2 group-hover:opacity-60 group-hover:translate-x-0'
                        }`}>→</span>
                      </Link>
                    </motion.div>
                  );
                })}

                {/* Reserve CTA */}
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.48, duration: 0.4 }}
                  className="pt-8"
                >
                  <Link
                    href="/booking"
                    className="flex items-center justify-center w-full py-4 rounded font-bold text-lg text-[#0D0604]
                      bg-linear-to-r from-[#E8C96A] via-[#C9A84C] to-[#A88830]
                      hover:shadow-[0_0_32px_rgba(201,168,76,0.5)] transition-all duration-300"
                  >
                    Reserve a Table
                  </Link>
                </motion.div>
              </nav>

              {/* Bottom info */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.55 }}
                className="px-8 pb-10 space-y-5"
              >
                <div className="h-px bg-linear-to-r from-transparent via-[#C9A84C]/20 to-transparent" />
                <div className="flex items-start justify-between">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-[#9E8A72] text-sm">
                      <MapPin className="w-3.5 h-3.5 text-[#C9A84C] shrink-0" />
                      <span>DHA Phase 5, Karachi</span>
                    </div>
                    <div className="flex items-center gap-2 text-[#9E8A72] text-sm">
                      <Phone className="w-3.5 h-3.5 text-[#C9A84C] shrink-0" />
                      <a href="tel:+923215550123" className="hover:text-[#C9A84C] transition-colors">+92 321 555 0123</a>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <a href="#" className="w-9 h-9 rounded border border-[#C9A84C]/20 flex items-center justify-center text-[#9E8A72] hover:text-[#C9A84C] hover:border-[#C9A84C]/50 transition-all">
                      <InstagramIcon />
                    </a>
                  </div>
                </div>
                <p className="font-['Cormorant_Garamond'] italic text-[#9E8A72]/70 text-sm text-center">
                  "Where Every Sip Tells a Story"
                </p>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
