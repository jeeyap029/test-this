'use client';

import React, { useState } from 'react';
import { Mail, Sparkles, CheckCircle } from 'lucide-react';
import confetti from 'canvas-confetti';

export const Newsletter: React.FC = () => {
  const [email, setEmail] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;

    // Trigger visual confetti
    confetti({
      particleCount: 80,
      spread: 60,
      origin: { y: 0.7 },
      colors: ['#cfa87b', '#f5e6c4', '#ffffff']
    });

    setIsSubmitted(true);
    setEmail('');
  };

  return (
    <section className="py-24 bg-gradient-to-b from-secondary/30 to-background relative overflow-hidden border-t border-accent/10">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[300px] bg-accent/3 rounded-full blur-[150px] pointer-events-none animate-pulse-glow" />

      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <div className="glass-caffino rounded-[2.5rem] p-8 md:p-14 border border-accent/15 shadow-2xl text-center space-y-8 relative overflow-hidden">
          
          {/* Decorative small gold stars */}
          <div className="absolute top-8 left-10 text-accent/15 animate-float-slow">
            <Sparkles className="w-8 h-8" />
          </div>

          <div className="space-y-4 max-w-xl mx-auto">
            <span className="font-accent-style text-xs font-bold text-accent uppercase tracking-[0.25em] block">
              VIP MEMBERSHIP
            </span>
            <h2 className="text-3xl md:text-4xl lg:text-5xl text-gradient-gold leading-tight">
              Join the CAFFINO Coffee Club
            </h2>
            <p className="text-muted text-xs md:text-sm leading-relaxed">
              Subscribe to unlock early access to our limited micro-batch releases, exclusive brewing masterclasses, and 15% off your first coffee bag order.
            </p>
          </div>

          {!isSubmitted ? (
            <form onSubmit={handleSubmit} className="max-w-md mx-auto flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-muted-foreground/60" />
                <input
                  type="email"
                  required
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-11 pr-4 py-3.5 rounded-full bg-black/40 border border-accent/15 text-xs text-foreground placeholder-muted-foreground/60 focus:outline-none focus:border-accent transition-luxury font-sans"
                />
              </div>
              <button
                type="submit"
                className="px-8 py-3.5 rounded-full bg-gradient-to-r from-accent to-accent-hover text-background font-accent-style font-black text-xs uppercase tracking-widest hover:scale-[1.02] transition-luxury shadow-lg shadow-accent/10 cursor-pointer"
              >
                Subscribe
              </button>
            </form>
          ) : (
            <div className="max-w-md mx-auto p-4 py-6 rounded-2xl bg-accent-light border border-accent/20 flex flex-col items-center space-y-3 animate-fade-in-up">
              <CheckCircle className="w-8 h-8 text-accent animate-bounce" />
              <div>
                <h4 className="font-heading text-sm font-bold text-foreground">Welcome to the Club!</h4>
                <p className="text-[10px] text-muted mt-1">
                  We've sent a welcome discount code to your inbox. Stay tuned for premium brews!
                </p>
              </div>
            </div>
          )}

        </div>
      </div>
    </section>
  );
};
