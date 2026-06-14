'use client';

import React from 'react';
import Image from 'next/image';
import { Camera, ZoomIn } from 'lucide-react';

interface GalleryItem {
  id: number;
  title: string;
  tag: string;
  image: string;
  spanClass: string;
}

export const GallerySection: React.FC = () => {
  const galleryItems: GalleryItem[] = [
    {
      id: 1,
      title: "Pour Over Ritual",
      tag: "Drip Brewing",
      image: "/assets/images/gallery_1.jpg",
      spanClass: "masonry-item-tall"
    },
    {
      id: 2,
      title: "Espresso Extraction",
      tag: "9-Bar Extraction",
      image: "/assets/images/gallery_2.jpg",
      spanClass: ""
    },
    {
      id: 3,
      title: "Roasting Room",
      tag: "Artisan Profile",
      image: "/assets/images/gallery_3.jpg",
      spanClass: "masonry-item-wide"
    },
    {
      id: 4,
      title: "Latte Art Perfection",
      tag: "Microfoam Art",
      image: "/assets/images/gallery_4.jpg",
      spanClass: "masonry-item-tall"
    },
    {
      id: 5,
      title: "Fresh Harvest Beans",
      tag: "Green Sourcing",
      image: "/assets/images/gallery_5.jpg",
      spanClass: ""
    },
    {
      id: 6,
      title: "Signature Cold Drip",
      tag: "Slow Steeped",
      image: "/assets/images/gallery_6.jpg",
      spanClass: ""
    }
  ];

  return (
    <section id="gallery" className="py-24 bg-background border-t border-accent/10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="font-accent-style text-xs font-bold text-accent uppercase tracking-[0.25em] block">
            VISUAL PORTFOLIO
          </span>
          <h2 className="text-4xl md:text-5xl text-gradient-gold leading-tight">
            CAFFINO in Frames
          </h2>
          <p className="text-muted text-xs md:text-sm max-w-xl mx-auto leading-relaxed">
            A glimpse into our daily passion. Capturing the textures, steam, and precise motions that define our signature coffee craft.
          </p>
        </div>

        {/* Masonry Grid */}
        <div className="masonry-grid">
          {galleryItems.map((item) => (
            <div
              key={item.id}
              className={`relative rounded-3xl overflow-hidden glass-caffino border border-accent/10 aspect-video group shadow-xl transition-luxury ${item.spanClass}`}
              style={{
                minHeight: item.spanClass.includes('tall') ? '420px' : '200px',
              }}
            >
              {/* Image Container */}
              <div className="absolute inset-0 bg-secondary z-0">
                <Image
                  src={item.image}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className="object-cover group-hover:scale-105 transition-luxury duration-[1500ms] brightness-90 group-hover:brightness-100"
                />
              </div>

              {/* Shadow Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10 opacity-70 group-hover:opacity-80 transition-luxury" />

              {/* Content Overlay */}
              <div className="absolute inset-0 p-6 z-20 flex flex-col justify-end space-y-1 transform translate-y-3 group-hover:translate-y-0 transition-luxury">
                <span className="font-accent-style text-[8px] font-black text-accent uppercase tracking-widest block">
                  {item.tag}
                </span>
                <div className="flex justify-between items-center">
                  <h3 className="font-heading text-lg font-bold text-foreground">
                    {item.title}
                  </h3>
                  <div className="w-8 h-8 rounded-full bg-accent text-background flex items-center justify-center opacity-0 group-hover:opacity-100 transition-luxury scale-90 group-hover:scale-100">
                    <ZoomIn className="w-4 h-4" />
                  </div>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
