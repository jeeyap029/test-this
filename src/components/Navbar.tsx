'use client';

import React, { useState, useEffect } from 'react';
import { Menu, X, ShoppingBag, Heart, Coffee } from 'lucide-react';

interface NavbarProps {
  cartCount: number;
  wishlistCount: number;
  onOpenCart: () => void;
  onOpenWishlist?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  cartCount,
  wishlistCount,
  onOpenCart,
  onOpenWishlist,
}) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  // Detect scroll to add glassmorphism effect
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }

      // Basic scroll spy for active section highlight
      const sections = ['home', 'menu', 'collection', 'about', 'reviews', 'contact'];
      const current = sections.find((section) => {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          return rect.top <= 120 && rect.bottom >= 120;
        }
        return false;
      });
      if (current) {
        setActiveSection(current);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { label: 'Home', href: '#home', id: 'home' },
    { label: 'Menu', href: '#menu', id: 'menu' },
    { label: 'Coffee Collection', href: '#collection', id: 'collection' },
    { label: 'About', href: '#about', id: 'about' },
    { label: 'Reviews', href: '#reviews', id: 'reviews' },
    { label: 'Contact', href: '#contact', id: 'contact' },
  ];

  const handleNavClick = (href: string) => {
    setIsMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'py-4 glass-caffino border-b border-accent/10 shadow-lg shadow-black/40'
          : 'py-6 bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Brand Logo */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleNavClick('#home');
          }}
          className="flex items-center gap-2 group cursor-pointer"
        >
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-accent/80 to-accent-hover/20 flex items-center justify-center text-background border border-accent/35 group-hover:scale-105 transition-luxury shadow-lg shadow-accent/10">
            <Coffee className="w-5.5 h-5.5 text-foreground group-hover:rotate-[15deg] transition-luxury" />
          </div>
          <span className="font-heading text-2xl font-bold tracking-[0.18em] text-gradient-gold group-hover:opacity-90 transition-luxury">
            CAFFINO
          </span>
        </a>

        {/* Desktop Menu Items */}
        <div className="hidden lg:flex items-center gap-8">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(item.href);
              }}
              className={`font-accent-style text-xs font-semibold uppercase tracking-[0.15em] transition-luxury relative py-1 hover:text-accent cursor-pointer ${
                activeSection === item.id ? 'text-accent' : 'text-muted-foreground/80'
              }`}
            >
              {item.label}
              <span
                className={`absolute bottom-0 left-0 right-0 h-[1.5px] bg-accent transition-all duration-300 ${
                  activeSection === item.id ? 'w-full opacity-100' : 'w-0 opacity-0'
                }`}
              />
            </a>
          ))}
        </div>

        {/* Desktop Action Icons */}
        <div className="hidden lg:flex items-center gap-6">
          {/* Wishlist Icon */}
          <button
            onClick={onOpenWishlist}
            className="relative p-2.5 text-muted hover:text-accent transition-luxury hover:scale-105 cursor-pointer bg-white/3 rounded-full hover:bg-accent-light border border-white/5"
            title="Favorites"
          >
            <Heart className="w-4.5 h-4.5" />
            {wishlistCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-accent text-background text-[9px] font-black rounded-full flex items-center justify-center border border-background animate-pulse">
                {wishlistCount}
              </span>
            )}
          </button>

          {/* Cart Icon */}
          <button
            onClick={onOpenCart}
            className="relative p-2.5 text-muted hover:text-accent transition-luxury hover:scale-105 cursor-pointer bg-white/3 rounded-full hover:bg-accent-light border border-white/5"
            title="Shopping Cart"
          >
            <ShoppingBag className="w-4.5 h-4.5" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-accent text-background text-[9px] font-black rounded-full flex items-center justify-center border border-background shadow-md">
                {cartCount}
              </span>
            )}
          </button>

          {/* Premium CTA Button */}
          <a
            href="#menu"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#menu');
            }}
            className="px-6 py-2.5 rounded-full bg-gradient-to-r from-accent to-accent-hover text-background font-accent-style font-bold text-xs uppercase tracking-[0.12em] hover:scale-103 transition-luxury border border-accent/30 shadow-lg shadow-accent/10 hover:shadow-accent/20 cursor-pointer"
          >
            Order Now
          </a>
        </div>

        {/* Mobile menu toggle & Cart button */}
        <div className="flex lg:hidden items-center gap-4">
          <button
            onClick={onOpenCart}
            className="relative p-2.5 text-muted hover:text-accent bg-white/3 rounded-full border border-white/5 cursor-pointer"
          >
            <ShoppingBag className="w-4.5 h-4.5" />
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4.5 h-4.5 bg-accent text-background text-[8px] font-black rounded-full flex items-center justify-center border border-background">
                {cartCount}
              </span>
            )}
          </button>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="p-2.5 text-muted hover:text-accent bg-white/3 rounded-full border border-white/5 cursor-pointer"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 top-[73px] z-40 bg-background/95 backdrop-blur-xl border-t border-white/5 transition-all duration-500 lg:hidden ${
          isMobileMenuOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-4 pointer-events-none'
        }`}
      >
        <div className="p-8 flex flex-col gap-6 items-center">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                handleNavClick(item.href);
              }}
              className="text-lg font-accent-style font-bold tracking-widest text-foreground hover:text-accent transition-luxury uppercase cursor-pointer"
            >
              {item.label}
            </a>
          ))}
          
          <button
            onClick={() => {
              setIsMobileMenuOpen(false);
              if (onOpenWishlist) onOpenWishlist();
            }}
            className="flex items-center gap-2 mt-4 px-6 py-3 rounded-full border border-white/10 w-full justify-center font-accent-style text-xs font-semibold uppercase tracking-widest text-muted hover:text-accent transition-luxury cursor-pointer"
          >
            <Heart className="w-4.5 h-4.5 text-accent" />
            Favorites ({wishlistCount})
          </button>

          <a
            href="#menu"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#menu');
            }}
            className="px-8 py-3.5 rounded-full bg-accent text-background font-accent-style font-bold text-xs uppercase tracking-widest text-center w-full shadow-lg shadow-accent/10 cursor-pointer"
          >
            Order Now
          </a>
        </div>
      </div>
    </nav>
  );
};
