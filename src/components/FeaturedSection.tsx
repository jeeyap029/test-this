'use client';

import React, { useState, useRef } from 'react';
import { ShoppingBag, Star, Flame, Trophy } from 'lucide-react';

interface FeaturedDrink {
  id: number;
  name: string;
  price: number;
  tag: string;
  rating: number;
  image: string;
  description: string;
  notes: string[];
}

interface FeaturedSectionProps {
  onAddToCart: (item: any) => void;
}

export const FeaturedSection: React.FC<FeaturedSectionProps> = ({ onAddToCart }) => {
  const featuredDrinks: FeaturedDrink[] = [
    {
      id: 101,
      name: "Signature Espresso",
      price: 349,
      tag: "Pure Artisan",
      rating: 4.9,
      image: "☕",
      description: "Our crown jewel. A triple-shot extraction of single-origin Ethiopian Geisha beans. Bold, bright, and complex with honey and jasmine notes.",
      notes: ["Geisha Origin", "Gold Crema", "Intense Extraction"]
    },
    {
      id: 102,
      name: "Golden Caramel Latte",
      price: 399,
      tag: "Best Seller",
      rating: 5.0,
      image: "🥛",
      description: "Creamy steamed microfoam blended with double-shot espresso, organic house-made caramel syrup, and topped with edible 24K gold flakes.",
      notes: ["Edible Gold", "Creamy Foam", "House Caramel"]
    },
    {
      id: 103,
      name: "Dark Chocolate Mocha",
      price: 449,
      tag: "Chef's Choice",
      rating: 4.8,
      image: "🍫",
      description: "Rich espresso combined with premium 72% Madagascar dark chocolate cocoa, silky steamed milk, and crowned with Madagascar vanilla whipped cream.",
      notes: ["Madagascar Cocoa", "Whipped Cream", "Velvet Textures"]
    }
  ];

  return (
    <section id="featured" className="py-24 bg-gradient-to-b from-background to-secondary/30 relative overflow-hidden">
      {/* Background radial soft light glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-accent/3 rounded-full blur-[160px] pointer-events-none animate-pulse-glow" />

      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <span className="font-accent-style text-xs font-bold text-accent uppercase tracking-[0.25em] block">
            THE CAFFINO EXPERIENCE
          </span>
          <h2 className="text-4xl md:text-5xl lg:text-6xl text-gradient-gold leading-tight">
            Our Signature Creations
          </h2>
          <p className="text-muted text-sm md:text-base max-w-2xl mx-auto leading-relaxed">
            Meticulously engineered recipes prepared by master baristas, designed for those who appreciate the absolute peak of coffee craftsmanship.
          </p>
        </div>

        {/* Featured Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {featuredDrinks.map((drink) => (
            <TiltCard key={drink.id} drink={drink} onAddToCart={onAddToCart} />
          ))}
        </div>

      </div>
    </section>
  );
};

// 3D Tilt Card Component using vanilla React State & CSS Perspective
const TiltCard: React.FC<{ drink: FeaturedDrink; onAddToCart: (item: any) => void }> = ({
  drink,
  onAddToCart,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const card = cardRef.current;
    const rect = card.getBoundingClientRect();
    
    // Calculate normalized mouse positions (-0.5 to 0.5)
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    
    setCoords({ x, y });
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setCoords({ x: 0, y: 0 });
  };

  const rotateX = coords.y * -30; // Max 15 degree tilt
  const rotateY = coords.x * 30;

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      style={{
        perspective: '1000px',
      }}
      className="h-full cursor-pointer"
    >
      <div
        style={{
          transform: isHovered
            ? `rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale3d(1.02, 1.02, 1.02)`
            : 'rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)',
          transition: isHovered ? 'none' : 'all 0.5s cubic-bezier(0.16, 1, 0.3, 1)',
        }}
        className="h-full glass-caffino rounded-[2rem] p-8 flex flex-col justify-between hover:border-accent/30 transition-luxury relative overflow-hidden group shadow-xl"
      >
        {/* Steam overlay effect on card hover */}
        {isHovered && (
          <div className="absolute inset-0 pointer-events-none overflow-hidden z-0">
            {/* Steam lines */}
            <div className="absolute bottom-32 left-1/2 -translate-x-1/2 flex gap-4 opacity-15">
              <div className="w-1.5 h-16 bg-white/80 rounded-full blur-xs animate-steam" style={{ animationDelay: '0s' }} />
              <div className="w-2 h-20 bg-white/70 rounded-full blur-xs animate-steam" style={{ animationDelay: '1.2s' }} />
              <div className="w-1 h-12 bg-white/90 rounded-full blur-xs animate-steam" style={{ animationDelay: '0.6s' }} />
            </div>
          </div>
        )}

        {/* Card Header */}
        <div className="relative z-10 flex justify-between items-start">
          <span className="px-3 py-1 rounded-full bg-accent-light border border-accent/15 text-accent text-[9px] font-accent-style font-extrabold uppercase tracking-widest">
            {drink.tag}
          </span>
          <div className="flex items-center gap-1 text-accent text-xs font-accent-style font-black">
            <Star className="w-3.5 h-3.5 fill-accent text-accent" />
            <span>{drink.rating.toFixed(1)}</span>
          </div>
        </div>

        {/* Large Visual Cup/Drink Center representation */}
        <div className="my-8 relative z-10 flex justify-center items-center">
          <div className="w-40 h-40 rounded-full bg-gradient-to-tr from-accent/10 to-transparent flex items-center justify-center border border-accent/5 relative group-hover:scale-105 transition-luxury">
            <span className="text-7xl drop-shadow-[0_15px_35px_rgba(207,168,123,0.25)] select-none">
              {drink.image}
            </span>
            {/* Glowing gold ring behind */}
            <div className="absolute inset-0 rounded-full border border-accent/10 scale-90 opacity-0 group-hover:scale-100 group-hover:opacity-100 transition-luxury duration-700 animate-spin-slow" />
          </div>
        </div>

        {/* Content Details */}
        <div className="relative z-10 space-y-4">
          <div>
            <h3 className="text-2xl font-bold font-heading text-foreground group-hover:text-accent transition-luxury">
              {drink.name}
            </h3>
            <p className="text-xs text-muted leading-relaxed mt-2">
              {drink.description}
            </p>
          </div>

          {/* Highlights */}
          <div className="flex flex-wrap gap-2">
            {drink.notes.map((n, i) => (
              <span key={i} className="text-[8px] font-accent-style font-semibold uppercase tracking-wider text-muted-foreground/80 px-2 py-0.5 rounded-md bg-white/2 border border-white/5">
                {n}
              </span>
            ))}
          </div>

          {/* Action Row */}
          <div className="border-t border-accent/10 pt-4 flex items-center justify-between">
            <div>
              <span className="text-[9px] text-muted uppercase tracking-widest block font-accent-style">
                PRICING
              </span>
              <span className="font-accent-style text-xl font-black text-foreground">
                ₹{drink.price}
              </span>
            </div>

            <button
              onClick={(e) => {
                e.stopPropagation();
                onAddToCart({
                  id: drink.id,
                  name: drink.name,
                  price: drink.price,
                  description: drink.tag,
                  image: drink.image,
                });
              }}
              className="p-3.5 rounded-full bg-accent text-background hover:bg-accent-hover transition-luxury flex items-center justify-center shadow-lg shadow-accent/10 cursor-pointer"
            >
              <ShoppingBag className="w-4.5 h-4.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
