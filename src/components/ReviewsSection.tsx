'use client';

import React, { useState, useEffect } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote, MessageSquare } from 'lucide-react';

interface Review {
  id: number;
  name: string;
  role: string;
  rating: number;
  content: string;
  date: string;
  avatar: string; // Initials or short name
}

export const ReviewsSection: React.FC = () => {
  const reviews: Review[] = [
    {
      id: 1,
      name: "Sophia Johnson",
      role: "Coffee Connoisseur",
      rating: 5,
      content: "The best coffee experience I've ever had. From the first sip of the Signature Espresso, I could taste the exquisite complexity of the Geisha beans. The balance of floral acidity and honey sweetness is pure perfection.",
      date: "2 days ago",
      avatar: "SJ"
    },
    {
      id: 2,
      name: "David Miller",
      role: "Gastronomy Writer",
      rating: 5,
      content: "Premium quality and incredible taste. CAFFINO has set a new standard for specialty coffee. The attention to detail in their roasting process is evident in every single blend. Absolutely stunning.",
      date: "1 week ago",
      avatar: "DM"
    },
    {
      id: 3,
      name: "Emma Wilson",
      role: "Lifestyle Blogger",
      rating: 5,
      content: "Beautiful atmosphere and exceptional coffee. Their Caramel Latte is a work of art—literally! The 24K gold flakes and perfectly textured microfoam makes it almost too pretty to drink. Highly recommended!",
      date: "2 weeks ago",
      avatar: "EW"
    },
    {
      id: 4,
      name: "Michael Brown",
      role: "Daily Enthusiast",
      rating: 5,
      content: "My favorite coffee brand. I order their Cold Brew beans weekly, and they never fail to deliver a velvety smooth extraction. Their customer experience is just as premium as their coffee.",
      date: "1 month ago",
      avatar: "MB"
    }
  ];

  const [activeIndex, setActiveIndex] = useState(0);

  // Auto cycle reviews
  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % reviews.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [reviews.length]);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + reviews.length) % reviews.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % reviews.length);
  };

  return (
    <section id="reviews" className="py-24 bg-gradient-to-b from-secondary/30 to-background relative overflow-hidden border-t border-accent/10">
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[500px] h-[500px] bg-accent/2 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-4">
          <span className="font-accent-style text-xs font-bold text-accent uppercase tracking-[0.25em] block">
            CONNOISSEUR FEEDBACK
          </span>
          <h2 className="text-4xl md:text-5xl text-gradient-gold leading-tight">
            Loved by Coffee Lovers
          </h2>
        </div>

        {/* Carousel Container */}
        <div className="relative glass-caffino rounded-[2.5rem] p-8 md:p-12 border border-accent/15 shadow-2xl overflow-hidden max-w-4xl mx-auto min-h-[350px] flex flex-col justify-between">
          
          {/* Quote Graphic Mark */}
          <div className="absolute top-8 right-12 text-accent/5 pointer-events-none">
            <Quote className="w-24 h-24 stroke-[3]" />
          </div>

          {/* Testimonial Active Slide */}
          <div className="relative z-10 flex-1 flex flex-col justify-center space-y-6">
            
            {/* Stars */}
            <div className="flex gap-1 text-accent">
              {Array.from({ length: reviews[activeIndex].rating }).map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-accent text-accent" />
              ))}
            </div>

            {/* Content Text */}
            <p className="text-sm md:text-base lg:text-lg text-foreground/90 font-heading italic leading-relaxed md:leading-loose">
              "{reviews[activeIndex].content}"
            </p>

            {/* Reviewer Details */}
            <div className="flex items-center gap-4 pt-4">
              <div className="w-12 h-12 rounded-full bg-accent text-background font-accent-style font-black text-xs uppercase flex items-center justify-center border border-accent/20">
                {reviews[activeIndex].avatar}
              </div>
              <div className="text-left">
                <h4 className="font-heading text-sm font-bold text-foreground">
                  {reviews[activeIndex].name}
                </h4>
                <p className="text-[10px] text-muted font-accent-style uppercase font-semibold tracking-wider">
                  {reviews[activeIndex].role} &bull; {reviews[activeIndex].date}
                </p>
              </div>
            </div>

          </div>

          {/* Slider Controls Row */}
          <div className="relative z-10 flex items-center justify-between border-t border-accent/10 pt-6 mt-8">
            {/* Indicators */}
            <div className="flex gap-2">
              {reviews.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveIndex(idx)}
                  className={`h-1.5 transition-all duration-300 rounded-full cursor-pointer ${
                    activeIndex === idx ? 'w-6 bg-accent' : 'w-2 bg-accent/25 hover:bg-accent/40'
                  }`}
                />
              ))}
            </div>

            {/* Navigation buttons */}
            <div className="flex gap-3">
              <button
                onClick={handlePrev}
                className="w-10 h-10 rounded-full bg-white/2 hover:bg-accent-light text-muted hover:text-accent border border-white/5 flex items-center justify-center cursor-pointer transition-luxury hover:scale-105"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={handleNext}
                className="w-10 h-10 rounded-full bg-white/2 hover:bg-accent-light text-muted hover:text-accent border border-white/5 flex items-center justify-center cursor-pointer transition-luxury hover:scale-105"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
