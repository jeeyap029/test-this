'use client';

import React from 'react';
import { Award, Compass, ShieldCheck, Heart } from 'lucide-react';
import Image from 'next/image';

export const AboutSection: React.FC = () => {
  const brandPillars = [
    {
      icon: <Compass className="w-5 h-5 text-accent" />,
      title: "Ethically Sourced",
      description: "We negotiate directly with small-holder coffee farms in Colombia, Ethiopia, and Sumatra, paying 35% above fair-trade prices."
    },
    {
      icon: <Award className="w-5 h-5 text-accent" />,
      title: "Masterful Roasting",
      description: "Our micro-batches are roasted using state-of-the-art Loring smart roasters, fine-tuning temperature curves to unlock maximum flavor notes."
    },
    {
      icon: <ShieldCheck className="w-5 h-5 text-accent" />,
      title: "100% Organic Specialty",
      description: "Every single bean in our collection holds a Q-grader rating of 85+ and is certified 100% pesticide-free organic."
    }
  ];

  return (
    <section id="about" className="py-24 bg-gradient-to-b from-secondary/30 to-background relative overflow-hidden">
      <div className="absolute top-10 right-10 w-80 h-80 bg-accent/2 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Side: Visual Representation / Images */}
          <div className="lg:col-span-6 order-2 lg:order-1 relative">
            <div className="relative w-full aspect-[4/3] rounded-[2.5rem] overflow-hidden glass-caffino border border-accent/15 group shadow-2xl">
              {/* Coffee Farm Background Image (Optimized lazy loading Next.js Image with styled fallback) */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#140b08] to-transparent z-10 opacity-70" />
              <Image 
                src="/assets/images/coffee_farm.jpg" 
                alt="CAFFINO Organic Coffee Farm"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover group-hover:scale-105 transition-luxury duration-[2000ms] pointer-events-none"
                priority={false}
              />
              
              {/* Overlay card */}
              <div className="absolute bottom-8 left-8 right-8 z-20 glass-caffino rounded-2xl p-6 border border-accent/20">
                <span className="font-accent-style text-[9px] font-bold text-accent uppercase tracking-widest block">
                  ORIGIN HARVEST
                </span>
                <h4 className="font-heading text-lg font-bold text-foreground mt-1">
                  Valle del Cauca, Colombia
                </h4>
                <p className="text-[10px] text-muted leading-relaxed mt-1.5">
                  High-altitude volcanic soils situated at 1,850 meters above sea level produce beans with rich, complex citrus acidity and chocolate finishes.
                </p>
              </div>
            </div>

            {/* Overlapping small decorative detail badge card */}
            <div className="absolute -top-6 -right-6 hidden sm:flex glass-caffino rounded-[1.5rem] p-5 border border-accent/20 z-30 max-w-[200px] shadow-xl hover:scale-105 transition-luxury flex-col items-center text-center space-y-2.5">
              <div className="w-10 h-10 rounded-full bg-accent-light flex items-center justify-center">
                <Heart className="w-5 h-5 text-accent fill-accent/10" />
              </div>
              <div className="space-y-0.5">
                <strong className="font-accent-style text-xs font-black text-foreground">Direct Trade</strong>
                <p className="text-[8px] text-muted leading-normal">Farms receive 100% of profit directly.</p>
              </div>
            </div>
          </div>

          {/* Right Side: Text & Pillar details */}
          <div className="lg:col-span-6 order-1 lg:order-2 space-y-8">
            <div className="space-y-4">
              <span className="font-accent-style text-xs font-bold text-accent uppercase tracking-[0.25em] block">
                OUR HERITAGE
              </span>
              <h2 className="text-4xl md:text-5xl text-gradient-gold leading-tight">
                Our Passion for Perfect Coffee
              </h2>
              <p className="text-muted text-xs md:text-sm leading-relaxed">
                CAFFINO was founded with a vision to bring exceptional coffee experiences to coffee lovers around the world. Every bean is ethically sourced and expertly roasted to create unforgettable flavors.
              </p>
            </div>

            {/* Pillar Cards Stack */}
            <div className="space-y-4 pt-4">
              {brandPillars.map((pillar, index) => (
                <div 
                  key={index}
                  className="flex gap-4 p-5 rounded-2xl glass-caffino border border-accent/5 hover:border-accent/15 transition-luxury hover:scale-[1.01]"
                >
                  <div className="w-10 h-10 rounded-xl bg-white/2 border border-white/5 flex items-center justify-center shrink-0">
                    {pillar.icon}
                  </div>
                  <div className="space-y-1">
                    <h3 className="font-heading text-sm font-bold text-foreground">
                      {pillar.title}
                    </h3>
                    <p className="text-[11px] text-muted leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
