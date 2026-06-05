'use client';

import React, { useState, useEffect } from 'react';
import { useHealth } from '@/context/HealthContext';
import Link from 'next/link';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
  ChartOptions
} from 'chart.js';
import { 
  Scale, 
  Target, 
  Calendar, 
  TrendingDown, 
  Flame, 
  Info, 
  Footprints, 
  ArrowRight,
  TrendingUp,
  Sparkles
} from 'lucide-react';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

export default function WeightLossPlannerPage() {
  const { assessment, calculations } = useHealth();
  const [weeklyRate, setWeeklyRate] = useState<number>(0.5); // kg per week

  const currentWeight = assessment.weight;
  const targetWeight = assessment.goalWeight;
  const weightToLose = Math.max(0, currentWeight - targetWeight);

  // Calorie deficit calculation: 1kg fat is ~7700 calories
  const dailyDeficit = Math.round((weeklyRate * 7700) / 7);
  const plannerCalories = Math.max(1200, Math.round(calculations.tdee - dailyDeficit));
  
  const estimatedWeeks = weeklyRate > 0 ? Math.ceil(weightToLose / weeklyRate) : 0;
  const estimatedMonths = (estimatedWeeks / 4.3).toFixed(1);

  // Generate Week-by-Week target weights
  const timelineWeeksList = Array.from({ length: estimatedWeeks + 1 }, (_, i) => i);
  const projectionWeightData = timelineWeeksList.map(w => 
    Math.max(targetWeight, Math.round((currentWeight - (w * weeklyRate)) * 10) / 10)
  );

  // Monthly breakdown for table
  const monthlyBreakdown = [];
  let tempWeight = currentWeight;
  const monthsCount = Math.ceil(estimatedWeeks / 4);
  for (let m = 1; m <= monthsCount; m++) {
    tempWeight = Math.max(targetWeight, tempWeight - (weeklyRate * 4));
    monthlyBreakdown.push({
      monthName: `Month ${m}`,
      weightGoal: Math.round(tempWeight * 10) / 10,
      totalLost: Math.round((currentWeight - tempWeight) * 10) / 10
    });
  }

  // Chart config
  const chartData = {
    labels: timelineWeeksList.map(w => `Wk ${w}`),
    datasets: [
      {
        fill: true,
        label: 'Projected Weight (kg)',
        data: projectionWeightData,
        borderColor: '#22c55e',
        backgroundColor: 'rgba(34, 197, 94, 0.05)',
        borderWidth: 3,
        pointBackgroundColor: '#22c55e',
        pointBorderColor: '#ffffff',
        pointBorderWidth: 1.5,
        pointRadius: timelineWeeksList.length > 15 ? 2 : 4,
        tension: 0.2,
      },
      {
        label: 'Target Weight Goal',
        data: timelineWeeksList.map(() => targetWeight),
        borderColor: '#38bdf8',
        borderWidth: 1.5,
        borderDash: [5, 5],
        pointRadius: 0,
        fill: false,
      }
    ]
  };

  const chartOptions: ChartOptions<any> = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top' as const,
        labels: { font: { size: 10, family: 'var(--font-sans)', weight: '500' }, color: 'var(--muted)' }
      },
      tooltip: {
        backgroundColor: '#0f172a',
        padding: 8,
        titleFont: { size: 11, family: 'var(--font-heading)' },
        bodyFont: { size: 11, family: 'var(--font-sans)' }
      }
    },
    scales: {
      y: {
        grid: { color: 'rgba(148, 163, 184, 0.08)' },
        ticks: { font: { size: 10 }, color: 'var(--muted)' },
        min: targetWeight - 2,
        max: currentWeight + 2
      },
      x: {
        grid: { display: false },
        ticks: { font: { size: 10 }, color: 'var(--muted)' }
      }
    }
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-6 animate-fade-in-up">
      
      {/* Page Header */}
      <div>
        <span className="text-[10px] font-bold text-accent uppercase tracking-wider block">Home Weight Planner</span>
        <h1 className="font-heading text-3xl font-black text-foreground mt-0.5">Weight Loss Planner</h1>
        <p className="text-xs text-muted">Customize your pacing, view timelines, and track weight projection curves.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Config Controls */}
        <div className="lg:col-span-4 space-y-6">
          
          {/* Deficit Speed Controls */}
          <div className="material-card p-6 space-y-4">
            <h3 className="font-heading text-sm font-bold text-foreground border-b border-card-border pb-3 flex items-center gap-2">
              <Scale className="h-4.5 w-4.5 text-accent" />
              Weight Loss Intensity
            </h3>

            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs font-bold text-foreground mb-1">
                  <span>Weekly Pace Goal</span>
                  <span className="text-accent">{weeklyRate} kg / week</span>
                </div>
                <input
                  type="range"
                  min="0.25"
                  max="1.0"
                  step="0.05"
                  value={weeklyRate}
                  onChange={(e) => setWeeklyRate(parseFloat(e.target.value))}
                  className="w-full h-1.5 bg-card-border rounded-lg appearance-none cursor-pointer accent-accent"
                />
              </div>

              <div className="grid grid-cols-2 gap-3 pt-2 text-center text-xs">
                <div className="bg-background rounded-xl p-3 border border-card-border">
                  <span className="text-[9px] text-muted block uppercase font-bold">Daily Deficit</span>
                  <strong className="text-foreground text-sm font-heading">{dailyDeficit} kcal</strong>
                </div>
                <div className="bg-background rounded-xl p-3 border border-card-border">
                  <span className="text-[9px] text-muted block uppercase font-bold">Pacer Calories</span>
                  <strong className="text-accent text-sm font-heading">{plannerCalories} kcal</strong>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Metrics Dashboard */}
          <div className="material-card p-6 space-y-4">
            <h3 className="font-heading text-sm font-bold text-foreground border-b border-card-border pb-3 flex items-center gap-2">
              <Target className="h-4.5 w-4.5 text-accent" />
              Projection Outcomes
            </h3>

            <div className="space-y-3.5 text-xs">
              <div className="flex justify-between items-center py-1">
                <span className="text-muted">Current Weight:</span>
                <span className="font-bold text-foreground">{currentWeight} kg</span>
              </div>
              <div className="flex justify-between items-center py-1 border-t border-card-border">
                <span className="text-muted">Target Goal Weight:</span>
                <span className="font-bold text-foreground">{targetWeight} kg</span>
              </div>
              <div className="flex justify-between items-center py-1 border-t border-card-border">
                <span className="text-muted">Net Weight to Lose:</span>
                <span className="font-bold text-accent">{weightToLose} kg</span>
              </div>
              <div className="flex justify-between items-center py-1 border-t border-card-border">
                <span className="text-muted">Estimated Duration:</span>
                <span className="font-bold text-amber-500">{estimatedWeeks} weeks ({estimatedMonths} months)</span>
              </div>
            </div>
          </div>

          {/* Featured Link to Step Calculator */}
          <div className="material-card border-sky-400/30 p-5 bg-sky-500/5 space-y-3">
            <div className="flex items-center gap-2">
              <Footprints className="h-5 w-5 text-sky-400" />
              <strong className="text-xs font-bold text-foreground">Step Estimator Tool</strong>
            </div>
            <p className="text-[10px] text-muted leading-relaxed">
              Achieving steps helps you burn 350-450 extra calories a day, allowing you to hit your weekly {weeklyRate}kg weight-loss goal easily.
            </p>
            <Link 
              href="/step-calculator" 
              className="inline-flex items-center gap-1 text-[10px] font-bold text-accent hover:text-accent-hover transition-colors group"
            >
              Configure Daily Steps Goal
              <ArrowRight className="h-3.5 w-3.5 transform group-hover:translate-x-0.5 transition-transform" />
            </Link>
          </div>

        </div>

        {/* Right Column: Projection Charts & Timelines */}
        <div className="lg:col-span-8 space-y-6">
          
          {/* Weight projection chart */}
          <div className="material-card p-6">
            <h3 className="font-heading text-sm font-bold text-foreground border-b border-card-border pb-3 mb-4 flex items-center gap-2">
              <TrendingDown className="h-4.5 w-4.5 text-accent" />
              Projected Weight Reduction Curve
            </h3>

            <div className="h-64 sm:h-80 w-full relative">
              <Line data={chartData} options={chartOptions} />
            </div>
          </div>

          {/* Progress Timeline & Expected Monthly Milestones */}
          <div className="material-card p-6">
            <h3 className="font-heading text-sm font-bold text-foreground border-b border-card-border pb-3 mb-6 flex items-center gap-2">
              <Calendar className="h-4.5 w-4.5 text-accent" />
              Visual Milestone Timeline
            </h3>

            <div className="relative border-l-2 border-accent-light dark:border-accent-light/20 ml-3.5 space-y-8 pb-1">
              
              {/* Milestone 1: Start */}
              <div className="relative pl-6">
                <span className="absolute -left-1.5 top-1 flex h-3 w-3 rounded-full bg-accent" />
                <div className="space-y-0.5">
                  <span className="text-[9px] uppercase font-bold text-muted block">Week 0 (Start)</span>
                  <strong className="text-xs font-heading font-bold text-foreground block">Current Weight: {currentWeight} kg</strong>
                  <span className="text-[10px] text-muted block">Your initial starting weight is loaded from your health profile.</span>
                </div>
              </div>

              {/* Monthly breakdown */}
              {monthlyBreakdown.map((item, idx) => (
                <div key={idx} className="relative pl-6">
                  <span className="absolute -left-1.5 top-1 flex h-3 w-3 rounded-full bg-sky-400" />
                  <div className="space-y-0.5">
                    <span className="text-[9px] uppercase font-bold text-muted block">Week {(idx + 1) * 4} ({item.monthName})</span>
                    <strong className="text-xs font-heading font-bold text-foreground block">Target Weight: {item.weightGoal} kg</strong>
                    <span className="text-[10px] text-muted block">Cumulative target loss of <strong className="text-accent font-sans">-{item.totalLost} kg</strong>.</span>
                  </div>
                </div>
              ))}

              {/* Milestone Final: Completion */}
              <div className="relative pl-6">
                <span className="absolute -left-1.5 top-1 flex h-3 w-3 rounded-full bg-amber-500" />
                <div className="space-y-0.5">
                  <span className="text-[9px] uppercase font-bold text-muted block">Week {estimatedWeeks} (Completion)</span>
                  <strong className="text-xs font-heading font-bold text-foreground block">Goal Weight Reached: {targetWeight} kg</strong>
                  <span className="text-[10px] text-muted block">Estimated journey time is <strong className="text-amber-500 font-sans">{estimatedWeeks} weeks</strong>. Good luck!</span>
                </div>
              </div>

            </div>
          </div>

          {/* Info Banner */}
          <div className="rounded-2xl border border-card-border bg-card p-4 shadow-sm flex items-start gap-3 bg-accent/5">
            <Info className="h-5 w-5 text-accent shrink-0 mt-0.5" />
            <div className="text-xs text-muted leading-relaxed">
              <strong>Why pacing matters:</strong> High deficits (&gt; 1kg / week) are hard to sustain and may trigger muscle breakdown. A pacing of 0.5kg to 0.75kg per week is clinical gold standard for safe, lasting home transformations.
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
