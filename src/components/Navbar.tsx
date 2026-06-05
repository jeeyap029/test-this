'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useHealth } from '@/context/HealthContext';
import { 
  Sun, 
  Moon, 
  Menu, 
  X, 
  Activity,
  Flame,
  Award
} from 'lucide-react';

export const Navbar = () => {
  const pathname = usePathname();
  const { streak } = useHealth();
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Initialize theme from localStorage
  useEffect(() => {
    const savedTheme = localStorage.getItem('homefit_theme') as 'light' | 'dark';
    const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const initialTheme = savedTheme || (systemPrefersDark ? 'dark' : 'light');
    
    setTheme(initialTheme);
    if (initialTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    localStorage.setItem('homefit_theme', newTheme);
    if (newTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'BMI Calculator', path: '/bmi-calculator' },
    { name: 'Diet Plans', path: '/diet-plan' },
    { name: 'Workout Plans', path: '/workout-plan' },
    { name: 'Yoga Center', path: '/yoga-center' },
    { name: 'Weight Loss Tracker', path: '/progress-tracker' },
    { name: 'Wellness Blog', path: '/wellness-blog' },
    { name: 'Contact', path: '/contact' },
  ];

  const isActive = (path: string) => pathname === path;

  return (
    <nav className="sticky top-0 z-40 w-full border-b border-card-border bg-card/85 backdrop-blur-md transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-accent text-white shadow-md shadow-accent/25">
              <Activity className="h-5 w-5" />
            </div>
            <span className="font-heading text-xl font-black tracking-tight text-foreground flex items-center gap-1">
              HOME <span className="text-accent">FIT</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                href={link.path}
                className={`px-2.5 py-2 rounded-lg text-xs font-semibold transition-colors ${
                  isActive(link.path)
                    ? 'bg-accent/10 text-accent dark:bg-accent/20 font-bold'
                    : 'text-muted hover:bg-foreground/5 hover:text-foreground'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Right side widgets */}
          <div className="hidden sm:flex items-center gap-3">
            {/* Streak Counter */}
            {streak > 0 && (
              <div className="flex items-center gap-1 rounded-full bg-orange-500/10 px-3 py-1 text-xs font-bold text-orange-500 border border-orange-500/20 shadow-sm animate-pulse">
                <Flame className="h-4 w-4 fill-orange-500" />
                <span>{streak}d Streak!</span>
              </div>
            )}

            {/* Theme Toggle */}
            <button
              onClick={toggleTheme}
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-card-border bg-card text-muted hover:text-foreground hover:bg-foreground/5 transition-colors cursor-pointer"
              aria-label="Toggle dark mode"
            >
              {theme === 'light' ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
            </button>
            
            <Link
              href="/assessment"
              className="flex h-10 px-4 items-center gap-1.5 rounded-lg bg-accent font-medium text-white hover:bg-accent-hover transition-colors shadow-md shadow-accent/10"
            >
              <Award className="h-4 w-4" />
              Get Assessment
            </Link>
          </div>

          {/* Mobile elements */}
          <div className="flex lg:hidden items-center gap-2">
            {streak > 0 && (
              <div className="flex items-center gap-0.5 rounded-full bg-orange-500/10 px-2 py-0.5 text-[10px] font-bold text-orange-500">
                <Flame className="h-3.5 w-3.5 fill-orange-500" />
                <span>{streak}d</span>
              </div>
            )}
            <button
              onClick={toggleTheme}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-card-border bg-card text-muted hover:text-foreground transition-colors"
            >
              {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-card-border bg-card text-foreground transition-colors"
            >
              {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-card-border bg-card px-4 py-3 animate-fade-in-up">
          <div className="flex flex-col gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                href={link.path}
                onClick={() => setMobileMenuOpen(false)}
                className={`px-3 py-2.5 rounded-lg text-sm font-semibold transition-colors ${
                  isActive(link.path)
                    ? 'bg-accent/10 text-accent'
                    : 'text-muted hover:bg-foreground/5 hover:text-foreground'
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>
          
          <div className="mt-4 pt-4 border-t border-card-border">
            <Link
              href="/assessment"
              onClick={() => setMobileMenuOpen(false)}
              className="flex w-full h-10 items-center justify-center gap-2 rounded-lg bg-accent text-sm font-semibold text-white hover:bg-accent-hover transition-colors"
            >
              <Award className="h-4 w-4" />
              Assessment Form
            </Link>
          </div>
        </div>
      )}
    </nav>
  );
};
