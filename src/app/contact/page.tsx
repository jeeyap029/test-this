'use client';

import React, { useState } from 'react';
import { Mail, Send, CheckCircle2, MessageSquare, AlertCircle } from 'lucide-react';

export default function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    // Simple validation checks
    if (!name.trim()) {
      setError('Please provide your name.');
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!message.trim() || message.length < 10) {
      setError('Please provide a message of at least 10 characters.');
      return;
    }

    setSubmitting(true);
    // Simulate API call
    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
      setName('');
      setEmail('');
      setMessage('');
    }, 1500);
  };

  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8 space-y-12 animate-fade-in-up">
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="rounded-full bg-accent/15 px-3 py-1 text-xs font-bold text-accent">Get Support</span>
        <h1 className="font-heading text-4xl font-black tracking-tight text-foreground">
          Contact Us
        </h1>
        <p className="text-xs sm:text-sm text-muted leading-relaxed">
          Need help navigating your calculations, syncing your progress tracker, or optimizing your meal selections? Send us a message and our support desk will respond shortly.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-4">
        
        {/* Info Column */}
        <div className="space-y-4">
          <div className="rounded-2xl border border-card-border bg-card p-5 shadow-sm space-y-3">
            <h3 className="font-heading text-xs font-bold text-foreground flex items-center gap-1.5">
              <Mail className="h-4.5 w-4.5 text-accent" />
              General Helpdesk
            </h3>
            <p className="text-[10px] text-muted leading-relaxed">
              For technical queries regarding the calorie calculators, steps sync, or home exercises.
            </p>
            <span className="text-xs font-semibold text-accent block hover:underline cursor-pointer">
              support@homefit.com
            </span>
          </div>

          <div className="rounded-2xl border border-card-border bg-card p-5 shadow-sm space-y-3">
            <h3 className="font-heading text-xs font-bold text-foreground flex items-center gap-1.5">
              <MessageSquare className="h-4.5 w-4.5 text-accent" />
              Feedback Box
            </h3>
            <p className="text-[10px] text-muted leading-relaxed">
              We welcome suggestions to improve our home-based Indian meal database or exercise logs.
            </p>
            <span className="text-xs font-semibold text-accent block hover:underline cursor-pointer">
              feedback@homefit.com
            </span>
          </div>
        </div>

        {/* Form Column (col-span-2) */}
        <div className="md:col-span-2 rounded-2xl border border-card-border bg-card p-6 shadow-sm">
          {submitted ? (
            <div className="text-center py-8 space-y-4 animate-fade-in-up">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-accent/15 text-accent">
                <CheckCircle2 className="h-6 w-6" />
              </div>
              <h3 className="font-heading text-base font-bold text-foreground">Submitted Successfully!</h3>
              <p className="text-xs text-muted max-w-sm mx-auto">
                Thank you! Your message has been submitted. Our support team will respond to you via email within 24 hours.
              </p>
              <button
                onClick={() => setSubmitted(false)}
                className="inline-flex h-9 items-center justify-center rounded-lg border border-card-border bg-card px-4 text-xs font-bold text-foreground hover:bg-foreground/5 cursor-pointer"
              >
                Send Another Message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              
              {/* Error Alert */}
              {error && (
                <div className="flex items-center gap-2 rounded-lg bg-red-500/10 p-3 text-xs font-semibold text-red-500 border border-red-500/20">
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-bold text-muted uppercase mb-1">Your Name</label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Rahul Sharma"
                    className="w-full rounded-lg border border-card-border bg-background px-3 py-2 text-xs text-foreground focus:border-accent focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-bold text-muted uppercase mb-1">Email Address</label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="e.g. rahul@example.com"
                    className="w-full rounded-lg border border-card-border bg-background px-3 py-2 text-xs text-foreground focus:border-accent focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-bold text-muted uppercase mb-1">Message Description</label>
                <textarea
                  required
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Type your question or feedback..."
                  className="w-full rounded-lg border border-card-border bg-background px-3 py-2 text-xs text-foreground focus:border-accent focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full flex h-11 items-center justify-center gap-2 rounded-xl bg-accent font-semibold text-white hover:bg-accent-hover transition-colors shadow-md shadow-accent/15 cursor-pointer disabled:opacity-50 text-xs"
              >
                {submitting ? (
                  <div className="h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent" />
                ) : (
                  <>
                    <Send className="h-4 w-4" /> Send Message
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
