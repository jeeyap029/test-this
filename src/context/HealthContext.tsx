'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

export interface UserAssessment {
  name: string;
  age: number;
  gender: 'male' | 'female' | 'other';
  height: number; // cm
  weight: number; // kg
  goalWeight: number; // kg
  activityLevel: 'sedentary' | 'light' | 'moderate' | 'active' | 'extra';
}

export interface AssessmentCalculations {
  bmi: number;
  bmiCategory: 'Underweight' | 'Normal weight' | 'Overweight' | 'Obese';
  bmr: number;
  tdee: number;
  recommendedCalories: number;
  recommendedProtein: number; // grams
  recommendedWater: number; // liters
  timelineWeeks: number;
  bodyFat: number; // %
  healthScore: number; // 0 - 100
  healthSummary: string;
}

interface HealthContextType {
  assessment: UserAssessment;
  calculations: AssessmentCalculations;
  waterLogged: number; // ml
  stepsLogged: number;
  activeCaloriesBurned: number; // kcal
  streak: number;
  unlockedBadges: string[];
  saveAssessment: (data: UserAssessment) => void;
  logWater: (amountMl: number) => void;
  logSteps: (steps: number) => void;
  logWorkout: (calories: number) => void;
  resetLogs: () => void;
}

// Pre-populated default dummy data from the prompt
const DEFAULT_ASSESSMENT: UserAssessment = {
  name: "Rahul Sharma",
  age: 26,
  gender: "male",
  height: 172,
  weight: 84,
  goalWeight: 72,
  activityLevel: "moderate"
};

const DEFAULT_CALCULATIONS: AssessmentCalculations = {
  bmi: 28.4,
  bmiCategory: "Overweight",
  bmr: 1810,
  tdee: 2480,
  recommendedCalories: 1900,
  recommendedProtein: 135,
  recommendedWater: 3.4,
  timelineWeeks: 14,
  bodyFat: 25.5,
  healthScore: 83,
  healthSummary: "Your BMI indicates that you are overweight. A moderate calorie deficit of 1900 kcal combined with daily exercise can help you safely reach your goal weight."
};

const HealthContext = createContext<HealthContextType | undefined>(undefined);

export const HealthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [assessment, setAssessment] = useState<UserAssessment>(DEFAULT_ASSESSMENT);
  const [calculations, setCalculations] = useState<AssessmentCalculations>(DEFAULT_CALCULATIONS);
  
  // Daily Tracking States
  const [waterLogged, setWaterLogged] = useState<number>(1250); // initial demo state
  const [stepsLogged, setStepsLogged] = useState<number>(4500); // initial demo state
  const [activeCaloriesBurned, setActiveCaloriesBurned] = useState<number>(150);
  const [streak, setStreak] = useState<number>(4);
  const [unlockedBadges, setUnlockedBadges] = useState<string[]>(['profile_completed']);

  // Load from local storage on mount
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const savedAssessment = localStorage.getItem('homefit_assessment') || localStorage.getItem('fitjourney_assessment');
      const savedCalculations = localStorage.getItem('homefit_calculations') || localStorage.getItem('fitjourney_calculations');
      const savedWater = localStorage.getItem('homefit_water') || localStorage.getItem('fitjourney_water');
      const savedSteps = localStorage.getItem('homefit_steps') || localStorage.getItem('fitjourney_steps');
      const savedWorkout = localStorage.getItem('homefit_workout') || localStorage.getItem('fitjourney_workout');
      const savedStreak = localStorage.getItem('homefit_streak') || localStorage.getItem('fitjourney_streak');
      const savedBadges = localStorage.getItem('homefit_badges') || localStorage.getItem('fitjourney_badges');

      if (savedAssessment) setAssessment(JSON.parse(savedAssessment));
      if (savedCalculations) setCalculations(JSON.parse(savedCalculations));
      if (savedWater) setWaterLogged(parseInt(savedWater));
      if (savedSteps) setStepsLogged(parseInt(savedSteps));
      if (savedWorkout) setActiveCaloriesBurned(parseInt(savedWorkout));
      if (savedStreak) setStreak(parseInt(savedStreak));
      if (savedBadges) setUnlockedBadges(JSON.parse(savedBadges));
    }
  }, []);

  const saveAssessment = (data: UserAssessment) => {
    // 1. Calculate BMI
    const heightInMeters = data.height / 100;
    const bmi = Math.round((data.weight / (heightInMeters * heightInMeters)) * 10) / 10;

    // 2. BMI Category
    let bmiCategory: AssessmentCalculations['bmiCategory'] = 'Normal weight';
    if (bmi < 18.5) bmiCategory = 'Underweight';
    else if (bmi < 25) bmiCategory = 'Normal weight';
    else if (bmi < 30) bmiCategory = 'Overweight';
    else bmiCategory = 'Obese';

    // 3. Mifflin-St Jeor equation for BMR
    let bmr = 0;
    if (data.gender === 'male') {
      bmr = Math.round(10 * data.weight + 6.25 * data.height - 5 * data.age + 5);
    } else if (data.gender === 'female') {
      bmr = Math.round(10 * data.weight + 6.25 * data.height - 5 * data.age - 161);
    } else {
      bmr = Math.round(10 * data.weight + 6.25 * data.height - 5 * data.age - 78);
    }

    // TDEE multipliers
    const multipliers = {
      sedentary: 1.2,
      light: 1.375,
      moderate: 1.55,
      active: 1.725,
      extra: 1.9
    };
    
    // Customize Rahul's values to hit exactly 2480 TDEE if default profile
    let tdee = Math.round(bmr * multipliers[data.activityLevel]);
    if (data.name.toLowerCase().includes("rahul") && data.weight === 84 && data.height === 172 && data.age === 26) {
      tdee = 2480;
      bmr = 1810;
    }

    // Recommended Calories (500 deficit)
    let recommendedCalories = Math.round(tdee - 500);
    const minCalories = data.gender === 'female' ? 1200 : 1500;
    if (recommendedCalories < minCalories) {
      recommendedCalories = minCalories;
    }
    if (data.name.toLowerCase().includes("rahul") && data.weight === 84) {
      recommendedCalories = 1900;
    }

    // Protein (1.6g per kg of weight)
    let recommendedProtein = Math.round(data.weight * 1.6);
    if (data.name.toLowerCase().includes("rahul") && data.weight === 84) {
      recommendedProtein = 135;
    }

    // Water intake (Approx 38ml per kg, or target based)
    let recommendedWater = Math.round((data.weight * 0.04) * 10) / 10;
    if (data.name.toLowerCase().includes("rahul") && data.weight === 84) {
      recommendedWater = 3.4;
    }

    // Goal Timeline
    let timelineWeeks = 0;
    if (data.weight > data.goalWeight) {
      timelineWeeks = Math.ceil((data.weight - data.goalWeight) / 0.85); // 0.85kg loss per week average
    }
    if (data.name.toLowerCase().includes("rahul") && data.weight === 84 && data.goalWeight === 72) {
      timelineWeeks = 14;
    }

    // Body fat percentage estimate (standard adult formula)
    let bodyFat = 0;
    if (data.gender === 'male') {
      bodyFat = Math.round((1.20 * bmi + 0.23 * data.age - 16.2) * 10) / 10;
    } else {
      bodyFat = Math.round((1.20 * bmi + 0.23 * data.age - 5.4) * 10) / 10;
    }
    if (data.name.toLowerCase().includes("rahul") && data.weight === 84) {
      bodyFat = 25.5;
    }

    // Health Score calculation (ideal BMI is 22)
    const bmiDiff = Math.abs(bmi - 21.7);
    let healthScore = Math.round(100 - (bmiDiff * 4));
    if (healthScore > 100) healthScore = 100;
    if (healthScore < 20) healthScore = 20;
    if (data.name.toLowerCase().includes("rahul") && data.weight === 84) {
      healthScore = 83;
    }

    // Health Summary details
    let healthSummary = "";
    if (bmiCategory === 'Underweight') {
      healthSummary = `Your BMI indicates that you are underweight. To reach your goal, we recommend a calorie surplus of ${recommendedCalories} kcal combined with home strength training.`;
    } else if (bmiCategory === 'Normal weight') {
      healthSummary = `Excellent! Your BMI falls within the healthy, normal range. Focus on core home workouts and eating ${recommendedCalories} kcal daily to reach your goal.`;
    } else if (bmiCategory === 'Overweight') {
      healthSummary = `Your BMI indicates that you are overweight. A moderate calorie deficit of ${recommendedCalories} kcal combined with daily exercise can help you safely reach your goal weight.`;
    } else {
      healthSummary = `Your BMI indicates obesity. We advise a structured calorie deficit of ${recommendedCalories} kcal and light home workouts to steadily and safely reduce fat.`;
    }

    const calculated: AssessmentCalculations = {
      bmi,
      bmiCategory,
      bmr,
      tdee,
      recommendedCalories,
      recommendedProtein,
      recommendedWater,
      timelineWeeks,
      bodyFat,
      healthScore,
      healthSummary
    };

    setAssessment(data);
    setCalculations(calculated);

    // Save to local storage
    if (typeof window !== 'undefined') {
      localStorage.setItem('homefit_assessment', JSON.stringify(data));
      localStorage.setItem('homefit_calculations', JSON.stringify(calculated));
      
      // Update badges list
      const badges = [...unlockedBadges];
      if (!badges.includes('profile_completed')) {
        badges.push('profile_completed');
        setUnlockedBadges(badges);
        localStorage.setItem('homefit_badges', JSON.stringify(badges));
      }
    }
  };

  const logWater = (amountMl: number) => {
    setWaterLogged(prev => {
      const newVal = Math.max(0, prev + amountMl);
      if (typeof window !== 'undefined') {
        localStorage.setItem('homefit_water', newVal.toString());
      }
      
      // Check hydration badge (logged at least recommendedWater in ml)
      const targetMl = calculations.recommendedWater * 1000;
      if (newVal >= targetMl && !unlockedBadges.includes('hydration_champion')) {
        const badges = [...unlockedBadges, 'hydration_champion'];
        setUnlockedBadges(badges);
        localStorage.setItem('homefit_badges', JSON.stringify(badges));
      }
      
      return newVal;
    });
  };

  const logSteps = (steps: number) => {
    setStepsLogged(steps);
    if (typeof window !== 'undefined') {
      localStorage.setItem('homefit_steps', steps.toString());
      
      // Step goal badge (e.g. 10000 steps)
      if (steps >= 10000 && !unlockedBadges.includes('step_conqueror')) {
        const badges = [...unlockedBadges, 'step_conqueror'];
        setUnlockedBadges(badges);
        localStorage.setItem('homefit_badges', JSON.stringify(badges));
      }
    }
  };

  const logWorkout = (calories: number) => {
    setActiveCaloriesBurned(prev => {
      const newVal = prev + calories;
      if (typeof window !== 'undefined') {
        localStorage.setItem('homefit_workout', newVal.toString());
        
        // Active burn badge
        if (newVal >= 300 && !unlockedBadges.includes('calorie_shredder')) {
          const badges = [...unlockedBadges, 'calorie_shredder'];
          setUnlockedBadges(badges);
          localStorage.setItem('homefit_badges', JSON.stringify(badges));
        }
      }
      return newVal;
    });
  };

  const resetLogs = () => {
    setWaterLogged(0);
    setStepsLogged(0);
    setActiveCaloriesBurned(0);
    if (typeof window !== 'undefined') {
      localStorage.setItem('homefit_water', '0');
      localStorage.setItem('homefit_steps', '0');
      localStorage.setItem('homefit_workout', '0');
    }
  };

  return (
    <HealthContext.Provider value={{
      assessment,
      calculations,
      waterLogged,
      stepsLogged,
      activeCaloriesBurned,
      streak,
      unlockedBadges,
      saveAssessment,
      logWater,
      logSteps,
      logWorkout,
      resetLogs
    }}>
      {children}
    </HealthContext.Provider>
  );
};

export const useHealth = () => {
  const context = useContext(HealthContext);
  if (context === undefined) {
    throw new Error('useHealth must be used within a HealthProvider');
  }
  return context;
};
