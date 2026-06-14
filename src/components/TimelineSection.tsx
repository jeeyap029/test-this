'use client';

import React, { useState } from 'react';
import { Leaf, Flame, RotateCcw, Droplets, Coffee, Sparkles } from 'lucide-react';

interface TimelineStep {
  step: number;
  title: string;
  subtitle: string;
  icon: React.ReactNode;
  description: string;
  details: string[];
}

export const TimelineSection: React.FC = () => {
  const [activeStep, setActiveStep] = useState(1);

  const steps: TimelineStep[] = [
    {
      step: 1,
      title: "Bean Selection",
      subtitle: "Hand-Picked Red Cherries",
      icon: <Leaf className="w-5 h-5" />,
      description: "Only the ripest red cherries are hand-picked at our partner farms. Beans are wet-processed and dried on raised beds, followed by strict Q-grader grading, selecting only specialty-grade lots rating above 85 points.",
      details: ["Ethical Partnerships", "Altitude >1,500m", "Strict Sorting"]
    },
    {
      step: 2,
      title: "Artisan Roasting",
      subtitle: "Custom Temperature Curves",
      icon: <Flame className="w-5 h-5" />,
      description: "We roast in small 15kg batches using sophisticated thermal curves. Light-to-medium roasting preserves the unique origin flavors of floral and fruit notes, avoiding oily residues or bitter charred finishes.",
      details: ["Thermal Profiling", "Fluidized Bed", "Freshness Locking"]
    },
    {
      step: 3,
      title: "Precision Grinding",
      subtitle: "Perfect Particle Consistency",
      icon: <RotateCcw className="w-5 h-5" />,
      description: "Grinding size dictates the surface area exposed to water. We use high-precision ceramic flat-burr grinders calibrated daily to achieve exact micron sizes: coarse for cold brews, fine for espressos.",
      details: ["Zero Static Burr", "Daily Calibration", "Micron Accuracy"]
    },
    {
      step: 4,
      title: "Artisanal Brewing",
      subtitle: "Thermodynamic Extraction",
      icon: <Droplets className="w-5 h-5" />,
      description: "Water quality and thermodynamics are engineered for pure extractions. We use mineral-balanced water at exactly 93.5°C under 9 bars of pressure for espressos, or exact ratios for slow-drip pour-overs.",
      details: ["93.5°C Temperature", "Mineral Water", "Precision Pressures"]
    },
    {
      step: 5,
      title: "Prestige Serving",
      subtitle: "The Final Masterpiece",
      icon: <Coffee className="w-5 h-5" />,
      description: "Presented in double-walled borosilicate glass or pre-warmed ceramic cups. Prepared by certified baristas with customized latte art, bringing you the ultimate culmination of origin and craft.",
      details: ["Latte Artistry", "Warmed Vessels", "Luxury Presentation"]
    }
  ];

  return (
    <section className="py-24 bg-gradient-to-b from-background to-secondary/30 relative overflow-hidden border-t border-accent/10">
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-accent/2 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <span className="font-accent-style text-xs font-bold text-accent uppercase tracking-[0.25em] block">
            OUR PROCESS
          </span>
          <h2 className="text-4xl md:text-5xl text-gradient-gold leading-tight">
            The Journey of a Bean
          </h2>
          <p className="text-muted text-xs md:text-sm max-w-xl mx-auto leading-relaxed">
            From high-altitude organic farms directly to your cup, witness the careful steps we take to ensure coffee perfection.
          </p>
        </div>

        {/* Timeline Visual Progress Bar (Horizontal on Large, Vertical on Mobile) */}
        <div className="relative mb-16 lg:mb-24">
          {/* Background Connecting Bar Line */}
          <div className="absolute top-6 left-0 right-0 h-0.5 bg-accent/10 hidden lg:block" />
          <div className="absolute top-6 left-[8%] right-[8%] h-0.5 bg-gradient-to-r from-accent to-accent/20 transition-all duration-700 hidden lg:block" 
            style={{ width: `${(activeStep - 1) * 21}%` }}
          />

          {/* Steps Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 relative z-10">
            {steps.map((s) => {
              const active = activeStep === s.step;
              const completed = activeStep > s.step;

              return (
                <div 
                  key={s.step} 
                  onClick={() => setActiveStep(s.step)}
                  className="flex flex-row lg:flex-col items-center lg:items-center text-left lg:text-center gap-4 lg:gap-6 cursor-pointer group"
                >
                  {/* Step Node */}
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-luxury border shrink-0 ${
                    active 
                      ? 'bg-accent text-background border-accent shadow-lg shadow-accent/25 scale-110' 
                      : completed
                      ? 'bg-secondary text-accent border-accent/60 shadow-inner'
                      : 'bg-[#180f0c] text-muted-foreground/60 border-accent/10 group-hover:border-accent/30 group-hover:text-accent'
                  }`}>
                    {s.icon}
                  </div>

                  {/* Text details */}
                  <div className="space-y-1">
                    <span className="font-accent-style text-[9px] font-black uppercase text-accent/80 tracking-widest block">
                      STAGE 0{s.step}
                    </span>
                    <h3 className={`font-heading text-base font-bold transition-luxury ${active ? 'text-accent' : 'text-foreground'}`}>
                      {s.title}
                    </h3>
                    <p className="text-[10px] text-muted hidden lg:block max-w-[150px] mx-auto truncate">
                      {s.subtitle}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Detail Panel */}
        <div className="glass-caffino rounded-[2rem] p-8 md:p-10 border border-accent/15 relative overflow-hidden shadow-xl max-w-4xl mx-auto flex flex-col md:flex-row gap-8 items-center">
          {/* Stage Watermark background */}
          <span className="absolute -bottom-8 -right-8 text-9xl font-black text-accent/3 font-accent-style select-none pointer-events-none">
            0{activeStep}
          </span>

          {/* Left Side: Icon Frame */}
          <div className="w-20 h-20 rounded-2xl bg-accent-light border border-accent/15 flex items-center justify-center text-accent shrink-0 shadow-lg shadow-accent/5">
            {steps[activeStep - 1].icon}
          </div>

          {/* Right Side: Explanation */}
          <div className="space-y-4 flex-1">
            <div className="space-y-1">
              <span className="text-[9px] font-accent-style font-extrabold uppercase text-accent tracking-widest flex items-center gap-1.5">
                <Sparkles className="w-3 h-3 fill-accent" />
                ACTIVE STAGE DETAILS
              </span>
              <h3 className="font-heading text-2xl font-bold text-foreground">
                {steps[activeStep - 1].title} — <span className="text-accent">{steps[activeStep - 1].subtitle}</span>
              </h3>
            </div>
            
            <p className="text-xs text-muted leading-relaxed max-w-2xl">
              {steps[activeStep - 1].description}
            </p>

            <div className="flex flex-wrap gap-2.5 pt-2">
              {steps[activeStep - 1].details.map((detail, idx) => (
                <span 
                  key={idx} 
                  className="text-[9px] font-accent-style font-semibold uppercase tracking-wider text-accent border border-accent/20 px-3 py-1 rounded-md bg-accent-light"
                >
                  {detail}
                </span>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
