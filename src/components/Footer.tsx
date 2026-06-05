'use client';

import React from 'react';
import Link from 'next/link';
import { Activity, Heart } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="w-full border-t border-card-border bg-card transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <div className="flex flex-col gap-3">
            <Link href="/" className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent text-white shadow-md shadow-accent/25">
                <Activity className="h-4.5 w-4.5" />
              </div>
              <span className="font-heading text-lg font-black tracking-tight text-foreground">
                HOME <span className="text-accent">FIT</span>
              </span>
            </Link>
            <p className="text-xs text-muted leading-relaxed">
              Premium home weight-loss system and fitness planner. Calculate BMR and TDEE, get custom Indian diet recommendations, log workout routines, and track your progress daily.
            </p>
          </div>

          <div>
            <h4 className="font-heading text-xs font-bold uppercase tracking-wider text-foreground mb-3">Sitemap</h4>
            <div className="grid grid-cols-2 gap-2 text-xs text-muted">
              <Link href="/" className="hover:text-accent transition-colors">Home</Link>
              <Link href="/bmi-calculator" className="hover:text-accent transition-colors">BMI Calculator</Link>
              <Link href="/diet-plan" className="hover:text-accent transition-colors">Diet Plans</Link>
              <Link href="/workout-plan" className="hover:text-accent transition-colors">Workout Plans</Link>
              <Link href="/yoga-center" className="hover:text-accent transition-colors">Yoga Center</Link>
              <Link href="/progress-tracker" className="hover:text-accent transition-colors">Weight Loss Tracker</Link>
              <Link href="/wellness-blog" className="hover:text-accent transition-colors">Wellness Blog</Link>
              <Link href="/contact" className="hover:text-accent transition-colors">Contact</Link>
            </div>
          </div>

          <div>
            <h4 className="font-heading text-xs font-bold uppercase tracking-wider text-foreground mb-3">Medical Disclaimer</h4>
            <p className="text-[10px] text-muted leading-relaxed">
              All estimations, BMR parameters, and calorie targets are computed from clinical guidelines (Mifflin-St Jeor equation). This software does not substitute professional medical diagnosis.
            </p>
          </div>

        </div>

        <div className="mt-8 pt-6 border-t border-card-border flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[10px] text-muted">
            &copy; {new Date().getFullYear()} HOME FIT. All rights reserved.
          </p>
          <p className="text-[10px] text-muted flex items-center gap-1">
            Made with <Heart className="h-3 w-3 text-emerald-500 fill-emerald-500" /> for a healthier life.
          </p>
        </div>
      </div>
    </footer>
  );
};
