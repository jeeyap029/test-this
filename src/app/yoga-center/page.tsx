'use client';

import React, { useState, useEffect } from 'react';
import { useHealth } from '@/context/HealthContext';
import { 
  Sparkles, 
  Clock, 
  Activity, 
  Heart, 
  Play, 
  Pause, 
  SkipForward, 
  X, 
  CheckCircle,
  Award,
  ChevronRight,
  Info
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface YogaPose {
  name: string;
  sanskrit: string;
  duration: number; // seconds
  description: string;
  benefits: string;
}

interface YogaRoutine {
  title: string;
  subtitle: string;
  durationMin: number;
  caloriesBurn: number;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  description: string;
  image: string;
  poses: YogaPose[];
}

export default function YogaCenterPage() {
  const { logWorkout } = useHealth();
  const [activeTab, setActiveTab] = useState<'beginner' | 'weightloss' | 'stress'>('beginner');
  
  // Timer States
  const [activeRoutine, setActiveRoutine] = useState<YogaRoutine | null>(null);
  const [currentPoseIdx, setCurrentPoseIdx] = useState<number>(0);
  const [timeLeft, setTimeLeft] = useState<number>(0);
  const [isTimerRunning, setIsTimerRunning] = useState<boolean>(false);
  const [isSessionFinished, setIsSessionFinished] = useState<boolean>(false);

  const routines: Record<'beginner' | 'weightloss' | 'stress', YogaRoutine> = {
    beginner: {
      title: "Beginner Yoga Foundations",
      subtitle: "Build posture, basic alignment, and flex joint health.",
      durationMin: 15,
      caloriesBurn: 120,
      difficulty: "Easy",
      description: "Perfect for absolute beginners. These gentle, static postures lay the physical foundation for home practice, focusing on breath control and mild stretches.",
      image: "https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?q=80&w=800&auto=format&fit=crop",
      poses: [
        {
          name: "Mountain Pose",
          sanskrit: "Tadasana",
          duration: 30,
          description: "Stand tall with feet together, shoulders relaxed, weight distributed evenly. Ground your feet and reach active finger tips down.",
          benefits: "Improves overall body posture, strengthens thigh alignment, abdomen muscles, and arches of the feet."
        },
        {
          name: "Child's Pose",
          sanskrit: "Balasana",
          duration: 45,
          description: "Kneel, sit back on your heels, bend forward and rest your forehead on the floor, laying your torso down between your thighs. Extend arms forward.",
          benefits: "Gently stretches the hips, thighs, and ankles. Calms the brain and helps relieve physical stress and fatigue."
        },
        {
          name: "Cat-Cow Stretch",
          sanskrit: "Marjaryasana-Bitilasana",
          duration: 45,
          description: "Start on all fours. Inhale to arch back, lifting tailbone and chest (Cow). Exhale to round spine, pulling chin to chest (Cat).",
          benefits: "Stretches the back torso, neck, and spine. Massages the abdominal organs and promotes fluid hip mobility."
        }
      ]
    },
    weightloss: {
      title: "Weight Loss Yoga Flow",
      subtitle: "Activate your core, raise metabolic burn, and build power.",
      durationMin: 20,
      caloriesBurn: 200,
      difficulty: "Medium",
      description: "A dynamic and metabolic-focused sequence. These active poses engage multiple muscle groups, raise core heat, and speed up fat reduction.",
      image: "https://images.unsplash.com/photo-1506126613408-eca07ce68773?q=80&w=800&auto=format&fit=crop",
      poses: [
        {
          name: "Surya Namaskar",
          sanskrit: "Sun Salutation",
          duration: 60,
          description: "A continuous flow of 12 linked poses. Move through prayer pose, raised arms, standing forward fold, lunge, plank, cobras, and down-dog.",
          benefits: "Provides a full-body active cardio burn. Tones muscles, speeds circulation, and stimulates endocrine health."
        },
        {
          name: "Boat Pose",
          sanskrit: "Navasana",
          duration: 30,
          description: "Sit on the floor, bend knees, lift feet, and balance on sitting bones. Extend arms parallel to floor, straightening legs into a V-shape if possible.",
          benefits: "Strongly engages the deep abdominal core, hip flexors, and spine. Stimulates kidneys and thyroid gland."
        },
        {
          name: "Warrior Pose",
          sanskrit: "Virabhadrasana",
          duration: 45,
          description: "Step one leg back, bend front knee to 90 degrees. Lift arms overhead or press them wide. Focus gaze active past front hand.",
          benefits: "Strengthens shoulders, arms, legs, and ankles. Stretches chest, lungs, and groin. Builds physical stamina."
        }
      ]
    },
    stress: {
      title: "Stress Relief & Restoration",
      subtitle: "Soften mental tension, open tight muscles, and relax deep.",
      durationMin: 15,
      caloriesBurn: 100,
      difficulty: "Easy",
      description: "Designed to activate the parasympathetic nervous system. Melt daily stress and lower cortisol levels with restorative stretching and quiet breathing.",
      image: "https://images.unsplash.com/photo-1588286840104-8957b019727f?q=80&w=800&auto=format&fit=crop",
      poses: [
        {
          name: "Cobra Pose",
          sanskrit: "Bhujangasana",
          duration: 45,
          description: "Lie face down, hands under shoulders. Inhale and gently press hips down while lifting chest forward and up. Keep elbows bent and close to ribs.",
          benefits: "Stretches chest and lungs. Relieves tightness in back muscles and reduces fatigue and mental stress."
        },
        {
          name: "Butterfly Pose",
          sanskrit: "Baddha Konasana",
          duration: 45,
          description: "Sit erect, bend knees and bring soles of feet together. Hold feet with hands, and gently bounce knees towards floor like butterfly wings.",
          benefits: "Deeply opens hips, inner thighs, and groin. Alleviates stress and fatigue, and improves blood flow to pelvis."
        },
        {
          name: "Corpse Pose",
          sanskrit: "Shavasana",
          duration: 90,
          description: "Lie flat on your back, feet comfortable apart. Arms rest beside your torso, palms facing up. Close eyes, breathe deep, relax every muscle.",
          benefits: "Reduces heart rate and blood pressure. Calms the central nervous system, relieving anxiety and promoting deep sleep."
        }
      ]
    }
  };

  const currentRoutine = routines[activeTab];

  // Active Timer Effect
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    
    if (isTimerRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    } else if (isTimerRunning && timeLeft === 0) {
      // Move to next pose
      if (currentPoseIdx < currentRoutine.poses.length - 1) {
        setCurrentPoseIdx(prev => prev + 1);
        setTimeLeft(currentRoutine.poses[currentPoseIdx + 1].duration);
      } else {
        // Routine completed!
        handleRoutineComplete();
      }
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isTimerRunning, timeLeft, currentPoseIdx, currentRoutine]);

  const handleStartRoutine = (routine: YogaRoutine) => {
    setActiveRoutine(routine);
    setCurrentPoseIdx(0);
    setTimeLeft(routine.poses[0].duration);
    setIsTimerRunning(true);
    setIsSessionFinished(false);
  };

  const handlePauseToggle = () => {
    setIsTimerRunning(prev => !prev);
  };

  const handleSkipPose = () => {
    if (currentPoseIdx < currentRoutine.poses.length - 1) {
      setCurrentPoseIdx(prev => prev + 1);
      setTimeLeft(currentRoutine.poses[currentPoseIdx + 1].duration);
    } else {
      handleRoutineComplete();
    }
  };

  const handleRoutineComplete = () => {
    setIsTimerRunning(false);
    setIsSessionFinished(true);
    logWorkout(currentRoutine.caloriesBurn);
    
    // Shoot confetti for celebration
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 }
    });
  };

  const handleCloseTimer = () => {
    setActiveRoutine(null);
    setIsTimerRunning(false);
    setIsSessionFinished(false);
  };

  const getDifficultyColor = (diff: string) => {
    if (diff === 'Easy') return 'text-emerald-500 bg-emerald-500/10 border-emerald-500/20';
    if (diff === 'Medium') return 'text-amber-500 bg-amber-500/10 border-amber-500/20';
    return 'text-rose-500 bg-rose-500/10 border-rose-500/20';
  };

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-10 animate-fade-in-up">
      
      {/* Title */}
      <div className="text-center max-w-3xl mx-auto space-y-2">
        <span className="inline-flex items-center gap-1 rounded-full bg-accent/10 border border-accent/20 px-3 py-1 text-xs font-bold text-accent">
          <Sparkles className="h-3.5 w-3.5 animate-pulse" />
          Home Yoga Sanctuary
        </span>
        <h1 className="font-heading text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl">
          Yoga Practice Center
        </h1>
        <p className="text-xs sm:text-sm text-muted max-w-xl mx-auto leading-relaxed">
          Unlock flexibility, strength, and mental calmness from home. Choose a routine matching your fitness goals and practice along with our interactive timer.
        </p>
      </div>

      {/* Routine Tabs Header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b border-card-border pb-5">
        <div className="flex bg-background border border-card-border rounded-xl p-1 shrink-0 w-full md:w-auto">
          {(['beginner', 'weightloss', 'stress'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 md:flex-none rounded-lg px-5 py-2.5 text-xs font-bold cursor-pointer transition-all capitalize ${
                activeTab === tab
                  ? 'bg-accent text-white font-extrabold shadow-sm'
                  : 'text-muted hover:text-foreground'
              }`}
            >
              {tab === 'beginner' ? 'Beginner Yoga' : tab === 'weightloss' ? 'Weight Loss Yoga' : 'Stress Relief Yoga'}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3 text-xs">
          <span className="text-muted">Difficulty:</span>
          <span className={`rounded-full px-2.5 py-0.5 font-bold border ${getDifficultyColor(currentRoutine.difficulty)}`}>
            {currentRoutine.difficulty}
          </span>
          <span className="text-muted border-l border-card-border pl-3">Duration:</span>
          <strong className="text-foreground">{currentRoutine.durationMin} Mins</strong>
          <span className="text-muted border-l border-card-border pl-3">Metabolic Burn:</span>
          <strong className="text-accent">{currentRoutine.caloriesBurn} kcal</strong>
        </div>
      </div>

      {/* Routine Detail Deck */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column (col-span-4): Graphic Cover and Details */}
        <div className="lg:col-span-4 space-y-6">
          <div 
            className="rounded-3xl h-64 sm:h-80 w-full relative overflow-hidden bg-cover bg-center border border-card-border image-overlay shadow-md"
            style={{ backgroundImage: `url(${currentRoutine.image})` }}
          >
            <div className="image-overlay-content p-6 h-full flex flex-col justify-end">
              <span className="rounded bg-accent px-2 py-0.5 text-[9px] font-bold text-white uppercase w-fit">
                {currentRoutine.difficulty} Routine
              </span>
              <h4 className="font-heading text-xl font-bold text-white mt-1.5">{currentRoutine.title}</h4>
              <p className="text-[10px] text-slate-200 mt-1 leading-relaxed">
                {currentRoutine.subtitle}
              </p>
            </div>
          </div>

          <div className="material-card p-5 space-y-4">
            <h4 className="font-heading text-sm font-bold text-foreground flex items-center gap-2">
              <Info className="h-4.5 w-4.5 text-accent" />
              About This Sequence
            </h4>
            <p className="text-xs text-muted leading-relaxed">
              {currentRoutine.description}
            </p>
            <button
              onClick={() => handleStartRoutine(currentRoutine)}
              className="w-full flex h-11 items-center justify-center gap-2 rounded-xl bg-accent font-semibold text-white hover:bg-accent-hover transition-all shadow-md shadow-accent/15 cursor-pointer text-xs"
            >
              <Play className="h-4 w-4 fill-white" /> Start Practice Session (+{currentRoutine.caloriesBurn} kcal)
            </button>
          </div>
        </div>

        {/* Right Column (col-span-8): Pose List cards */}
        <div className="lg:col-span-8 space-y-4">
          <h3 className="font-heading text-sm font-extrabold text-foreground tracking-wider uppercase text-[10px]">
            Pose Sequence ({currentRoutine.poses.length} postures)
          </h3>
          
          {currentRoutine.poses.map((pose, idx) => (
            <div 
              key={idx}
              className="rounded-2xl border border-card-border bg-card p-5 shadow-sm hover:border-accent/30 transition-all flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
            >
              <div className="flex items-start gap-4">
                {/* Index badge */}
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-background border border-card-border font-heading font-black text-sm text-foreground shadow-sm">
                  {idx + 1}
                </div>

                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <strong className="text-sm font-heading font-extrabold text-foreground">{pose.name}</strong>
                    <span className="text-[10px] text-muted italic font-medium">({pose.sanskrit})</span>
                  </div>
                  <p className="text-[11px] text-muted leading-relaxed">{pose.description}</p>
                  <p className="text-[10px] text-accent font-semibold leading-relaxed pt-1 flex items-center gap-1">
                    <Heart className="h-3 w-3 fill-accent" /> Benefits: {pose.benefits}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1.5 sm:shrink-0 text-xs font-bold text-muted border border-card-border rounded-lg px-2.5 py-1.5 bg-background shadow-xs">
                <Clock className="h-3.5 w-3.5 text-accent" />
                {pose.duration}s
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Modal Interactive Timer overlay */}
      {activeRoutine && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-md p-4 animate-fade-in-up">
          <div className="w-full max-w-lg rounded-3xl border border-card-border bg-card p-6 sm:p-8 shadow-2xl space-y-6 relative overflow-hidden">
            
            {/* Top Close Button */}
            <button
              onClick={handleCloseTimer}
              className="absolute top-4 right-4 flex h-8 w-8 items-center justify-center rounded-full border border-card-border bg-card text-muted hover:text-foreground transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>

            {/* Session Finished Screen */}
            {isSessionFinished ? (
              <div className="text-center py-6 space-y-6">
                <div className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-accent/25 text-accent animate-bounce">
                  <Award className="h-9 w-9" />
                </div>
                <div className="space-y-2">
                  <h3 className="font-heading text-2xl font-black text-foreground">Namaste! Routine Complete</h3>
                  <p className="text-xs text-muted max-w-sm mx-auto leading-relaxed">
                    Splendid job! You completed the **{activeRoutine.title}** routine. You've earned **+{activeRoutine.caloriesBurn} kcal** and logged active workout completion metrics in your tracker dashboard.
                  </p>
                </div>
                
                <div className="border border-card-border rounded-xl p-4 bg-background max-w-sm mx-auto text-xs grid grid-cols-2 gap-4">
                  <div>
                    <span className="text-muted block text-[9px] uppercase font-bold">Session Burn</span>
                    <strong className="text-accent text-sm font-heading font-black">{activeRoutine.caloriesBurn} kcal</strong>
                  </div>
                  <div>
                    <span className="text-muted block text-[9px] uppercase font-bold">Total Poses</span>
                    <strong className="text-foreground text-sm font-heading font-black">{activeRoutine.poses.length} Postures</strong>
                  </div>
                </div>

                <button
                  onClick={handleCloseTimer}
                  className="w-full h-11 rounded-xl bg-accent font-semibold text-white hover:bg-accent-hover transition-colors cursor-pointer text-xs"
                >
                  Return to Yoga Center
                </button>
              </div>
            ) : (
              // Active practice screen
              <div className="space-y-6">
                
                {/* Header routine detail */}
                <div className="text-center">
                  <span className="text-[9px] font-bold text-accent uppercase tracking-widest block">{activeRoutine.title}</span>
                  <span className="text-[10px] text-muted block mt-0.5">Pose {currentPoseIdx + 1} of {activeRoutine.poses.length}</span>
                </div>

                {/* Main Pose detail display */}
                <div className="bg-background rounded-2xl border border-card-border p-5 text-center space-y-3 shadow-xs">
                  <h2 className="font-heading text-xl font-black text-foreground">{activeRoutine.poses[currentPoseIdx].name}</h2>
                  <span className="text-xs text-accent italic font-semibold font-heading">({activeRoutine.poses[currentPoseIdx].sanskrit})</span>
                  <p className="text-xs text-muted leading-relaxed max-w-sm mx-auto">
                    {activeRoutine.poses[currentPoseIdx].description}
                  </p>
                </div>

                {/* Interactive Ring timer */}
                <div className="flex flex-col items-center justify-center space-y-3">
                  <div className="relative flex h-36 w-36 items-center justify-center">
                    
                    {/* SVG Progress Circle */}
                    <svg className="absolute h-full w-full -rotate-90">
                      <circle
                        cx="72"
                        cy="72"
                        r="52"
                        className="stroke-card-border"
                        strokeWidth="8"
                        fill="transparent"
                      />
                      <circle
                        cx="72"
                        cy="72"
                        r="52"
                        className="stroke-accent transition-all duration-1000 ease-linear"
                        strokeWidth="8"
                        strokeDasharray={2 * Math.PI * 52}
                        strokeDashoffset={2 * Math.PI * 52 - (timeLeft / activeRoutine.poses[currentPoseIdx].duration) * (2 * Math.PI * 52)}
                        strokeLinecap="round"
                        fill="transparent"
                      />
                    </svg>

                    <div className="text-center">
                      <span className="font-heading text-4xl font-black text-foreground block tracking-tight">
                        {timeLeft}
                      </span>
                      <span className="text-[8px] uppercase font-bold text-muted block mt-0.5">
                        seconds left
                      </span>
                    </div>
                  </div>

                  {/* Play controls */}
                  <div className="flex items-center gap-3 pt-3">
                    <button
                      onClick={handlePauseToggle}
                      className="flex h-11 w-11 items-center justify-center rounded-full bg-foreground text-background shadow-md hover:scale-105 transition-transform cursor-pointer"
                      title={isTimerRunning ? "Pause" : "Play"}
                    >
                      {isTimerRunning ? <Pause className="h-5 w-5 fill-background" /> : <Play className="h-5 w-5 fill-background ml-0.5" />}
                    </button>
                    
                    <button
                      onClick={handleSkipPose}
                      className="flex h-11 px-4 items-center justify-center gap-1 rounded-xl border border-card-border bg-card text-xs font-bold text-foreground hover:bg-foreground/5 transition-colors cursor-pointer"
                    >
                      <SkipForward className="h-4 w-4" /> Skip Pose
                    </button>
                  </div>
                </div>

                {/* Progress dot indicators */}
                <div className="flex justify-center gap-1.5 pt-2">
                  {activeRoutine.poses.map((_, i) => (
                    <div 
                      key={i}
                      className={`h-2 rounded-full transition-all duration-300 ${
                        i === currentPoseIdx 
                          ? 'w-6 bg-accent' 
                          : i < currentPoseIdx 
                            ? 'w-2 bg-accent/40' 
                            : 'w-2 bg-card-border'
                      }`}
                    />
                  ))}
                </div>

              </div>
            )}

          </div>
        </div>
      )}

    </div>
  );
}
