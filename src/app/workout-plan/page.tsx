'use client';

import React, { useState } from 'react';
import { useHealth } from '@/context/HealthContext';
import { 
  Flame, 
  Dumbbell, 
  Clock, 
  Sparkles, 
  HelpCircle,
  TrendingUp,
  Compass,
  CheckCircle2,
  ChevronDown
} from 'lucide-react';

interface WorkoutExercise {
  name: string;
  duration: string;
  description: string;
}

interface RoutineDetails {
  title: string;
  duration: number; // minutes
  caloriesBurn: number;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  exercises: WorkoutExercise[];
}

export default function WorkoutPlanPage() {
  const { assessment, logWorkout } = useHealth();
  const [activeTab, setActiveTab] = useState<'beginner' | 'intermediate' | 'advanced'>('intermediate');

  const routines: Record<string, RoutineDetails> = {
    beginner: {
      title: "Beginner Conditioning",
      duration: 30,
      caloriesBurn: 250,
      difficulty: "Easy",
      exercises: [
        { name: "Jumping Jacks", duration: "3 sets x 45 seconds", description: "Standard cardio warm-up. Clap overhead, landing lightly on the balls of your feet." },
        { name: "Bodyweight Squats", duration: "3 sets x 15 reps", description: "Lower hips back and down. Keep chest elevated, heels flat on the floor." },
        { name: "Standard Push-Ups", duration: "3 sets x 10 reps", description: "Core rigid. Drop chest to floor, press away. Perform on knees if needed." },
        { name: "Power Walking", duration: "10 minutes active pace", description: "Brisk pace around your garden or local courtyard to keep heart rate elevated." }
      ]
    },
    intermediate: {
      title: "Intermediate Burner",
      duration: 45,
      caloriesBurn: 450,
      difficulty: "Medium",
      exercises: [
        { name: "Alternating Lunges", duration: "3 sets x 15 reps per leg", description: "Step forward, lower rear knee to 1 inch above floor. Keep front shin vertical." },
        { name: "Mountain Climbers", duration: "3 sets x 45 seconds", description: "Hold push-up stance. Alternately drive knees towards chest at rapid tempo." },
        { name: "Burpees", duration: "3 sets x 10 reps", description: "Drop into plank, touch chest to floor, jump feet in, explode into vertical jump." },
        { name: "Home HIIT Block", duration: "12 minutes active intervals", description: "Perform high-knees and shadow-boxing rounds: 40s active, 20s recovery rest." }
      ]
    },
    advanced: {
      title: "Advanced Shred Circuit",
      duration: 60,
      caloriesBurn: 650,
      difficulty: "Hard",
      exercises: [
        { name: "Full Body Circuit", duration: "4 rounds x 12 reps per move", description: "Advanced compound movements: jump squats, decline pushups, tuck jumps." },
        { name: "Intense HIIT Block", duration: "15 minutes non-stop tempo", description: "Burpees, mountain climbers, and shadow jump-rope intervals. Rest is minimal." },
        { name: "Core Conditioning", duration: "10 minutes core routine", description: "Rigid plank shoulder taps, bicycle crunches, leg raises, and hollow holds." },
        { name: "Cardio Blast", duration: "10 minutes high heart-rate", description: "Speed high-knees, lateral skater hops, and vertical bounds. Peak fat burn." }
      ]
    }
  };

  const currentRoutine = routines[activeTab] || routines['intermediate'];

  const handleCompleteWorkout = () => {
    logWorkout(currentRoutine.caloriesBurn);
    alert(`Awesome job, ${assessment.name}! You've logged your "${activeTab.toUpperCase()}" session and burned ${currentRoutine.caloriesBurn} kcal! Check your water & streak assistant to see the update.`);
  };

  const getDifficultyColor = (diff: string) => {
    if (diff === 'Easy') return 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20';
    if (diff === 'Medium') return 'text-amber-500 bg-amber-500/10 border-amber-500/20';
    return 'text-rose-500 bg-rose-500/10 border-rose-500/20';
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-6 animate-fade-in-up">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <span className="text-[10px] font-bold text-accent uppercase tracking-wider block">Home Workout Schedules</span>
          <h1 className="font-heading text-3xl font-black text-foreground mt-0.5">Workout Plan Generator</h1>
        </div>

        {/* Level Selectors */}
        <div className="flex bg-background border border-card-border rounded-xl p-1 shrink-0">
          {(['beginner', 'intermediate', 'advanced'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`rounded-lg px-4 py-2 text-xs font-semibold cursor-pointer transition-all capitalize ${
                activeTab === tab
                  ? 'bg-accent text-white font-bold'
                  : 'text-muted hover:text-foreground'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Routine details summary */}
      <div className="rounded-2xl border border-card-border bg-card p-5 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent">
            <Flame className="h-5 w-5 text-accent animate-pulse" />
          </div>
          <div>
            <span className="text-[10px] text-muted block uppercase">Selected Routine Details</span>
            <div className="text-sm font-heading font-black text-foreground flex items-center gap-2">
              <span>{currentRoutine.title}</span>
              <span className={`rounded-full px-2 py-0.5 text-[9px] font-bold border ${getDifficultyColor(currentRoutine.difficulty)}`}>
                {currentRoutine.difficulty}
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4 text-xs border-t sm:border-t-0 sm:border-l border-card-border pt-3 sm:pt-0 sm:pl-6 w-full sm:w-auto">
          <div>
            <span className="text-muted block text-[10px] uppercase">Time Duration</span>
            <strong className="text-foreground text-sm font-heading">{currentRoutine.duration} minutes</strong>
          </div>
          <div>
            <span className="text-muted block text-[10px] uppercase">Calories Burn</span>
            <strong className="text-accent text-sm font-heading">{currentRoutine.caloriesBurn} kcal</strong>
          </div>
        </div>
      </div>

      {/* Exercises list */}
      <div className="space-y-4">
        {currentRoutine.exercises.map((ex, idx) => (
          <div 
            key={idx}
            className="rounded-2xl border border-card-border bg-card p-5 shadow-sm flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 hover:border-accent/30 transition-colors"
          >
            <div className="flex items-start gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-background border border-card-border font-heading font-black text-sm text-foreground">
                {idx + 1}
              </div>

              <div className="space-y-1 max-w-xl">
                <strong className="text-sm font-heading font-extrabold text-foreground">{ex.name}</strong>
                <p className="text-xs text-muted leading-relaxed">{ex.description}</p>
              </div>
            </div>

            <div className="flex items-center gap-2.5 sm:shrink-0 text-xs font-semibold">
              <span className="flex items-center gap-1 text-muted border border-card-border rounded-lg px-2.5 py-1">
                <Clock className="h-3.5 w-3.5 text-accent" />
                {ex.duration}
              </span>
            </div>
          </div>
        ))}
      </div>

      {/* Actions Complete Button */}
      <div className="pt-2">
        <button
          onClick={handleCompleteWorkout}
          className="w-full flex h-12 items-center justify-center gap-2 rounded-xl bg-accent font-semibold text-white hover:bg-accent-hover transition-colors shadow-lg shadow-accent/10 cursor-pointer"
        >
          <CheckCircle2 className="h-4.5 w-4.5" /> Log Workout Completion (+{currentRoutine.caloriesBurn} kcal)
        </button>
      </div>

      {/* Guidelines Card */}
      <div className="rounded-2xl border border-card-border bg-card p-4 shadow-sm flex items-start gap-3 bg-accent/5">
        <Compass className="h-5 w-5 text-accent shrink-0 mt-0.5" />
        <div className="text-xs text-muted leading-relaxed">
          <strong>Aria's Workout Tip:</strong> Complete this full bodyweight circuit 3-4 times a week. 
          Rest for 30-45 seconds between exercises. Rest for 2 minutes between circuits. 
          Make sure to drink small sips of water during rest to keep hydrated.
        </div>
      </div>

    </div>
  );
}
