'use client';

import React, { useState, useEffect, useRef } from 'react';
import { Users, CupSoda, MapPin, Star } from 'lucide-react';

interface StatItem {
  id: number;
  label: string;
  targetValue: number;
  suffix: string;
  prefix?: string;
  decimals: number;
  icon: React.ReactNode;
}

export const StatsSection: React.FC = () => {
  const stats: StatItem[] = [
    {
      id: 1,
      label: "Customers Served",
      targetValue: 250000,
      suffix: "+",
      decimals: 0,
      icon: <Users className="w-6 h-6 text-accent" />
    },
    {
      id: 2,
      label: "Coffee Cups Sold",
      targetValue: 1.2,
      suffix: " Million+",
      decimals: 1,
      icon: <CupSoda className="w-6 h-6 text-accent" />
    },
    {
      id: 3,
      label: "Stores Worldwide",
      targetValue: 120,
      suffix: "+",
      decimals: 0,
      icon: <MapPin className="w-6 h-6 text-accent" />
    },
    {
      id: 4,
      label: "Customer Rating",
      targetValue: 4.9,
      suffix: " / 5",
      decimals: 1,
      icon: <Star className="w-6 h-6 text-accent fill-accent" />
    }
  ];

  return (
    <section className="py-20 bg-secondary/10 border-y border-accent/10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {stats.map((stat) => (
            <StatCard key={stat.id} stat={stat} />
          ))}
        </div>
      </div>
    </section>
  );
};

const StatCard: React.FC<{ stat: StatItem }> = ({ stat }) => {
  const [value, setValue] = useState(0);
  const cardRef = useRef<HTMLDivElement>(null);
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          
          let start = 0;
          const duration = 2000; // 2 seconds animation
          const frameRate = 1000 / 60; // 60 fps
          const totalFrames = duration / frameRate;
          const increment = stat.targetValue / totalFrames;

          let frame = 0;
          const timer = setInterval(() => {
            frame++;
            start += increment;
            if (frame >= totalFrames) {
              setValue(stat.targetValue);
              clearInterval(timer);
            } else {
              setValue(start);
            }
          }, frameRate);

          return () => clearInterval(timer);
        }
      },
      { threshold: 0.1 }
    );

    if (cardRef.current) {
      observer.observe(cardRef.current);
    }

    return () => {
      if (cardRef.current) {
        observer.unobserve(cardRef.current);
      }
    };
  }, [hasAnimated, stat.targetValue]);

  const formatNumber = (num: number, decimals: number) => {
    if (decimals > 0) {
      return num.toFixed(decimals);
    }
    return Math.floor(num).toLocaleString('en-IN');
  };

  return (
    <div
      ref={cardRef}
      className="p-6 rounded-2xl glass-caffino border border-accent/10 flex flex-col items-center text-center space-y-4 hover:border-accent/25 hover:scale-[1.02] transition-luxury"
    >
      {/* Icon frame */}
      <div className="w-12 h-12 rounded-xl bg-accent-light border border-accent/10 flex items-center justify-center">
        {stat.icon}
      </div>

      {/* Numerical value */}
      <div className="space-y-1">
        <span className="font-accent-style text-2xl md:text-3xl lg:text-4xl font-extrabold text-foreground tracking-tight">
          {stat.prefix}
          {formatNumber(value, stat.decimals)}
          {stat.suffix}
        </span>
        <p className="text-[10px] md:text-xs font-accent-style uppercase font-bold tracking-widest text-muted block pt-1">
          {stat.label}
        </p>
      </div>
    </div>
  );
};
