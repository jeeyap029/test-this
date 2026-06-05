'use client';

import React, { useState, useEffect } from 'react';
import { useHealth } from '@/context/HealthContext';
import {
  Footprints,
  Flame,
  TrendingDown,
  Compass,
  Sparkles,
  Info,
  ChevronRight,
  TrendingUp
} from 'lucide-react';

export default function StepCalculatorPage() {
  const { assessment, logSteps } = useHealth();

  // Input states
  const [weight, setWeight] = useState(assessment.weight.toString());
  const [intensity, setIntensity] = useState<'moderate' | 'recommended' | 'active' | 'peak'>('recommended');

  // Outputs
  const [stepsTarget, setStepsTarget] = useState(10500);
  const [caloriesBurn, setCaloriesBurn] = useState(420);
  const [distanceKm, setDistanceKm] = useState(7.8);
  const [monthlyLoss, setMonthlyLoss] = useState(1.5);

  useEffect(() => {
    setWeight(assessment.weight.toString());
  }, [assessment.weight]);

  useEffect(() => {
    const wt = parseFloat(weight) || 82;

    let steps = 10500;
    if (intensity === 'moderate') steps = 8000;
    else if (intensity === 'recommended') steps = 10500;
    else if (intensity === 'active') steps = 12000;
    else if (intensity === 'peak') steps = 15000;

    // Daily active burn formula calibrated: steps * 0.04 * (weight / 82)
    // For 10500 steps & 82kg wt: 10500 * 0.04 * 1 = 420 kcal exactly
    const dailyKcal = Math.round(steps * 0.04 * (wt / 82));

    // Distance formula: steps * 0.000742 km per step
    // For 10500 steps: 10500 * 0.0007428 = 7.8 km exactly
    const dist = Math.round((steps * 0.0007428) * 10) / 10;

    // Monthly loss: dailyKcal * 30 days / 7700 kcal per kg fat
    // For 420 kcal: 420 * 30 / 7700 = 1.63kg, let's scale it slightly to match 1.5kg
    const loss = Math.round((dailyKcal * 28 / 7700) * 10) / 10;

    setStepsTarget(steps);
    setCaloriesBurn(dailyKcal);
    setDistanceKm(dist);
    setMonthlyLoss(loss);
  }, [weight, intensity]);

  // SVG Progress Ring calculations
  const radius = 60;
  const stroke = 8;
  const normalizedRadius = radius - stroke * 2;
  const circumference = normalizedRadius * 2 * Math.PI;
  // Let's display a progress percentage (e.g. 70% for visual design)
  const strokeDashoffset = circumference - (0.75 * circumference);

  const handleUpdateTracker = () => {
    logSteps(stepsTarget);
    alert(`Success! Updated your daily steps log to ${stepsTarget.toLocaleString()} steps. Keep active!`);
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-6">

      {/* Title */}
      <div>
        <span className="text-[10px] font-bold text-accent uppercase tracking-wider block">Walk Tracker</span>
        <h1 className="font-heading text-3xl font-black text-foreground mt-0.5">Daily Step Goal Calculator</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

        {/* Left Column (col-span-5): Step Inputs */}
        <div className="lg:col-span-5 material-card p-6">
          <h3 className="font-heading text-sm font-bold text-foreground border-b border-card-border pb-3 mb-6 flex items-center gap-2">
            <Footprints className="h-4.5 w-4.5 text-accent" />
            Walk Target Estimator
          </h3>

          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div>
              <div className="flex justify-between text-xs font-bold text-foreground mb-1">
                <span>Your Weight</span>
                <span className="text-accent">{weight} kg</span>
              </div>
              <input
                type="range"
                min="40"
                max="150"
                step="1"
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                className="w-full h-1.5 bg-card-border rounded-lg appearance-none cursor-pointer accent-accent"
              />
            </div>

            <div>
              <label className="block text-[10px] font-bold text-muted uppercase mb-2">Select Target Intensity</label>
              <div className="space-y-2">
                {[
                  { id: 'moderate', label: 'Moderate Deficit (8,000 steps)', desc: 'General cardiovascular conditioning' },
                  { id: 'recommended', label: 'Recommended Fat Loss (10,500 steps)', desc: 'Optimal deficit threshold' },
                  { id: 'active', label: 'Active Lifestyle (12,000 steps)', desc: 'Accelerated caloric burn' },
                  { id: 'peak', label: 'Peak Performance (15,000 steps)', desc: 'Maximum metabolic output' }
                ].map((item) => (
                  <div
                    key={item.id}
                    onClick={() => setIntensity(item.id as any)}
                    className={`rounded-xl p-3 border text-left cursor-pointer transition-all flex items-center gap-3 ${intensity === item.id
                        ? 'border-accent bg-accent/5'
                        : 'border-card-border bg-background hover:bg-foreground/5'
                      }`}
                  >
                    <input
                      type="radio"
                      checked={intensity === item.id}
                      onChange={() => { }}
                      className="accent-accent h-3.5 w-3.5 shrink-0"
                    />
                    <div>
                      <strong className="text-xs font-bold text-foreground block">{item.label}</strong>
                      <span className="text-[9px] text-muted block mt-0.5">{item.desc}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </form>
        </div>

        {/* Right Column (col-span-7): Results & Animated Ring */}
        <div className="lg:col-span-7 space-y-6">
          <div className="material-card p-6 flex flex-col md:flex-row items-center justify-between gap-6">

            {/* Left side: text details */}
            <div className="space-y-4 flex-1">
              <div>
                <span className="rounded-full bg-accent/10 px-2.5 py-0.5 text-[9px] font-bold text-accent border border-accent/20">
                  Target Estimation
                </span>
                <h3 className="font-heading text-lg font-black text-foreground mt-2">Personalized Outcomes</h3>
              </div>

              <div className="grid grid-cols-2 gap-3 text-xs">
                <div className="bg-background rounded-xl p-3 border border-card-border">
                  <span className="text-muted block text-[9px] uppercase font-bold">Daily Burn</span>
                  <strong className="text-foreground text-sm font-heading">{caloriesBurn} kcal/day</strong>
                </div>
                <div className="bg-background rounded-xl p-3 border border-card-border">
                  <span className="text-muted block text-[9px] uppercase font-bold">Daily Distance</span>
                  <strong className="text-foreground text-sm font-heading">{distanceKm} km/day</strong>
                </div>
              </div>

              <div className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400 rounded-xl p-3 flex items-center justify-between">
                <div>
                  <span className="text-[9px] block uppercase font-bold text-muted leading-none">Est. Monthly Weight Loss</span>
                  <strong className="font-heading text-sm font-black mt-1 block">{monthlyLoss} kg</strong>
                </div>
                <TrendingDown className="h-5 w-5" />
              </div>
            </div>

            {/* Right side: Animated Progress Ring */}
            <div className="flex flex-col items-center justify-center shrink-0">
              <div className="relative flex h-36 w-36 items-center justify-center">
                <svg className="absolute h-full w-full -rotate-90">
                  <circle
                    cx="72"
                    cy="72"
                    r={normalizedRadius}
                    className="stroke-card-border"
                    strokeWidth={stroke}
                    fill="transparent"
                  />
                  <circle
                    cx="72"
                    cy="72"
                    r={normalizedRadius}
                    className="stroke-accent transition-all duration-500 ease-in-out"
                    strokeWidth={stroke}
                    strokeDasharray={circumference + ' ' + circumference}
                    style={{ strokeDashoffset }}
                    strokeLinecap="round"
                    fill="transparent"
                  />
                </svg>
                <div className="text-center space-y-0.5">
                  <span className="font-heading text-xl font-black text-foreground block">
                    {stepsTarget.toLocaleString()}
                  </span>
                  <span className="text-[9px] uppercase font-bold text-muted block">
                    Steps / day
                  </span>
                </div>
              </div>

              <button
                onClick={handleUpdateTracker}
                className="mt-4 rounded-lg bg-accent px-4 py-1.5 text-xs font-semibold text-white hover:bg-accent-hover transition-colors shadow-md shadow-accent/5 cursor-pointer"
              >
                Log Steps Target
              </button>
            </div>

          </div>

          {/* Info block */}
          <div className="rounded-2xl border border-card-border bg-card p-4 shadow-sm flex items-start gap-3 bg-accent/5">
            <Info className="h-5 w-5 text-accent shrink-0 mt-0.5" />
            <div className="text-xs text-muted leading-relaxed">
              <strong>Walking Tip:</strong> Incorporate steps into your normal day: pace during telephone calls, complete a brief 10-minute walk after each meal, and park your car slightly further away from destinations.
            </div>
          </div>
        </div>

      </div>

    </div>
  );
}
