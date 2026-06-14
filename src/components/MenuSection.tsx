'use client';

import React, { useState } from 'react';
import { ShoppingBag, Heart, Star, Check } from 'lucide-react';

interface MenuItem {
  id: number;
  name: string;
  price: number;
  rating: number;
  reviews: number;
  category: 'hot' | 'cold' | 'special';
  image: string; // Emoji representing the drink
  description: string;
}

interface MenuSectionProps {
  onAddToCart: (item: any) => void;
  onToggleWishlist: (item: any) => void;
  wishlistIds: number[];
}

export const MenuSection: React.FC<MenuSectionProps> = ({
  onAddToCart,
  onToggleWishlist,
  wishlistIds,
}) => {
  const [activeCategory, setActiveCategory] = useState<'all' | 'hot' | 'cold' | 'special'>('all');
  const [addedItemIds, setAddedItemIds] = useState<number[]>([]);

  const menuItems: MenuItem[] = [
    {
      id: 1,
      name: "Espresso",
      price: 149,
      rating: 4.8,
      reviews: 142,
      category: "hot",
      image: "☕",
      description: "Rich and concentrated coffee with intense flavor extraction.",
    },
    {
      id: 2,
      name: "Cappuccino",
      price: 199,
      rating: 4.9,
      reviews: 320,
      category: "hot",
      image: "☕",
      description: "Espresso blended with steamed milk and creamy aerated foam.",
    },
    {
      id: 3,
      name: "Latte",
      price: 229,
      rating: 4.7,
      reviews: 285,
      category: "hot",
      image: "🥛",
      description: "Smooth espresso mixed with silky steamed milk and light foam.",
    },
    {
      id: 4,
      name: "Mocha",
      price: 249,
      rating: 4.9,
      reviews: 198,
      category: "special",
      image: "🍫",
      description: "Chocolate infused espresso topped with fresh whipped cream.",
    },
    {
      id: 5,
      name: "Americano",
      price: 179,
      rating: 4.6,
      reviews: 110,
      category: "hot",
      image: "☕",
      description: "Rich espresso diluted with hot water for a smooth, bold taste.",
    },
    {
      id: 6,
      name: "Macchiato",
      price: 239,
      rating: 4.7,
      reviews: 88,
      category: "hot",
      image: "🥛",
      description: "Strong espresso marked with a small dollop of velvety milk foam.",
    },
    {
      id: 7,
      name: "Flat White",
      price: 259,
      rating: 4.8,
      reviews: 154,
      category: "hot",
      image: "☕",
      description: "Velvety microfoam blended seamlessly with premium espresso shots.",
    },
    {
      id: 8,
      name: "Cold Brew",
      price: 279,
      rating: 4.9,
      reviews: 215,
      category: "cold",
      image: "🧊",
      description: "Slow-steeped coffee served chilled for a smooth, low-acid taste.",
    },
    {
      id: 9,
      name: "Irish Coffee",
      price: 349,
      rating: 4.8,
      reviews: 95,
      category: "special",
      image: "🥃",
      description: "Classic robust coffee blend topped with thick cream float.",
    },
    {
      id: 10,
      name: "Caramel Frappé",
      price: 299,
      rating: 4.9,
      reviews: 340,
      category: "cold",
      image: "🍦",
      description: "Iced coffee blended with organic caramel syrup and whipped cream.",
    }
  ];

  const filteredItems = activeCategory === 'all' 
    ? menuItems 
    : menuItems.filter(item => item.category === activeCategory);

  const handleAddClick = (item: MenuItem) => {
    onAddToCart({
      id: item.id,
      name: item.name,
      price: item.price,
      description: item.description,
      image: item.image,
    });

    setAddedItemIds(prev => [...prev, item.id]);
    setTimeout(() => {
      setAddedItemIds(prev => prev.filter(id => id !== item.id));
    }, 1500);
  };

  const categories = [
    { label: "All Drinks", id: "all" },
    { label: "Hot Classics", id: "hot" },
    { label: "Chilled Brews", id: "cold" },
    { label: "Special Blends", id: "special" }
  ];

  return (
    <section id="menu" className="py-24 bg-background relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div className="space-y-4 max-w-xl">
            <span className="font-accent-style text-xs font-bold text-accent uppercase tracking-[0.25em] block">
              CURATED MENU
            </span>
            <h2 className="text-4xl md:text-5xl text-gradient-gold leading-tight">
              Explore Our Collection
            </h2>
            <p className="text-muted text-xs md:text-sm leading-relaxed">
              Choose from our selection of premium hand-dripped classics, cold extracts, and signature specialty drinks crafted to perfection.
            </p>
          </div>

          {/* Filter Navigation Bar */}
          <div className="flex flex-wrap gap-2.5 bg-secondary/20 p-1.5 rounded-full border border-accent/10 glass-caffino self-start md:self-auto">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id as any)}
                className={`px-5 py-2.5 rounded-full text-xs font-accent-style font-semibold tracking-wider transition-luxury cursor-pointer ${
                  activeCategory === cat.id
                    ? 'bg-accent text-background shadow-md shadow-accent/10'
                    : 'text-muted-foreground/80 hover:text-foreground'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>

        {/* Menu Items Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredItems.map((item) => {
            const isWishlisted = wishlistIds.includes(item.id);
            const isAdded = addedItemIds.includes(item.id);

            return (
              <div
                key={item.id}
                className="group rounded-[1.75rem] glass-caffino p-6 border border-accent/10 flex flex-col justify-between hover:border-accent/25 hover:scale-[1.01] hover:shadow-xl hover:shadow-black/20 transition-luxury relative"
              >
                
                {/* Card Top Icon bar */}
                <div className="flex justify-between items-center z-10">
                  <div className="flex items-center gap-1 text-[10px] text-accent font-accent-style font-bold">
                    <Star className="w-3.5 h-3.5 fill-accent text-accent" />
                    <span>{item.rating.toFixed(1)}</span>
                    <span className="text-muted-foreground/60 text-[9px]">({item.reviews})</span>
                  </div>

                  <button
                    onClick={() => onToggleWishlist(item)}
                    className="p-2 rounded-full bg-white/2 hover:bg-accent-light text-muted hover:text-accent border border-white/5 cursor-pointer transition-luxury hover:scale-105"
                  >
                    <Heart 
                      className={`w-3.5 h-3.5 ${
                        isWishlisted ? 'fill-accent text-accent' : ''
                      }`} 
                    />
                  </button>
                </div>

                {/* Card Graphic/Emoji container */}
                <div className="my-6 flex justify-center items-center relative z-10">
                  <div className="w-28 h-28 rounded-full bg-secondary/40 flex items-center justify-center border border-accent/5 group-hover:scale-105 transition-luxury relative overflow-hidden shadow-inner">
                    <span className="text-5xl select-none drop-shadow-[0_8px_16px_rgba(207,168,123,0.15)]">
                      {item.image}
                    </span>
                    <div className="absolute inset-0 bg-gradient-to-tr from-accent/5 to-transparent" />
                  </div>
                </div>

                {/* Card Description info */}
                <div className="relative z-10 space-y-3">
                  <div>
                    <h3 className="font-heading text-lg font-bold text-foreground truncate group-hover:text-accent transition-luxury">
                      {item.name}
                    </h3>
                    <p className="text-[11px] text-muted leading-relaxed line-clamp-2 mt-1 min-h-[32px]">
                      {item.description}
                    </p>
                  </div>

                  {/* Pricing and Action row */}
                  <div className="border-t border-accent/10 pt-4 flex items-center justify-between">
                    <div>
                      <span className="text-[8px] font-accent-style font-bold text-muted uppercase tracking-wider block">PRICE</span>
                      <span className="font-accent-style text-base font-black text-foreground">₹{item.price}</span>
                    </div>

                    <button
                      onClick={() => handleAddClick(item)}
                      className={`p-2 px-4 rounded-full font-accent-style font-bold text-[10px] uppercase tracking-wider transition-luxury flex items-center gap-1.5 cursor-pointer shadow-md ${
                        isAdded
                          ? 'bg-emerald-600 text-white shadow-emerald-950/20'
                          : 'bg-accent text-background hover:bg-accent-hover shadow-accent/15'
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                          Added
                        </>
                      ) : (
                        <>
                          <ShoppingBag className="w-3.5 h-3.5" />
                          Add
                        </>
                      )}
                    </button>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
