'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { 
  Sparkles, 
  ChevronRight, 
  Activity, 
  Dumbbell, 
  Apple, 
  Footprints,
  Star,
  Quote,
  ShieldCheck,
  TrendingDown,
  ChevronDown,
  Timer,
  Heart
} from 'lucide-react';

// Animated Counter component
const AnimatedCounter = ({ value, duration = 1500, decimals = 0, suffix = "" }: { value: number, duration?: number, decimals?: number, suffix?: string }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let startTime: number | null = null;
    let animationFrameId: number;

    const step = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      setCount(progress * value);
      if (progress < 1) {
        animationFrameId = window.requestAnimationFrame(step);
      }
    };
    animationFrameId = window.requestAnimationFrame(step);

    return () => cancelAnimationFrame(animationFrameId);
  }, [value, duration]);

  const formatNumber = (num: number) => {
    if (num >= 1000000) {
      return (num / 1000000).toFixed(decimals) + " Million";
    }
    if (num >= 1000) {
      return Math.round(num).toLocaleString();
    }
    return num.toFixed(decimals);
  };

  return (
    <span>{formatNumber(count)}{suffix}</span>
  );
};

export default function HomePage() {
  const [activeFaq, setActiveFaq] = useState<number | null>(null);

  const stats = [
    { value: 50000, label: "Active Users", suffix: "+" },
    { value: 1500000, label: "Kg Lost", suffix: "+", decimals: 1 },
    { value: 98, label: "Satisfaction Rate", suffix: "%" },
    { value: 4.9, label: "User Rating", suffix: "/5", decimals: 1 }
  ];

  const steps = [
    { step: "Step 1", title: "Enter Your Details", desc: "Share your height, weight, age, gender, and activity levels in our assessment form." },
    { step: "Step 2", title: "Get Personalized Health Insights", desc: "We immediately calculate your BMI, BMR, TDEE, water targets, and protein needs." },
    { step: "Step 3", title: "Follow Diet & Workout Plans", desc: "Follow our home workouts and customized Indian meal plans." },
    { step: "Step 4", title: "Track Your Progress", desc: "Log water and step targets, monitor your weight logs, and unlock fitness streak badges." }
  ];

  const features = [
    { title: "Intelligent Assessment", desc: "Computes BMR, TDEE, Body Fat percentage, and Health Scores using clinic-grade body mass metrics.", icon: <Activity className="h-5.5 w-5.5 text-accent" /> },
    { title: "Indian Custom Diets", desc: "Access Vegetarian, Non-Vegetarian, and High Protein Indian recipes with full calorie and protein charts.", icon: <Apple className="h-5.5 w-5.5 text-sky-400" /> },
    { title: "Home Exercises", desc: "Follow targeted bodyweight workouts designed for Beginner, Intermediate, and Advanced difficulty levels.", icon: <Dumbbell className="h-5.5 w-5.5 text-orange-500" /> },
    { title: "Daily Step Estimator", desc: "Track daily steps and compute active calorie burns alongside estimated monthly fat loss outcome charts.", icon: <Footprints className="h-5.5 w-5.5 text-indigo-500" /> }
  ];

  const testimonials = [
    { name: "Rahul Patel", city: "Ahmedabad", lost: "Lost 12 kg in 4 Months", story: "HOME FIT helped me lose weight without joining a gym.", initials: "RP" },
    { name: "Priya Patel", city: "Mumbai", lost: "Lost 10 kg in 4 Months", story: "The Indian vegetarian diet plans were incredibly easy to follow. Fit my daily home schedule perfectly.", initials: "PP" },
    { name: "Jeeya Patel", city: "Ahmedabad", lost: "Lost 8 kg in 3 Months", story: "The personalized home workout and diet plans were so easy to do from home. I achieved my target weight safely!", initials: "JP" }
  ];

  const faqItems = [
    { q: "Do I need any gym equipment?", a: "No! All programs are bodyweight-only (squats, jumping jacks, planks, pushups) allowing you to burn calories in your living room." },
    { q: "What is the calorie calculation based on?", a: "We integrate the Mifflin-St Jeor equation to establish your Basal Metabolic Rate (BMR) and Total Daily Energy Expenditure (TDEE). We subtract a moderate, safe deficit of 500 kcal to drive fat loss." },
    { q: "Can I choose my diet preferences?", a: "Yes. The diet panel contains switch tabs for Vegetarian, Non-Vegetarian, and High Protein plans built with common Indian recipes." }
  ];

  const toggleFaq = (idx: number) => {
    setActiveFaq(activeFaq === idx ? null : idx);
  };

  return (
    <div className="flex flex-col min-h-screen">
      
      {/* 1. Hero Section with Background Overlay */}
      <section className="relative overflow-hidden pt-24 pb-20 lg:pt-32 lg:pb-28 bg-[url('/images/hero_bg.png')] bg-cover bg-center text-white image-overlay">
        
        {/* Glow effect */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 -z-10 h-96 w-96 rounded-full bg-accent/20 blur-3xl" />

        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 image-overlay-content text-center">
          <div className="space-y-6 max-w-3xl mx-auto py-8">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-accent/20 border border-accent/30 px-3.5 py-1 text-xs font-bold text-accent">
              <Sparkles className="h-3.5 w-3.5 animate-pulse" />
              HOME FIT: Health & Wellness Platform
            </div>
            <h1 className="font-heading text-4xl font-extrabold tracking-tight sm:text-6xl leading-none">
              Get Fit At Home <br />
              <span className="text-accent">With HOME FIT</span>
            </h1>
            <p className="text-sm sm:text-base text-slate-300 max-w-xl mx-auto leading-relaxed">
              Personalized diet plans, home workouts, yoga routines, calorie tracking, and wellness coaching designed to help you achieve your weight loss goals.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
              <Link
                href="/bmi-calculator"
                className="w-full sm:w-auto inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-accent px-8 font-semibold text-white hover:bg-accent-hover transition-colors shadow-lg shadow-accent/20 cursor-pointer"
              >
                Start Assessment
                <ChevronRight className="h-4.5 w-4.5" />
              </Link>
              <Link
                href="/diet-plan"
                className="w-full sm:w-auto inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-slate-500 bg-slate-900/50 backdrop-blur-sm px-8 font-semibold text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                Explore Plans
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Success Statistics Cards */}
      <section className="py-12 bg-card border-y border-card-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
            {stats.map((st, i) => (
              <div key={i} className="rounded-2xl border border-card-border bg-background p-4 shadow-sm hover:scale-105 transition-transform duration-200">
                <div className="font-heading text-3xl font-black text-accent">
                  <AnimatedCounter value={st.value} suffix={st.suffix} decimals={st.decimals} />
                </div>
                <div className="text-[10px] text-muted font-bold uppercase tracking-wider mt-1">{st.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className="py-16 sm:py-20 bg-background border-b border-card-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-2">
            <h2 className="font-heading text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              How It Works
            </h2>
            <p className="text-xs sm:text-sm text-muted">
              Get started with HOME FIT in 4 simple steps and transform your body without any gym memberships.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((st, idx) => (
              <div key={idx} className="material-card p-6 space-y-3 relative hover:scale-[1.01] transition-transform">
                <span className="absolute top-4 right-4 text-xs font-black text-accent/20 uppercase tracking-widest">{st.step}</span>
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10 text-accent font-heading font-black text-sm">
                  {idx + 1}
                </div>
                <h3 className="font-heading text-sm font-bold text-foreground">{st.title}</h3>
                <p className="text-[10px] text-muted leading-relaxed">{st.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Core Features Section */}
      <section className="py-16 sm:py-20 bg-card/10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-12 space-y-2">
            <h2 className="font-heading text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              Intelligent features, premium interface
            </h2>
            <p className="text-xs sm:text-sm text-muted">
              HOME FIT incorporates the tools of high-end mobile apps directly into a responsive web layout.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((fe, i) => (
              <div key={i} className="material-card material-card-hover p-6 space-y-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 border border-accent/20">
                  {fe.icon}
                </div>
                <h3 className="font-heading text-sm font-bold text-foreground">{fe.title}</h3>
                <p className="text-[10px] text-muted leading-relaxed">{fe.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Success Stories (Carousel Testimonials) */}
      <section className="py-16 sm:py-20 bg-card/45 border-y border-card-border">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="font-heading text-3xl font-extrabold tracking-tight text-foreground">
              Success Stories
            </h2>
            <p className="text-xs text-muted mt-1">Real transformations from members who hit their home goals.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((ts, idx) => (
              <div key={idx} className="material-card p-6 flex flex-col justify-between space-y-4 hover:scale-[1.01] transition-transform">
                <div className="space-y-3">
                  <div className="flex gap-1 text-amber-500 text-xs">
                    <Star className="h-4.5 w-4.5 fill-amber-500" />
                    <Star className="h-4.5 w-4.5 fill-amber-500" />
                    <Star className="h-4.5 w-4.5 fill-amber-500" />
                    <Star className="h-4.5 w-4.5 fill-amber-500" />
                    <Star className="h-4.5 w-4.5 fill-amber-500" />
                  </div>
                  
                  <Quote className="h-6 w-6 text-accent/30" />
                  
                  <p className="text-xs text-muted italic leading-relaxed">
                    "{ts.story}"
                  </p>
                </div>

                <div className="border-t border-card-border pt-3 flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-accent/20 text-xs font-black text-accent">
                    {ts.initials}
                  </div>
                  <div>
                    <strong className="text-xs font-bold text-foreground block">{ts.name} <span className="text-muted font-normal">({ts.city})</span></strong>
                    <span className="text-[10px] text-accent block font-semibold">{ts.lost}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Benefits Grid */}
      <section className="py-16 sm:py-20 bg-background">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            
            <div className="space-y-6">
              <h2 className="font-heading text-3xl font-extrabold text-foreground leading-tight">
                Why Weight Loss from Home Works
              </h2>
              <p className="text-xs text-muted leading-relaxed">
                Gym routines require high discipline and travel overhead. By shifting the workouts to your living room and utilizing common Indian kitchen items, your fitness regime becomes a permanent, sustainable lifestyle.
              </p>

              <div className="space-y-4">
                {[
                  { title: "Time Efficient", desc: "No driving to gym facilities. Perform your bodyweight HIIT circuits in under 30 minutes right in your living room." },
                  { title: "No Subscription Fees", desc: "Enjoy premium coaching, custom diet calculations, progress charts, and calculators completely free." },
                  { title: "Flexible Food Ratios", desc: "Indian diet models accommodate family cooking styles so you don't need to cook separate meals." }
                ].map((item, idx) => (
                  <div key={idx} className="flex gap-3">
                    <div className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent/20 text-accent font-black text-[10px]">✓</div>
                    <div>
                      <strong className="text-xs font-bold text-foreground block">{item.title}</strong>
                      <span className="text-[10px] text-muted block mt-0.5">{item.desc}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-[url('/images/workout_detail.png')] bg-cover bg-center rounded-3xl h-64 sm:h-80 relative overflow-hidden image-overlay flex items-end p-6 border border-card-border">
              <div className="image-overlay-content space-y-1">
                <span className="rounded bg-accent px-2 py-0.5 text-[9px] font-bold text-white uppercase">Home Cardio</span>
                <h4 className="font-heading text-lg font-bold text-white">Full Body Conditioning</h4>
                <p className="text-[10px] text-slate-300 leading-relaxed">No expensive weights or dumbbells required.</p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 6. Accordion FAQs */}
      <section className="py-16 sm:py-20 bg-card/25 border-t border-card-border">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="font-heading text-3xl font-extrabold tracking-tight text-foreground">
              Frequently Asked Questions
            </h2>
            <p className="text-xs text-muted mt-1">Find details regarding the HOME FIT calculators.</p>
          </div>

          <div className="space-y-4">
            {faqItems.map((item, idx) => {
              const isOpen = activeFaq === idx;
              return (
                <div 
                  key={idx}
                  className="rounded-2xl border border-card-border bg-card overflow-hidden transition-all duration-300"
                >
                  <button
                    onClick={() => toggleFaq(idx)}
                    className="w-full flex items-center justify-between p-4 text-left font-heading text-xs font-bold text-foreground hover:bg-foreground/5 transition-colors cursor-pointer"
                  >
                    <span>{item.q}</span>
                    <ChevronDown className={`h-4.5 w-4.5 text-muted transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
                  </button>
                  {isOpen && (
                    <div className="p-4 bg-background border-t border-card-border text-xs text-muted leading-relaxed animate-fade-in-up">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

    </div>
  );
}
