'use client';

import React, { useState, useEffect } from 'react';
import { useHealth } from '@/context/HealthContext';
import Link from 'next/link';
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
  Info,
  Percent,
  Footprints,
  Apple,
  Dumbbell,
  Compass,
  ArrowRight,
  TrendingUp,
  Sparkles
} from 'lucide-react';

export default function BmiCalculatorPage() {
  const { assessment, calculations, saveAssessment, logSteps } = useHealth();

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
  useEffect(() => {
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
    
    const heightNum = parseInt(height);
    const weightNum = parseFloat(weight);
    const goalWeightNum = parseFloat(goalWeight);
    
    saveAssessment({
      name,
      age: parseInt(age),
      gender,
      height: heightNum,
      weight: weightNum,
      goalWeight: goalWeightNum,
      activityLevel
    });
    
    // Automatically log steps based on activity level selection
    let stepGoal = 10000;
    if (activityLevel === 'sedentary') stepGoal = 8000;
    else if (activityLevel === 'light') stepGoal = 10000;
    else if (activityLevel === 'moderate') stepGoal = 10500;
    else if (activityLevel === 'active') stepGoal = 12000;
    else if (activityLevel === 'extra') stepGoal = 15000;
    logSteps(stepGoal);

    setSubmitted(true);
    
    // Smooth scroll to results
    setTimeout(() => {
      const el = document.getElementById('results-deck');
      el?.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  // Step goal based on activity level
  const getStepGoal = (lvl: string) => {
    if (lvl === 'sedentary') return 8000;
    if (lvl === 'light') return 10000;
    if (lvl === 'moderate') return 10500;
    if (lvl === 'active') return 12000;
    return 15000;
  };

  const currentStepGoal = getStepGoal(activityLevel);

  const getBmiCategoryColor = (cat: string) => {
    if (cat === 'Underweight') return 'text-sky-500 bg-sky-500/10 border-sky-500/20';
    if (cat === 'Normal weight') return 'text-accent bg-accent/10 border-accent/20';
    if (cat === 'Overweight') return 'text-orange-500 bg-orange-500/10 border-orange-500/20';
    return 'text-red-500 bg-red-500/10 border-red-500/20';
  };

  const getBmiPercentage = (bmi: number) => {
    // scale from 15 to 35 for visualization
    const minBmi = 15;
    const maxBmi = 35;
    const pct = ((bmi - minBmi) / (maxBmi - minBmi)) * 100;
    return Math.min(100, Math.max(0, pct));
  };

  // Wellness Tips based on BMI Category
  const getWellnessTips = (cat: string) => {
    if (cat === 'Underweight') {
      return [
        "Focus on nutrient-dense meals: include nuts, seeds, milk, ghee, and whole grains.",
        "Include light resistance training 3 times a week to promote lean muscle mass gain.",
        "Eat smaller, more frequent meals throughout the day to increase daily calorie intake safely."
      ];
    }
    if (cat === 'Normal weight') {
      return [
        "Focus on physical consistency: aim to meet your daily steps target and follow a balanced diet.",
        "Incorporate a mix of cardio and home strength training to maintain lean mass and heart health.",
        "Drink at least 3.2 liters of water daily to support digestion, joint health, and energy levels."
      ];
    }
    if (cat === 'Overweight') {
      return [
        "A daily calorie target of 1900 kcal ensures a steady and safe deficit for home fat loss.",
        "Prioritize protein (approx. 130g/day) to conserve lean muscle tissue while losing fat.",
        "Incorporate low-impact active walking (10,000+ steps) and beginner or intermediate home workouts."
      ];
    }
    return [
      "Consult a physician before initiating intensive cardio circuits or major calorie restrictions.",
      "Start with low-impact yoga (e.g. Surya Namaskar, Mountain Pose) and beginner walking targets.",
      "Reduce processed carbs and focus on high-protein, fiber-rich Indian meals (dal, salad, paneer)."
    ];
  };

  const wellnessTips = getWellnessTips(calculations.bmiCategory);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-10">
      
      {/* Title */}
      <div className="text-center max-w-3xl mx-auto space-y-2">
        <span className="inline-flex items-center gap-1 rounded-full bg-accent/10 border border-accent/20 px-3 py-1 text-xs font-bold text-accent">
          <Sparkles className="h-3.5 w-3.5 animate-pulse" />
          AI Fitness Assessor
        </span>
        <h1 className="font-heading text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl">
          BMI Calculator & Wellness Planner
        </h1>
        <p className="text-xs sm:text-sm text-muted max-w-xl mx-auto leading-relaxed">
          Input your body measurements below. Our clinical health algorithm computes your BMI, BMR, daily targets, and custom guidelines to jumpstart your home journey.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column (col-span-5): Form inputs */}
        <div className="lg:col-span-5 material-card p-6 shadow-md bg-card border-card-border relative">
          <div className="absolute top-4 right-4 text-[9px] font-bold text-muted uppercase tracking-widest">FORM</div>
          <h3 className="font-heading text-sm font-bold text-foreground border-b border-card-border pb-3 mb-6 flex items-center gap-2">
            <Calculator className="h-4.5 w-4.5 text-accent" />
            Enter Your Metrics
          </h3>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-[10px] font-bold text-muted uppercase mb-1">Your Name</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Rahul Sharma"
                className="w-full rounded-lg border border-card-border bg-background px-3 py-2 text-xs text-foreground focus:border-accent focus:outline-none transition-colors"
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
                  placeholder="e.g. 26"
                  className="w-full rounded-lg border border-card-border bg-background px-3 py-2 text-xs text-foreground focus:border-accent focus:outline-none transition-colors"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-muted uppercase mb-1">Gender</label>
                <select
                  value={gender}
                  onChange={(e) => setGender(e.target.value as any)}
                  className="w-full rounded-lg border border-card-border bg-background px-3 py-2 text-xs text-foreground focus:border-accent focus:outline-none transition-colors"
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
                  className="w-full rounded-lg border border-card-border bg-background px-3 py-2 text-xs text-foreground focus:border-accent focus:outline-none transition-colors"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-muted uppercase mb-1">Current (kg)</label>
                <input
                  type="number"
                  step="0.1"
                  required
                  min="30"
                  max="300"
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                  placeholder="e.g. 82"
                  className="w-full rounded-lg border border-card-border bg-background px-3 py-2 text-xs text-foreground focus:border-accent focus:outline-none transition-colors"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-muted uppercase mb-1">Goal (kg)</label>
                <input
                  type="number"
                  step="0.1"
                  required
                  min="30"
                  max="300"
                  value={goalWeight}
                  onChange={(e) => setGoalWeight(e.target.value)}
                  placeholder="e.g. 70"
                  className="w-full rounded-lg border border-card-border bg-background px-3 py-2 text-xs text-foreground focus:border-accent focus:outline-none transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-[10px] font-bold text-muted uppercase mb-1">Daily Activity Level</label>
              <select
                value={activityLevel}
                onChange={(e) => setActivityLevel(e.target.value as any)}
                className="w-full rounded-lg border border-card-border bg-background px-3 py-2 text-xs text-foreground focus:border-accent focus:outline-none transition-colors"
              >
                <option value="sedentary">Sedentary (desk job, low physical activity)</option>
                <option value="light">Lightly Active (light workouts 1-3 days/wk)</option>
                <option value="moderate">Moderately Active (exercise 3-5 days/wk)</option>
                <option value="active">Very Active (intense exercises 6-7 days/wk)</option>
                <option value="extra">Extra Active (highly active job or physical athlete)</option>
              </select>
            </div>

            <button
              type="submit"
              className="w-full flex h-12 items-center justify-center gap-2 rounded-xl bg-accent font-semibold text-white hover:bg-accent-hover transition-all shadow-lg shadow-accent/15 hover:shadow-accent/25 cursor-pointer mt-6"
            >
              Generate My Fitness Plan
              <ArrowRight className="h-4.5 w-4.5" />
            </button>
          </form>
        </div>

        {/* Right Column (col-span-7): Results Card Deck */}
        <div id="results-deck" className="lg:col-span-7 space-y-6">
          <div className="material-card p-6 sm:p-8 space-y-6 relative overflow-hidden bg-card border-card-border">
            
            <div className="flex items-center justify-between border-b border-card-border pb-3">
              <h3 className="font-heading font-black text-foreground text-base flex items-center gap-2">
                <Activity className="h-5 w-5 text-accent" />
                Plan Results: {assessment.name}
              </h3>
              
              {!submitted ? (
                <span className="rounded-full bg-accent/10 px-2.5 py-0.5 text-[9px] font-bold text-accent border border-accent/20 animate-pulse">
                  Pre-loaded Profile
                </span>
              ) : (
                <span className="rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-[9px] font-bold text-emerald-500 border border-emerald-500/20">
                  Calculated Live
                </span>
              )}
            </div>

            {/* BMI visual slider gauge */}
            <div className="space-y-2.5 pt-1">
              <div className="flex justify-between text-xs font-bold text-foreground">
                <span className="text-muted">Body Mass Index (BMI)</span>
                <span className="text-accent">{calculations.bmi} ({calculations.bmiCategory})</span>
              </div>
              <div className="relative h-2 w-full bg-foreground/5 rounded-full overflow-visible border border-card-border">
                {/* Pointer indicator */}
                <div 
                  className="absolute -top-1.5 h-5 w-5 rounded-full bg-accent border-2 border-white shadow-md -translate-x-1/2 transition-all duration-500"
                  style={{ left: `${getBmiPercentage(calculations.bmi)}%` }}
                />
                
                {/* Visual ranges under the track */}
                <div className="absolute top-3 w-full flex justify-between text-[8px] text-muted font-bold px-1 uppercase tracking-wider">
                  <span>Under (18.5)</span>
                  <span>Normal (22)</span>
                  <span>Over (25)</span>
                  <span>Obese (30)</span>
                </div>
              </div>
            </div>

            {/* Key Metric Chips */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6">
              <div className="bg-background rounded-xl p-3 border border-card-border text-center shadow-sm">
                <span className="text-[9px] text-muted block uppercase font-bold">Goal Weight</span>
                <strong className="text-base font-heading font-black text-foreground mt-0.5 block">
                  {assessment.goalWeight} kg
                </strong>
              </div>

              <div className="bg-background rounded-xl p-3 border border-card-border text-center shadow-sm">
                <span className="text-[9px] text-muted block uppercase font-bold">Est. Timeline</span>
                <strong className="text-base font-heading font-black text-amber-500 mt-0.5 block">
                  {calculations.timelineWeeks} Weeks
                </strong>
              </div>

              <div className={`rounded-xl p-3 border text-center flex flex-col justify-center shadow-sm ${getBmiCategoryColor(calculations.bmiCategory)}`}>
                <span className="text-[9px] block uppercase font-bold text-muted">Health Rating</span>
                <strong className="text-xs font-heading font-black mt-0.5 block leading-tight">
                  {calculations.bmiCategory}
                </strong>
              </div>

              <div className="bg-sky-500/10 border border-sky-500/20 text-sky-600 dark:text-sky-400 rounded-xl p-3 text-center shadow-sm">
                <span className="text-[9px] block uppercase font-bold text-muted">Body Fat</span>
                <strong className="text-base font-heading font-black mt-0.5 block">
                  {calculations.bodyFat}%
                </strong>
              </div>
            </div>

            {/* Calculations Deck */}
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-6 pt-6 border-t border-card-border text-xs">
              
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-800 dark:bg-slate-800 dark:text-slate-200">
                  <User className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-[9px] text-muted block uppercase font-bold">BMR (Metabolic)</span>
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
                  <span className="text-[9px] text-muted block uppercase font-bold">TDEE (Burn Rate)</span>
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
                  <span className="text-[9px] text-muted block uppercase font-bold">Calorie Target</span>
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
                  <span className="text-[9px] text-muted block uppercase font-bold">Water Intake</span>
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
                  <strong className="text-sm font-heading font-black text-sky-500 font-heading">
                    {Math.round(assessment.weight * 1.6)}g / day
                  </strong>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-indigo-500/10 text-indigo-600 dark:bg-indigo-500/20 dark:text-indigo-400">
                  <Footprints className="h-5 w-5" />
                </div>
                <div>
                  <span className="text-[9px] text-muted block uppercase font-bold">Daily Step Goal</span>
                  <strong className="text-sm font-heading font-black text-indigo-500">
                    {currentStepGoal.toLocaleString()}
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

            {/* Clinical Health summary */}
            <div className="rounded-xl border border-card-border bg-background p-4 space-y-1 bg-accent/5">
              <span className="text-xs font-bold text-foreground flex items-center gap-1.5 uppercase tracking-wider text-[9px] text-accent">
                <Info className="h-3.5 w-3.5" /> AI Health Coach Insights
              </span>
              <p className="text-xs text-muted leading-relaxed">
                {calculations.healthSummary}
              </p>
            </div>

            {/* Wellness Tips list */}
            <div className="rounded-xl border border-card-border bg-background p-4 space-y-2.5">
              <span className="text-xs font-bold text-foreground flex items-center gap-1.5 uppercase tracking-wider text-[9px] text-sky-400">
                <Compass className="h-3.5 w-3.5 text-sky-400" /> Actionable Wellness Tips
              </span>
              <ul className="space-y-2 text-xs text-muted">
                {wellnessTips.map((tip, idx) => (
                  <li key={idx} className="flex items-start gap-2 leading-relaxed">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-sky-500/10 text-sky-500 font-bold text-[10px]">
                      {idx + 1}
                    </span>
                    <span>{tip}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Direct Plan Links */}
            <div className="border-t border-card-border pt-4 space-y-3">
              <span className="text-[10px] font-bold text-muted uppercase tracking-wider block">Access Personalized Routines</span>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <Link 
                  href="/diet-plan"
                  className="flex items-center justify-between rounded-xl border border-card-border bg-background hover:bg-foreground/5 p-3 text-xs font-bold text-foreground transition-all group"
                >
                  <span className="flex items-center gap-2">
                    <Apple className="h-4.5 w-4.5 text-emerald-500" />
                    Indian Diet Plan
                  </span>
                  <ArrowRight className="h-4 w-4 text-muted group-hover:translate-x-0.5 transition-transform" />
                </Link>

                <Link 
                  href="/workout-plan"
                  className="flex items-center justify-between rounded-xl border border-card-border bg-background hover:bg-foreground/5 p-3 text-xs font-bold text-foreground transition-all group"
                >
                  <span className="flex items-center gap-2">
                    <Dumbbell className="h-4.5 w-4.5 text-orange-500" />
                    Workout routine
                  </span>
                  <ArrowRight className="h-4 w-4 text-muted group-hover:translate-x-0.5 transition-transform" />
                </Link>

                <Link 
                  href="/yoga-center"
                  className="flex items-center justify-between rounded-xl border border-card-border bg-background hover:bg-foreground/5 p-3 text-xs font-bold text-foreground transition-all group"
                >
                  <span className="flex items-center gap-2">
                    <Sparkles className="h-4.5 w-4.5 text-sky-500" />
                    Yoga Practice
                  </span>
                  <ArrowRight className="h-4 w-4 text-muted group-hover:translate-x-0.5 transition-transform" />
                </Link>
              </div>
            </div>

          </div>
        </div>

      </div>

    </div>
  );
}
