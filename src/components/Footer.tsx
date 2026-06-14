'use client';

import React from 'react';
import { Coffee, Phone, Mail, MapPin } from 'lucide-react';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const socialLinks = [
    { icon: <svg className="w-4 h-4 fill-none stroke-current" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line></svg>, href: "https://instagram.com", label: "Instagram" },
    { icon: <svg className="w-4 h-4 fill-none stroke-current" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path></svg>, href: "https://facebook.com", label: "Facebook" },
    { icon: <svg className="w-3.5 h-3.5 fill-current" viewBox="0 0 24 24"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>, href: "https://x.com", label: "X" },
    { icon: <svg className="w-4 h-4 fill-none stroke-current" viewBox="0 0 24 24" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"></path><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"></polygon></svg>, href: "https://youtube.com", label: "YouTube" }
  ];

  const quickLinks = [
    { label: "Home", href: "#home" },
    { label: "Menu", href: "#menu" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" }
  ];

  return (
    <footer id="contact" className="bg-[#050201] border-t border-accent/15 pt-20 pb-10 relative overflow-hidden font-sans">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 lg:gap-16 relative z-10 pb-16 border-b border-accent/10">
        
        {/* Brand Description Column (4 cols) */}
        <div className="lg:col-span-5 space-y-6">
          <a
            href="#home"
            onClick={(e) => handleLinkClick(e, '#home')}
            className="flex items-center gap-2 group"
          >
            <div className="w-9 h-9 rounded-full bg-accent flex items-center justify-center text-background border border-accent/30 group-hover:scale-105 transition-luxury">
              <Coffee className="w-5 h-5 text-foreground" />
            </div>
            <span className="font-heading text-xl font-bold tracking-[0.18em] text-gradient-gold">
              CAFFINO
            </span>
          </a>
          <p className="text-xs text-muted leading-relaxed max-w-sm">
            CAFFINO is dedicated to the micro-engineering of luxury specialty coffee. We roast in artisan batches, curate direct relationships with remote farms, and serve each cup as an architectural masterpiece.
          </p>

          {/* Social icons */}
          <div className="flex gap-3 pt-2">
            {socialLinks.map((social, index) => (
              <a
                key={index}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className="w-9 h-9 rounded-full bg-white/2 hover:bg-accent-light text-muted hover:text-accent border border-white/5 flex items-center justify-center cursor-pointer transition-luxury hover:scale-105"
              >
                {social.icon}
              </a>
            ))}
          </div>
        </div>

        {/* Quick Links Column (3 cols) */}
        <div className="lg:col-span-3 lg:pl-10 space-y-5">
          <h4 className="font-accent-style text-xs font-bold text-accent uppercase tracking-widest">
            QUICK LINKS
          </h4>
          <ul className="space-y-3">
            {quickLinks.map((link, idx) => (
              <li key={idx}>
                <a
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className="text-xs text-muted hover:text-accent transition-luxury cursor-pointer font-semibold block"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info Column (4 cols) */}
        <div className="lg:col-span-4 space-y-5">
          <h4 className="font-accent-style text-xs font-bold text-accent uppercase tracking-widest">
            CONTACT DETAILS
          </h4>
          <ul className="space-y-4">
            <li className="flex items-start gap-3 text-xs text-muted">
              <Phone className="w-4 h-4 text-accent shrink-0 mt-0.5" />
              <a href="tel:+919876543210" className="hover:text-accent transition-luxury">
                +91 98765 43210
              </a>
            </li>
            <li className="flex items-start gap-3 text-xs text-muted">
              <Mail className="w-4 h-4 text-accent shrink-0 mt-0.5" />
              <a href="mailto:hello@caffino.com" className="hover:text-accent transition-luxury">
                hello@caffino.com
              </a>
            </li>
            <li className="flex items-start gap-3 text-xs text-muted leading-relaxed">
              <MapPin className="w-4 h-4 text-accent shrink-0 mt-0.5" />
              <span>
                101 Coffee Street,<br />
                Ahmedabad, Gujarat, India
              </span>
            </li>
          </ul>
        </div>

      </div>

      {/* Copywrite bottom bar */}
      <div className="max-w-7xl mx-auto px-6 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] text-muted-foreground/60 font-accent-style uppercase font-semibold tracking-wider">
        <p>&copy; {currentYear} CAFFINO ROASTERS. ALL RIGHTS RESERVED.</p>
        <p>Crafted for Coffee Connoisseurs</p>
      </div>
    </footer>
  );
};
