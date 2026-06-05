'use client';

import React, { useState } from 'react';
import { useHealth } from '@/context/HealthContext';
import { 
  Calculator, 
  Activity, 
  Droplet, 
  Scale, 
  Clock, 
  Flame, 
  User, 
  TrendingDown, 
  Heart,
  ShieldAlert,
  Percent,
  Info
} from 'lucide-react';

export default function AssessmentPage() {
  const { assessment, calculations, saveAssessment } = useHealth();

  // Local Form state
  const [name, setName] = useState(assessment.name);
  const [age, setAge] = useState(assessment.age.toString());
  const [gender, setGender] = useState<'male' | 'female' | 'other'>(assessment.gender);
  const [height, setHeight] = useState(assessment.height.toString());
  const [weight, setWeight] = useState(assessment.weight.toString());
  const [goalWeight, setGoalWeight] = useState(assessment.goalWeight.toString());
  const [activityLevel, setActivityLevel] = useState<'sedentary' | 'light' | 'moderate' | 'active' | 'extra'>(assessment.activityLevel);

  const [submitted, setSubmitted] = useState(false);

  // Sync state with context on load
  React.useEffect(() => {
    setName(assessment.name);
    setAge(assessment.age.toString());
    setGender(assessment.gender);
    setHeight(assessment.height.toString());
    setWeight(assessment.weight.toString());
    setGoalWeight(assessment.goalWeight.toString());
    setActivityLevel(assessment.activityLevel);
  }, [assessment]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    saveAssessment({
      name,
      age: parseInt(age),
      gender,
      height: parseInt(height),
      weight: parseFloat(weight),
      goalWeight: parseFloat(goalWeight),
      activityLevel
    });
    setSubmitted(true);
    
    // Smooth scroll to results
    setTimeout(() => {
      const el = document.getElementById('results-deck');
      el?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const getBmiCategoryColor = (cat: string) => {
    if (cat === 'Underweight') return 'text-sky-500 bg-sky-500/10 border-sky-500/20';
    if (cat === 'Normal weight') return 'text-accent bg-accent/10 border-accent/20';
    if (cat === 'Overweight') return 'text-orange-500 bg-orange-500/10 border-orange-500/20';
    return 'text-red-500 bg-red-500/10 border-red-500/20';
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-6">
      
      {/* Title */}
      <div>
        <span className="text-[10px] font-bold text-accent uppercase tracking-wider block">Intelligent Calculations</span>
        <h1 className="font-heading text-3xl font-black text-foreground mt-0.5">User Fitness Assessment</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column (col-span-5): Form inputs */}
        <div className="lg:col-span-5 material-card p-6">
          <h3 className="font-heading text-sm font-bold text-foreground border-b border-card-border pb-3 mb-6 flex items-center gap-2">
            <Calculator className="h-4.5 w-4.5 text-accent" />
            Body Mass Input Form
          </h3>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-[10px] font-bold text-muted uppercase mb-1">Full Name</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Rahul Sharma"
                className="w-full rounded-lg border border-card-border bg-background px-3 py-2 text-xs text-foreground focus:border-accent focus:outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-bold text-muted uppercase mb-1">Age (Years)</label>
                <input
                  type="number"
                  required
                  min="12"
                  max="99"
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  placeholder="e.g. 24"
                  className="w-full rounded-lg border border-card-border bg-background px-3 py-2 text-xs text-foreground focus:border-accent focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-muted uppercase mb-1">Gender</label>
                <select
                  value={gender}
                  onChange={(e) => setGender(e.target.value as any)}
                  className="w-full rounded-lg border border-card-border bg-background px-3 py-2 text-xs text-foreground focus:border-accent focus:outline-none"
                >
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block text-[10px] font-bold text-muted uppercase mb-1">Height (cm)</label>
                <input
                  type="number"
                  required
                  min="100"
                  max="250"
                  value={height}
                  onChange={(e) => setHeight(e.target.value)}
                  placeholder="e.g. 172"
                  className="w-full rounded-lg border border-card-border bg-background px-3 py-2 text-xs text-foreground focus:border-accent focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-muted uppercase mb-1">Weight (kg)</label>
                <input
                  type="number"
                  step="0.1"
                  required
                  min="30"
                  max="300"
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                  placeholder="e.g. 82"
                  className="w-full rounded-lg border border-card-border bg-background px-3 py-2 text-xs text-foreground focus:border-accent focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-muted uppercase mb-1">Goal Weight (kg)</label>
                <input
                  type="number"
                  step="0.1"
                  required
                  min="30"
                  max="300"
                  value={goalWeight}
                  onChange={(e) => setGoalWeight(e.target.value)}
                  placeholder="e.g. 70"
                  className="w-full rounded-lg border border-card-border bg-background px-3 py-2 text-xs text-foreground focus:border-accent focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-bold text-muted uppercase mb-1">Active Routine Level</label>
              <select
                value={activityLevel}
                onChange={(e) => setActivityLevel(e.target.value as any)}
                className="w-full rounded-lg border border-card-border bg-background px-3 py-2 text-xs text-foreground focus:border-accent focus:outline-none"
              >
                <option value="sedentary">Sedentary (No exercise, desk job)</option>
                <option value="light">Lightly Active (Light exercise 1-3 days/week)</option>
                <option value="moderate">Moderately Active (Exercise 3-5 days/week)</option>
                <option value="active">Very Active (Intense workouts 6-7 days/week)</option>
                <option value="extra">Extra Active (Highly physical job or athlete)</option>
              </select>
            </div>

            <button
              type="submit"
              className="w-full flex h-11 items-center justify-center gap-2 rounded-xl bg-accent font-semibold text-white hover:bg-accent-hover transition-colors shadow-md shadow-accent/15 cursor-pointer"
            >
              Generate My Plan
            </button>
          </form>
        </div>

        {/* Right Column (col-span-7): Results Card Deck */}
        <div id="results-deck" className="lg:col-span-7 space-y-6">
          <div className="material-card p-6 sm:p-8 space-y-6 relative overflow-hidden">
            
            <div className="flex items-center justify-between border-b border-card-border pb-3">
              <h3 className="font-heading font-bold text-foreground flex items-center gap-2">
                <Activity className="h-5 w-5 text-accent" />
                Fitness Plan Output: {assessment.name}
              </h3>
              
              {!submitted && (
                <span className="rounded-full bg-accent/10 px-2.5 py-0.5 text-[9px] font-bold text-accent border border-accent/20">
                  Demo Default
                </span>
              )}
            </div>

            {/* Android style floating metric chips */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              
              <div className="bg-background rounded-xl p-3 border border-card-border text-center">
                <span className="text-[9px] text-muted block uppercase font-bold">Weight Stats</span>
                <strong className="text-base font-heading font-black text-foreground mt-1 block">
                  {assessment.weight}kg &rarr; {assessment.goalWeight}kg
                </strong>
              </div>

              <div className="bg-background rounded-xl p-3 border border-card-border text-center">
                <span className="text-[9px] text-muted block uppercase font-bold">BMI Score</span>
                <strong className="text-base font-heading font-black text-foreground mt-1 block">
                  {calculations.bmi}
                </strong>
              </div>

              <div className={`rounded-xl p-3 border text-center flex flex-col justify-center ${getBmiCategoryColor(calculations.bmiCategory)}`}>
                <span className="text-[9px] block uppercase font-bold text-muted">BMI Category</span>
                <strong className="text-xs font-heading font-black mt-0.5 block">
                  {calculations.bmiCategory}
                </strong>
              </div>

              <div className="bg-sky-500/10 border border-sky-500/20 text-sky-600 dark:text-sky-400 rounded-xl p-3 text-center">
                <span className="text-[9px] block uppercase font-bold text-muted">Body Fat</span>
                <strong className="text-base font-heading font-black mt-1 block">
                  {calculations.bodyFat}%
                </strong>
              </div>

            </div>

            {/* Calculations Deck */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 pt-4 border-t border-card-border text-xs">
              
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-200">
                  <User className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-[9px] text-muted block uppercase font-bold">Metabolic BMR</span>
                  <strong className="text-sm font-heading font-black text-foreground">
                    {calculations.bmr} kcal
                  </strong>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-orange-500/10 text-orange-600 dark:bg-orange-500/20 dark:text-orange-400">
                  <Flame className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-[9px] text-muted block uppercase font-bold">Expenditure TDEE</span>
                  <strong className="text-sm font-heading font-black text-foreground">
                    {calculations.tdee} kcal
                  </strong>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-emerald-500/10 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400">
                  <TrendingDown className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-[9px] text-muted block uppercase font-bold">Calories Target</span>
                  <strong className="text-sm font-heading font-black text-accent">
                    {calculations.recommendedCalories} kcal
                  </strong>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-blue-500/10 text-blue-600 dark:bg-blue-500/20 dark:text-blue-400">
                  <Droplet className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-[9px] text-muted block uppercase font-bold">Water Target</span>
                  <strong className="text-sm font-heading font-black text-blue-500">
                    {calculations.recommendedWater} Liters
                  </strong>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-sky-500/10 text-sky-600 dark:bg-sky-500/20 dark:text-sky-400">
                  <Percent className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-[9px] text-muted block uppercase font-bold">Protein Target</span>
                  <strong className="text-sm font-heading font-black text-sky-500">
                    {calculations.recommendedProtein} g
                  </strong>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-amber-500/10 text-amber-600 dark:bg-amber-500/20 dark:text-amber-400">
                  <Clock className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-[9px] text-muted block uppercase font-bold">Est. Completion</span>
                  <strong className="text-sm font-heading font-black text-amber-500">
                    {calculations.timelineWeeks} Weeks
                  </strong>
                </div>
              </div>

            </div>

            {/* Health Score Slider */}
            <div className="pt-4 border-t border-card-border space-y-2">
              <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider">
                <span className="flex items-center gap-1"><Heart className="h-4.5 w-4.5 text-rose-500 fill-rose-500" /> Overall Health Score</span>
                <span className="text-accent">{calculations.healthScore} / 100</span>
              </div>
              <div className="h-2.5 w-full bg-background border border-card-border rounded-full overflow-hidden">
                <div 
                  className="h-full bg-accent rounded-full transition-all duration-300"
                  style={{ width: `${calculations.healthScore}%` }}
                />
              </div>
            </div>

            {/* Recommendations block */}
            <div className="rounded-xl border border-card-border bg-background p-4 space-y-2">
              <span className="text-xs font-bold text-foreground flex items-center gap-1.5">
                <Info className="h-4 w-4 text-accent" /> Custom Medical Insights
              </span>
              <p className="text-xs text-muted leading-relaxed">
                {calculations.healthSummary}
              </p>
            </div>

            <div className="text-[10px] text-muted leading-relaxed">
              *All calculations are calibrated based on clinical equations. Personalizing your assessment automatically unlocks optimized Indian diets and bodyweight workout levels across the platform.
            </div>

          </div>
        </div>

      </div>

    </div>
  );
}
