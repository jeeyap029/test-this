'use client';

import React, { useState, useEffect } from 'react';
import { useHealth } from '@/context/HealthContext';
import { 
  Droplet, 
  Flame, 
  Sparkles, 
  Plus, 
  X, 
  ChevronUp, 
  Info,
  CalendarDays
} from 'lucide-react';

const MOTIVATIONAL_QUOTES = [
  "Your body can stand almost anything. It's your mind that you have to convince.",
  "Consistency beats intensity every single time. Small daily habits create massive outcomes.",
  "Hydrate your cells, energize your body, conquer your daily walk.",
  "Every drop of water logged and every step walked brings you closer to your goal weight.",
  "Believe in the compounding effect of your choices. Focus on today's target calories."
];

export const AndroidAssistant = () => {
  const { waterLogged, calculations, streak, logWater } = useHealth();
  const [isOpen, setIsOpen] = useState(false);
  const [quote, setQuote] = useState(MOTIVATIONAL_QUOTES[0]);

  // Rotate quotes when opening the sheet
  useEffect(() => {
    if (isOpen) {
      const randomIdx = Math.floor(Math.random() * MOTIVATIONAL_QUOTES.length);
      setQuote(MOTIVATIONAL_QUOTES[randomIdx]);
    }
  }, [isOpen]);

  const targetMl = Math.round(calculations.recommendedWater * 1000);
  const waterPercent = Math.min(100, Math.round((waterLogged / targetMl) * 100));

  return (
    <div className="fixed bottom-6 right-6 z-50">
      
      {/* Floating Action Button (FAB) */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="flex h-14 w-14 items-center justify-center rounded-full bg-accent text-white shadow-lg shadow-accent/25 hover:bg-accent-hover hover:scale-105 transition-all cursor-pointer border border-white/10"
          aria-label="Open assistant"
          title="Open Water & Streak Assistant"
        >
          <div className="relative">
            <Droplet className="h-6 w-6 fill-white animate-pulse" />
            {streak > 0 && (
              <span className="absolute -top-2.5 -right-2.5 flex h-5 w-5 items-center justify-center rounded-full bg-orange-500 border border-white text-[9px] font-black text-white">
                {streak}d
              </span>
            )}
          </div>
        </button>
      )}

      {/* Slide Up Assistant Drawer */}
      {isOpen && (
        <div className="w-[320px] rounded-2xl border border-card-border bg-card p-5 shadow-2xl animate-slide-up relative overflow-hidden">
          
          {/* Header */}
          <div className="flex items-center justify-between border-b border-card-border pb-3 mb-4">
            <div className="flex items-center gap-1.5">
              <Sparkles className="h-4.5 w-4.5 text-accent" />
              <span className="font-heading text-xs font-bold text-foreground">HOME FIT Assistant</span>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="flex h-7 w-7 items-center justify-center rounded-lg border border-card-border bg-card text-muted hover:text-foreground transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="space-y-4">
            
            {/* 1. Hydration Tracker */}
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-foreground flex items-center gap-1">
                  <Droplet className="h-4 w-4 text-blue-500 fill-blue-500" /> Daily Hydration
                </span>
                <span className="text-muted font-medium">{waterLogged} / {targetMl} ml ({waterPercent}%)</span>
              </div>

              {/* Progress bar */}
              <div className="h-2 w-full rounded-full bg-background border border-card-border overflow-hidden">
                <div 
                  className="h-full bg-blue-500 rounded-full transition-all duration-300"
                  style={{ width: `${waterPercent}%` }}
                />
              </div>

              {/* Quick Log Buttons */}
              <div className="grid grid-cols-2 gap-2 pt-1">
                <button
                  onClick={() => logWater(250)}
                  className="flex h-8 items-center justify-center gap-1 rounded-lg border border-card-border bg-background text-[10px] font-bold text-foreground hover:bg-accent/5 hover:border-accent/40 cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" /> 250ml <span className="text-[8px] text-muted">(Cup)</span>
                </button>
                <button
                  onClick={() => logWater(500)}
                  className="flex h-8 items-center justify-center gap-1 rounded-lg border border-card-border bg-background text-[10px] font-bold text-foreground hover:bg-accent/5 hover:border-accent/40 cursor-pointer"
                >
                  <Plus className="h-3.5 w-3.5" /> 500ml <span className="text-[8px] text-muted">(Bottle)</span>
                </button>
              </div>
            </div>

            {/* 2. Fitness Streak */}
            <div className="flex items-center justify-between rounded-xl bg-orange-500/10 border border-orange-500/20 p-3 text-orange-500">
              <div className="flex items-center gap-2">
                <Flame className="h-5 w-5 fill-orange-500" />
                <div>
                  <span className="text-[10px] text-orange-500/80 block uppercase font-bold tracking-wider leading-none">Streak</span>
                  <strong className="font-heading text-xs font-black">{streak} Days Active</strong>
                </div>
              </div>
              <span className="text-[9px] font-bold uppercase bg-orange-500 text-white rounded px-1.5 py-0.5 border border-orange-500/25">
                On Track
              </span>
            </div>

            {/* 3. Motivational Quotes */}
            <div className="rounded-xl border border-card-border bg-background/50 p-3 space-y-1 relative">
              <span className="text-[9px] font-bold text-muted uppercase tracking-wider block">Daily Quote focus</span>
              <p className="text-[10px] text-muted italic leading-relaxed">
                "{quote}"
              </p>
            </div>

          </div>

          <div className="text-[9px] text-muted text-center mt-4 border-t border-card-border pt-2 flex items-center justify-center gap-1">
            <Info className="h-3.5 w-3.5 text-accent shrink-0" />
            <span>Assistant logs metrics to local storage.</span>
          </div>

        </div>
      )}

    </div>
  );
};
