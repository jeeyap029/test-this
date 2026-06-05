'use client';

import React, { useState } from 'react';
import { useHealth } from '@/context/HealthContext';
import { Line, Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler,
  ChartOptions
} from 'chart.js';
import { Scale, Footprints, Flame, Activity, Info, Droplet, Zap, Utensils, Award } from 'lucide-react';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

export default function ProgressTrackerPage() {
  const { assessment, calculations, unlockedBadges } = useHealth();
  const [reportType, setReportType] = useState<'weekly' | 'monthly'>('weekly');

  const heightM = assessment.height / 100;
  
  // Weekly Labels (Last 7 Days)
  const weeklyLabels = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  
  // Weekly Weight (fluctuating slightly around current weight, trending down)
  const weeklyWeight = [
    assessment.weight + 0.6,
    assessment.weight + 0.4,
    assessment.weight + 0.4,
    assessment.weight + 0.2,
    assessment.weight + 0.1,
    assessment.weight,
    assessment.weight - 0.2
  ].map(w => Math.round(w * 10) / 10);
  
  const weeklyBmi = weeklyWeight.map(w => Math.round((w / (heightM * heightM)) * 10) / 10);
  
  // Weekly calories (recommended is calculations.recommendedCalories, e.g. 1900)
  const baseWeeklyCalories = [1850, 1920, 1880, 1950, 1890, 2010, 1900];
  const weeklyCalories = baseWeeklyCalories.map(c => 
    Math.round(c * (calculations.recommendedCalories / 1900))
  );

  // Weekly steps (target is 10,000 steps)
  const weeklySteps = [8200, 9500, 7800, 10400, 9100, 11200, 8900];
  
  // Weekly water (target is calculations.recommendedWater * 1000)
  const baseWeeklyWater = [2800, 3200, 3000, 3400, 3200, 3500, 3200];
  const weeklyWater = baseWeeklyWater.map(w => 
    Math.round(w * ((calculations.recommendedWater * 1000) / 3200))
  );

  // Weekly Active Burn (target is 350 kcal)
  const weeklyActiveBurn = [220, 310, 180, 420, 290, 510, 340];

  // Monthly Labels (12 Weeks)
  const monthlyLabels = Array.from({ length: 12 }, (_, i) => `Week ${i + 1}`);

  // Monthly Weight (Steady decline: 12-week weight loss journey from assessment weight down by 9.2kg for Rahul)
  // Week 1: 82kg -> Week 12: 72.8kg
  const weightOffsets = [0, 0.8, 1.5, 2.3, 3.1, 3.9, 4.7, 5.5, 6.4, 7.3, 8.2, 9.2];
  const monthlyWeight = weightOffsets.map(offset => 
    Math.round((assessment.weight - offset) * 10) / 10
  );
  
  const monthlyBmi = monthlyWeight.map(w => Math.round((w / (heightM * heightM)) * 10) / 10);
  
  // Monthly calorie intake
  const baseMonthlyCalories = [1950, 1930, 1910, 1890, 1900, 1880, 1890, 1910, 1880, 1920, 1890, 1900];
  const monthlyCalories = baseMonthlyCalories.map(c => 
    Math.round(c * (calculations.recommendedCalories / 1900))
  );

  // Monthly steps
  const monthlySteps = [8100, 8500, 8900, 9200, 9500, 9800, 10100, 10300, 10600, 10500, 10800, 11200];

  // Monthly water
  const baseMonthlyWater = [2900, 3000, 3100, 3200, 3200, 3300, 3300, 3400, 3300, 3400, 3500, 3600];
  const monthlyWater = baseMonthlyWater.map(w => 
    Math.round(w * ((calculations.recommendedWater * 1000) / 3200))
  );

  // Monthly active burn
  const monthlyActiveBurn = [210, 240, 270, 290, 310, 330, 360, 380, 390, 410, 430, 460];

  // Selected arrays
  const labels = reportType === 'weekly' ? weeklyLabels : monthlyLabels;
  const weightDataVal = reportType === 'weekly' ? weeklyWeight : monthlyWeight;
  const bmiDataVal = reportType === 'weekly' ? weeklyBmi : monthlyBmi;
  const stepsDataVal = reportType === 'weekly' ? weeklySteps : monthlySteps;
  const caloriesDataVal = reportType === 'weekly' ? weeklyCalories : monthlyCalories;
  const waterDataVal = reportType === 'weekly' ? weeklyWater : monthlyWater;
  const activeBurnDataVal = reportType === 'weekly' ? weeklyActiveBurn : monthlyActiveBurn;

  const currentWeight = weightDataVal[weightDataVal.length - 1];
  const startingWeight = weightDataVal[0];
  const totalLost = Math.round((startingWeight - currentWeight) * 10) / 10;

  // Chart configurations with goal lines
  const getLineDataWithGoal = (
    label: string, 
    data: number[], 
    color: string, 
    bgColor: string, 
    goalVal: number,
    goalLabel: string = 'Goal'
  ) => ({
    labels,
    datasets: [
      {
        fill: true,
        label,
        data,
        borderColor: color,
        backgroundColor: bgColor,
        borderWidth: 3,
        pointBackgroundColor: color,
        pointBorderColor: '#ffffff',
        pointBorderWidth: 2,
        pointRadius: 4,
        tension: 0.35,
      },
      {
        label: goalLabel,
        data: labels.map(() => goalVal),
        borderColor: '#f59e0b',
        borderWidth: 2,
        borderDash: [6, 6],
        pointRadius: 0,
        fill: false,
        tension: 0,
      }
    ] as any[]
  });

  const getLineDataNoGoal = (label: string, data: number[], color: string, bgColor: string) => ({
    labels,
    datasets: [
      {
        fill: true,
        label,
        data,
        borderColor: color,
        backgroundColor: bgColor,
        borderWidth: 3,
        pointBackgroundColor: color,
        pointBorderColor: '#ffffff',
        pointBorderWidth: 2,
        pointRadius: 4,
        tension: 0.35,
      }
    ] as any[]
  });

  const getBarData = (label: string, data: number[], color: string, goalVal: number, goalLabel: string = 'Goal') => ({
    labels,
    datasets: [
      {
        type: 'bar' as const,
        label,
        data,
        backgroundColor: color,
        borderRadius: 6,
        barThickness: reportType === 'weekly' ? 20 : 8,
      },
      {
        type: 'line' as const,
        label: goalLabel,
        data: labels.map(() => goalVal),
        borderColor: '#f59e0b',
        borderWidth: 2.5,
        borderDash: [5, 5],
        pointRadius: 0,
        fill: false,
      }
    ] as any[]
  });

  const commonOptions = (minVal?: number, maxVal?: number): ChartOptions<any> => ({
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { 
        display: true,
        position: 'top' as const,
        labels: {
          boxWidth: 10,
          font: { size: 10, family: 'var(--font-sans)', weight: '500' },
          color: 'var(--muted)'
        }
      },
      tooltip: {
        padding: 10,
        backgroundColor: '#0f172a',
        titleFont: { family: 'var(--font-heading)', size: 12, weight: 'bold' },
        bodyFont: { family: 'var(--font-sans)', size: 11 },
        cornerRadius: 8,
        borderColor: 'rgba(255,255,255,0.1)',
        borderWidth: 1,
      }
    },
    scales: {
      y: {
        grid: { color: 'rgba(148, 163, 184, 0.08)' },
        ticks: { font: { size: 10, family: 'var(--font-sans)' }, color: 'var(--muted)' },
        min: minVal,
        max: maxVal
      },
      x: {
        grid: { display: false },
        ticks: { font: { size: 10, family: 'var(--font-sans)' }, color: 'var(--muted)' }
      }
    }
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-6 animate-fade-in-up">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <span className="text-[10px] font-bold text-accent uppercase tracking-wider block">Visual Progress Dashboard</span>
          <h1 className="font-heading text-3xl font-black text-foreground mt-0.5">Progress Tracker</h1>
          <p className="text-xs text-muted">Tracking stats for <strong className="text-foreground">{assessment.name}</strong></p>
        </div>

        {/* Weekly/Monthly Report Buttons */}
        <div className="flex bg-card border border-card-border rounded-xl p-1 shrink-0 shadow-sm">
          <button
            onClick={() => setReportType('weekly')}
            className={`rounded-lg px-4 py-2 text-xs font-bold cursor-pointer transition-all ${
              reportType === 'weekly'
                ? 'bg-accent text-white shadow-sm'
                : 'text-muted hover:text-foreground'
            }`}
          >
            Weekly Logs (7 Days)
          </button>
          <button
            onClick={() => setReportType('monthly')}
            className={`rounded-lg px-4 py-2 text-xs font-bold cursor-pointer transition-all ${
              reportType === 'monthly'
                ? 'bg-accent text-white shadow-sm'
                : 'text-muted hover:text-foreground'
            }`}
          >
            Monthly Journey (12 Weeks)
          </button>
        </div>
      </div>

      {/* Stats overview banner */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-2xl border border-card-border bg-card p-4 shadow-sm text-center">
          <span className="text-[10px] text-muted block uppercase font-bold">Start Weight</span>
          <strong className="text-xl font-heading font-black text-foreground mt-0.5 block">{startingWeight} kg</strong>
        </div>
        <div className="rounded-2xl border border-card-border bg-card p-4 shadow-sm text-center">
          <span className="text-[10px] text-muted block uppercase font-bold">Latest Weight</span>
          <strong className="text-xl font-heading font-black text-foreground mt-0.5 block">{currentWeight} kg</strong>
        </div>
        <div className="rounded-2xl border border-card-border bg-card p-4 shadow-sm text-center">
          <span className="text-[10px] text-muted block uppercase font-bold">Estimated Loss</span>
          <strong className="text-xl font-heading font-black text-accent mt-0.5 block">
            {totalLost >= 0 ? `-${totalLost} kg` : `+${Math.abs(totalLost)} kg`}
          </strong>
        </div>
        <div className="rounded-2xl border border-card-border bg-card p-4 shadow-sm text-center">
          <span className="text-[10px] text-muted block uppercase font-bold">Active Phase Target</span>
          <strong className="text-xl font-heading font-black text-foreground mt-0.5 block">{assessment.goalWeight} kg</strong>
        </div>
      </div>

      {/* 2x3 Charts Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        
        {/* Chart 1: Weight Progress */}
        <div className="rounded-2xl border border-card-border bg-card p-5 shadow-sm space-y-3 flex flex-col justify-between">
          <div>
            <h4 className="font-heading font-bold text-foreground flex items-center gap-2 border-b border-card-border pb-3 text-sm">
              <Scale className="h-4.5 w-4.5 text-emerald-500" />
              Weight Curve & Target (kg)
            </h4>
          </div>
          <div className="h-56 w-full relative">
            <Line 
              data={getLineDataWithGoal(
                'Weight (kg)', 
                weightDataVal, 
                '#22c55e', 
                'rgba(34, 197, 94, 0.05)',
                assessment.goalWeight,
                'Goal Weight'
              ) as any} 
              options={commonOptions(
                Math.min(assessment.goalWeight, ...weightDataVal) - 1, 
                Math.max(assessment.weight, ...weightDataVal) + 1
              ) as any} 
            />
          </div>
        </div>

        {/* Chart 2: BMI Progress */}
        <div className="rounded-2xl border border-card-border bg-card p-5 shadow-sm space-y-3 flex flex-col justify-between">
          <div>
            <h4 className="font-heading font-bold text-foreground flex items-center gap-2 border-b border-card-border pb-3 text-sm">
              <Activity className="h-4.5 w-4.5 text-sky-500" />
              BMI Index Reduction
            </h4>
          </div>
          <div className="h-56 w-full relative">
            <Line 
              data={getLineDataNoGoal('BMI Score', bmiDataVal, '#38bdf8', 'rgba(56, 189, 248, 0.05)') as any} 
              options={commonOptions(Math.min(...bmiDataVal) - 0.5, Math.max(...bmiDataVal) + 0.5) as any} 
            />
          </div>
        </div>

        {/* Chart 3: Calorie Intake vs Deficit limit */}
        <div className="rounded-2xl border border-card-border bg-card p-5 shadow-sm space-y-3 flex flex-col justify-between">
          <div>
            <h4 className="font-heading font-bold text-foreground flex items-center gap-2 border-b border-card-border pb-3 text-sm">
              <Utensils className="h-4.5 w-4.5 text-amber-500" />
              Calorie Intake vs Deficit Target (kcal)
            </h4>
          </div>
          <div className="h-56 w-full relative">
            <Bar 
              data={getBarData(
                'Intake', 
                caloriesDataVal, 
                'rgba(245, 158, 11, 0.75)', 
                calculations.recommendedCalories,
                'Calorie Limit'
              ) as any} 
              options={commonOptions(0, Math.max(...caloriesDataVal, calculations.recommendedCalories) + 300) as any} 
            />
          </div>
        </div>

        {/* Chart 4: Daily Step Tallies vs Target Goal */}
        <div className="rounded-2xl border border-card-border bg-card p-5 shadow-sm space-y-3 flex flex-col justify-between">
          <div>
            <h4 className="font-heading font-bold text-foreground flex items-center gap-2 border-b border-card-border pb-3 text-sm">
              <Footprints className="h-4.5 w-4.5 text-blue-500" />
              Daily Step Tallies vs Target Goal
            </h4>
          </div>
          <div className="h-56 w-full relative">
            <Bar 
              data={getBarData('Steps', stepsDataVal, 'rgba(59, 130, 246, 0.75)', 10000, 'Step Goal') as any} 
              options={commonOptions(0, 13000) as any} 
            />
          </div>
        </div>

        {/* Chart 5: Hydration Logging vs Target */}
        <div className="rounded-2xl border border-card-border bg-card p-5 shadow-sm space-y-3 flex flex-col justify-between">
          <div>
            <h4 className="font-heading font-bold text-foreground flex items-center gap-2 border-b border-card-border pb-3 text-sm">
              <Droplet className="h-4.5 w-4.5 text-teal-500" />
              Hydration Intake vs Target Goal (ml)
            </h4>
          </div>
          <div className="h-56 w-full relative">
            <Bar 
              data={getBarData(
                'Water logged', 
                waterDataVal, 
                'rgba(20, 184, 166, 0.75)', 
                calculations.recommendedWater * 1000,
                'Water Goal'
              ) as any} 
              options={commonOptions(0, Math.max(...waterDataVal, calculations.recommendedWater * 1000) + 500) as any} 
            />
          </div>
        </div>

        {/* Chart 6: Active Workout Burn */}
        <div className="rounded-2xl border border-card-border bg-card p-5 shadow-sm space-y-3 flex flex-col justify-between">
          <div>
            <h4 className="font-heading font-bold text-foreground flex items-center gap-2 border-b border-card-border pb-3 text-sm">
              <Zap className="h-4.5 w-4.5 text-rose-500" />
              Active Burn vs Target Goal (kcal)
            </h4>
          </div>
          <div className="h-56 w-full relative">
            <Line 
              data={getLineDataWithGoal(
                'Burn (kcal)', 
                activeBurnDataVal, 
                '#f43f5e', 
                'rgba(244, 63, 94, 0.05)',
                350,
                'Active Goal'
              ) as any} 
              options={commonOptions(0, Math.max(...activeBurnDataVal, 350) + 100) as any} 
            />
          </div>
        </div>

      </div>

      {/* Goal Achievement Badges */}
      <div className="rounded-2xl border border-card-border bg-card p-6 shadow-sm space-y-4">
        <h4 className="font-heading font-bold text-foreground flex items-center gap-2 border-b border-card-border pb-3 text-sm">
          <Award className="h-4.5 w-4.5 text-accent" />
          Goal Achievement Badges
        </h4>
        
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {[
            { id: 'profile_completed', label: 'Profile Completed', desc: 'Fitness assessment form filled out', icon: '👤' },
            { id: 'hydration_champion', label: 'Hydration Champion', desc: 'Reached daily water goal target', icon: '💧' },
            { id: 'step_conqueror', label: 'Step Conqueror', desc: 'Walked 10,000+ steps in a single day', icon: '👣' },
            { id: 'calorie_shredder', label: 'Calorie Shredder', desc: 'Burned 300+ kcal in active workouts', icon: '🔥' }
          ].map((badge) => {
            const isUnlocked = unlockedBadges.includes(badge.id);
            return (
              <div 
                key={badge.id}
                className={`rounded-xl border p-4 text-center space-y-2 flex flex-col items-center justify-center transition-all ${
                  isUnlocked 
                    ? 'border-accent bg-accent/5 opacity-100 scale-100 shadow-sm' 
                    : 'border-card-border bg-background/50 opacity-45 grayscale'
                }`}
              >
                <div className="text-3xl">{badge.icon}</div>
                <div>
                  <strong className="text-[11px] font-heading font-bold text-foreground block leading-tight">{badge.label}</strong>
                  <span className="text-[9px] text-muted block mt-0.5 leading-tight">{badge.desc}</span>
                </div>
                <span className={`text-[8px] font-bold uppercase rounded px-1.5 py-0.5 border ${
                  isUnlocked 
                    ? 'bg-accent/15 text-accent border-accent/20' 
                    : 'bg-foreground/5 text-muted border-card-border'
                }`}>
                  {isUnlocked ? 'Unlocked' : 'Locked'}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Info Card */}
      <div className="rounded-2xl border border-card-border bg-card p-4 shadow-sm flex items-start gap-3 bg-accent/5">
        <Info className="h-5 w-5 text-accent shrink-0 mt-0.5" />
        <div className="text-xs text-muted leading-relaxed">
          <strong>Interactive Visualizer:</strong> Switch the toggle at the top to display 7-day daily summaries or a 12-week weight progression history. Chart scales automatically calibrate to match the weight metrics and nutrition parameters saved in your health assessment profile.
        </div>
      </div>

    </div>
  );
}

