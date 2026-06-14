'use client';

import React, { useState, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ArrowRight, ChevronDown, Coffee, Heart, ShoppingBag } from 'lucide-react';

// Sub-components
import { Navbar } from '@/components/Navbar';
import { ThreeCanvas } from '@/components/ThreeCanvas';
import { CartDrawer, CartItem, WishlistItem } from '@/components/CartDrawer';
import { FeaturedSection } from '@/components/FeaturedSection';
import { StatsSection } from '@/components/StatsSection';
import { MenuSection } from '@/components/MenuSection';
import { AboutSection } from '@/components/AboutSection';
import { TimelineSection } from '@/components/TimelineSection';
import { ReviewsSection } from '@/components/ReviewsSection';
import { GallerySection } from '@/components/GallerySection';
import { Newsletter } from '@/components/Newsletter';
import { Footer } from '@/components/Footer';

export default function Home() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [wishlistItems, setWishlistItems] = useState<WishlistItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cartActiveTab, setCartActiveTab] = useState<'cart' | 'wishlist'>('cart');

  // GSAP animation refs
  const heroTextRef = useRef<HTMLDivElement>(null);
  const heroCanvasRef = useRef<HTMLDivElement>(null);

  // Load cart and wishlist from localStorage if available
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem('caffino_cart');
      const savedWishlist = localStorage.getItem('caffino_wishlist');
      if (savedCart) setCartItems(JSON.parse(savedCart));
      if (savedWishlist) setWishlistItems(JSON.parse(savedWishlist));
    } catch (e) {
      console.error('Error loading cart/wishlist', e);
    }
  }, []);

  // Sync cart to localStorage
  const saveCart = (items: CartItem[]) => {
    setCartItems(items);
    try {
      localStorage.setItem('caffino_cart', JSON.stringify(items));
    } catch (e) {}
  };

  // Sync wishlist to localStorage
  const saveWishlist = (items: WishlistItem[]) => {
    setWishlistItems(items);
    try {
      localStorage.setItem('caffino_wishlist', JSON.stringify(items));
    } catch (e) {}
  };

  // 1. Cart Handlers
  const handleAddToCart = (product: any) => {
    const existing = cartItems.find((item) => item.id === product.id);
    if (existing) {
      const updated = cartItems.map((item) =>
        item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
      );
      saveCart(updated);
    } else {
      const newItem: CartItem = {
        id: product.id,
        name: product.name,
        price: product.price,
        description: product.description || '',
        image: product.image || '☕',
        quantity: 1,
      };
      saveCart([...cartItems, newItem]);
    }
    // Automatically open cart drawer to cart tab
    setCartActiveTab('cart');
    setIsCartOpen(true);
  };

  const handleUpdateQuantity = (id: number, delta: number) => {
    const updated = cartItems
      .map((item) => {
        if (item.id === id) {
          const nextQty = item.quantity + delta;
          return nextQty > 0 ? { ...item, quantity: nextQty } : null;
        }
        return item;
      })
      .filter((item): item is CartItem => item !== null);
    saveCart(updated);
  };

  const handleRemoveFromCart = (id: number) => {
    const updated = cartItems.filter((item) => item.id !== id);
    saveCart(updated);
  };

  const handleClearCart = () => {
    saveCart([]);
  };

  // 2. Wishlist Handlers
  const handleToggleWishlist = (product: any) => {
    const existing = wishlistItems.find((item) => item.id === product.id);
    if (existing) {
      const updated = wishlistItems.filter((item) => item.id !== product.id);
      saveWishlist(updated);
    } else {
      const newItem: WishlistItem = {
        id: product.id,
        name: product.name,
        price: product.price,
        description: product.description || '',
        image: product.image || '☕',
      };
      saveWishlist([...wishlistItems, newItem]);
    }
  };

  const handleRemoveFromWishlist = (id: number) => {
    const updated = wishlistItems.filter((item) => item.id !== id);
    saveWishlist(updated);
  };

  // 3. Hero Entrance Animations (GSAP)
  useEffect(() => {
    if (!heroTextRef.current || !heroCanvasRef.current) return;

    // Reset initial states for smooth fade-ins
    const elements = heroTextRef.current.children;
    gsap.set(elements, { opacity: 0, y: 30 });
    gsap.set(heroCanvasRef.current, { opacity: 0, scale: 0.9 });

    const tl = gsap.timeline({ defaults: { ease: 'power3.out', duration: 1.2 } });
    
    // Staggered text fade in
    tl.to(elements, {
      opacity: 1,
      y: 0,
      stagger: 0.2,
      delay: 0.3
    });

    // 3D Canvas fade in & scale zoom
    tl.to(heroCanvasRef.current, {
      opacity: 1,
      scale: 1,
      duration: 1.6
    }, "-=1.0");

  }, []);

  const totalCartCount = cartItems.reduce((acc, item) => acc + item.quantity, 0);
  const wishlistIds = wishlistItems.map((item) => item.id);

  const handleScrollToMenu = (e: React.MouseEvent) => {
    e.preventDefault();
    const menuEl = document.getElementById('menu');
    if (menuEl) {
      menuEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col font-sans select-none antialiased">
      {/* Navbar Section */}
      <Navbar
        cartCount={totalCartCount}
        wishlistCount={wishlistItems.length}
        onOpenCart={() => {
          setCartActiveTab('cart');
          setIsCartOpen(true);
        }}
        onOpenWishlist={() => {
          setCartActiveTab('wishlist');
          setIsCartOpen(true);
        }}
      />

      {/* Hero Section */}
      <section 
        id="home" 
        className="min-h-screen relative flex items-center justify-center pt-24 pb-12 overflow-hidden bg-gradient-to-b from-[#050201] via-[#100604] to-[#0a0503]"
      >
        {/* Soft warmth lighting ambient textures */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[80%] aspect-square max-w-[900px] bg-accent/2 rounded-full blur-[180px] pointer-events-none animate-pulse-glow" />

        <div className="max-w-7xl mx-auto px-6 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center relative z-10">
          
          {/* Left Text details (7 cols on large) */}
          <div 
            ref={heroTextRef}
            className="lg:col-span-7 flex flex-col text-center lg:text-left items-center lg:items-start space-y-6 md:space-y-8 order-2 lg:order-1"
          >
            {/* Tagline pill */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-accent-light border border-accent/15 text-[10px] md:text-xs font-accent-style font-extrabold uppercase tracking-widest text-accent shadow-inner">
              <span className="w-1.5 h-1.5 rounded-full bg-accent animate-ping" />
              Est. 2026 / Master Roasters
            </div>

            {/* Headline */}
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-heading font-black leading-tight text-gradient-cream">
              Experience the <span className="text-gradient-gold block lg:inline">Art of Coffee</span>
            </h1>

            {/* Subheading */}
            <p className="text-muted text-sm md:text-base max-w-xl leading-relaxed">
              Discover handcrafted coffee drinks made from the world's finest beans. We engineer micro-batches to unleash notes that excite the senses.
            </p>

            {/* Call to action buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto pt-2">
              <a
                href="#menu"
                onClick={handleScrollToMenu}
                className="w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-accent to-accent-hover text-background font-accent-style font-black text-xs uppercase tracking-widest hover:scale-[1.02] hover:shadow-lg hover:shadow-accent/15 transition-luxury flex items-center justify-center gap-2 cursor-pointer"
              >
                Explore Menu
                <ArrowRight className="w-4 h-4" />
              </a>
              <button
                onClick={() => {
                  handleAddToCart({
                    id: 1, // Fallback default card is Espresso
                    name: "Espresso",
                    price: 149,
                    description: "Artisan Select",
                    image: "☕",
                  });
                }}
                className="w-full sm:w-auto px-8 py-4 rounded-full border border-accent/25 hover:border-accent text-foreground hover:bg-accent-light font-accent-style font-black text-xs uppercase tracking-widest transition-luxury flex items-center justify-center gap-2 cursor-pointer bg-white/2"
              >
                Order Now
              </button>
            </div>
          </div>

          {/* Right 3D Cup Model canvas (5 cols on large) */}
          <div 
            ref={heroCanvasRef}
            className="lg:col-span-5 h-[350px] sm:h-[450px] lg:h-[550px] order-1 lg:order-2 flex justify-center items-center relative"
          >
            {/* Visual backdrop soft glow */}
            <div className="absolute inset-0 bg-accent/2 rounded-full blur-[100px] pointer-events-none scale-75" />
            <ThreeCanvas />
          </div>

        </div>

        {/* Scroll Indicator */}
        <a
          href="#featured"
          onClick={(e) => {
            e.preventDefault();
            document.getElementById('featured')?.scrollIntoView({ behavior: 'smooth' });
          }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 cursor-pointer opacity-70 hover:opacity-100 transition-luxury group"
        >
          <span className="font-accent-style text-[9px] font-bold text-accent uppercase tracking-widest">
            SCROLL DOWN
          </span>
          <div className="w-6 h-10 rounded-full border border-accent/20 flex justify-center p-1 bg-black/20">
            <div className="w-1 h-2 bg-accent rounded-full animate-scroll" />
          </div>
        </a>
      </section>

      {/* Featured Section */}
      <FeaturedSection onAddToCart={handleAddToCart} />

      {/* Statistics counters Section */}
      <StatsSection />

      {/* Coffee Curated Menu */}
      <MenuSection
        onAddToCart={handleAddToCart}
        onToggleWishlist={handleToggleWishlist}
        wishlistIds={wishlistIds}
      />

      {/* About Section */}
      <AboutSection />

      {/* Roasting process Timeline */}
      <TimelineSection />

      {/* Customer Reviews Section */}
      <ReviewsSection />

      {/* Gallery Showcase grid */}
      <GallerySection />

      {/* Coffee VIP Club newsletter */}
      <Newsletter />

      {/* Footer Section */}
      <Footer />

      {/* Shopping Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        wishlistItems={wishlistItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveFromCart={handleRemoveFromCart}
        onAddToCart={handleAddToCart}
        onRemoveFromWishlist={handleRemoveFromWishlist}
        onClearCart={handleClearCart}
        activeTab={cartActiveTab}
        setActiveTab={setCartActiveTab}
      />
    </div>
  );
}
