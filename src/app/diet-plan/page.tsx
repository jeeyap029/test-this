'use client';

import React, { useState } from 'react';
import { useHealth } from '@/context/HealthContext';
import { 
  Apple, 
  Flame, 
  Sparkles, 
  Info,
  Award,
  CircleDot
} from 'lucide-react';

interface DietMeal {
  mealType: string;
  name: string;
  calories: number;
  protein: number; // grams
  items: string[];
}

export default function DietPlanPage() {
  const { assessment, calculations } = useHealth();
  const [activeTab, setActiveTab] = useState<'veg' | 'nonveg' | 'protein'>('veg');

  // Diet plans mapping exactly to prompt requirements
  const vegPlan: DietMeal[] = [
    {
      mealType: "Breakfast",
      name: "Oats with Milk & Banana",
      calories: 350,
      protein: 18,
      items: ["1 cup rolled oats cooked in 250ml low-fat milk", "1 medium sliced banana", "1 cup green tea (no sugar)"]
    },
    {
      mealType: "Lunch",
      name: "Chapatis with Dal & Sabzi",
      calories: 550,
      protein: 28,
      items: ["2 multigrain chapatis (no ghee)", "1 cup yellow moong dal tadka", "1 cup steamed mixed vegetables (carrots, green peas)", "Fresh green cucumber salad"]
    },
    {
      mealType: "Evening Snack",
      name: "Roasted Chana & Apple",
      calories: 200,
      protein: 8,
      items: ["1/2 cup roasted chickpeas (bhuna chana)", "1 medium crisp red apple"]
    },
    {
      mealType: "Dinner",
      name: "Paneer Bhurji with Vegetables & Soup",
      calories: 500,
      protein: 35,
      items: ["120g crumbled low-fat paneer sautéed with onions & tomatoes", "1 cup hot clear vegetable broth", "1 cup sautéed cabbage and green beans"]
    }
  ];

  const nonVegPlan: DietMeal[] = [
    {
      mealType: "Breakfast",
      name: "Egg White Scramble & Toast",
      calories: 340,
      protein: 22,
      items: ["3 scrambled egg whites + 1 whole egg", "Cooked with diced onions, tomatoes and green chillies", "2 slices whole wheat toast (no butter)"]
    },
    {
      mealType: "Lunch",
      name: "Grilled Chicken with Dal & Roti",
      calories: 560,
      protein: 32,
      items: ["130g grilled chicken breast tikka pieces", "1 multigrain chapati", "1/2 cup yellow dal", "Tomato, cucumber and onion kachumber"]
    },
    {
      mealType: "Evening Snack",
      name: "Boiled Eggs & Apple",
      calories: 190,
      protein: 13,
      items: ["2 hard-boiled eggs (whites only)", "1 medium green apple"]
    },
    {
      mealType: "Dinner",
      name: "Spiced Fish Curry with Cauliflower & Soup",
      calories: 510,
      protein: 34,
      items: ["120g grilled Rohu or Surmai fish in light gravy", "1 cup steamed gobhi sabzi", "1 cup clear chicken soup"]
    }
  ];

  const proteinPlan: DietMeal[] = [
    {
      mealType: "Breakfast",
      name: "Double Paneer Scramble & Oats",
      calories: 360,
      protein: 24,
      items: ["80g crumbled low-fat paneer sautéed with capsicum", "1/2 cup oatmeal cooked in water with cinnamon", "1 cup black coffee"]
    },
    {
      mealType: "Lunch",
      name: "High Protein Chicken Breast & Quinoa",
      calories: 570,
      protein: 38,
      items: ["150g grilled chicken breast fillet", "1/2 cup cooked quinoa", "1 cup boiled black dal (lentils)", "Tossed spinach and cucumber salad"]
    },
    {
      mealType: "Evening Snack",
      name: "Whey Protein Shake & Almonds",
      calories: 210,
      protein: 26,
      items: ["1 scoop whey protein isolate mixed in water", "10 raw unsalted almonds"]
    },
    {
      mealType: "Dinner",
      name: "Tofu Stir-fry with Broccoli & Broth",
      calories: 500,
      protein: 35,
      items: ["150g firm tofu cubes pan-seared with garlic", "1.5 cups steamed broccoli florets", "1 cup hot vegetable bone broth"]
    }
  ];

  const activePlan = activeTab === 'veg' 
    ? vegPlan 
    : activeTab === 'nonveg' 
      ? nonVegPlan 
      : proteinPlan;

  const planTotalCalories = activePlan.reduce((acc, curr) => acc + curr.calories, 0);
  const planTotalProtein = activePlan.reduce((acc, curr) => acc + curr.protein, 0);

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 space-y-6 animate-fade-in-up">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <span className="text-[10px] font-bold text-accent uppercase tracking-wider block">Home Meal Schedules</span>
          <h1 className="font-heading text-3xl font-black text-foreground mt-0.5">Diet Plan Generator</h1>
        </div>

        {/* Tab Buttons */}
        <div className="flex bg-background border border-card-border rounded-xl p-1 shrink-0">
          {(['veg', 'nonveg', 'protein'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`rounded-lg px-4 py-2 text-xs font-semibold cursor-pointer transition-all capitalize ${
                activeTab === tab
                  ? 'bg-accent text-white font-bold'
                  : 'text-muted hover:text-foreground'
              }`}
            >
              {tab === 'veg' ? 'Vegetarian' : tab === 'nonveg' ? 'Non-Vegetarian' : 'High Protein'}
            </button>
          ))}
        </div>
      </div>

      {/* Target status bar */}
      <div className="rounded-2xl border border-card-border bg-card p-5 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent">
            <Sparkles className="h-5 w-5" />
          </div>
          <div>
            <span className="text-[10px] text-muted block uppercase">Daily Targets for {assessment.name}</span>
            <div className="text-sm font-heading font-black text-foreground flex items-center gap-2">
              <span>{calculations.recommendedCalories} kcal • {calculations.recommendedProtein}g Protein / day</span>
              <span className="rounded-full bg-accent/15 px-2 py-0.5 text-[10px] font-bold text-accent font-sans">
                {calculations.bmiCategory}
              </span>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-4 text-xs border-t sm:border-t-0 sm:border-l border-card-border pt-3 sm:pt-0 sm:pl-6 w-full sm:w-auto">
          <div>
            <span className="text-muted block text-[10px] uppercase">Plan Calories</span>
            <strong className="text-foreground text-sm font-heading">{planTotalCalories} kcal</strong>
          </div>
          <div>
            <span className="text-muted block text-[10px] uppercase">Plan Protein</span>
            <strong className="text-sky-500 text-sm font-heading">{planTotalProtein} g</strong>
          </div>
        </div>
      </div>

      {/* Meals Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {activePlan.map((meal, idx) => {
          let cardColor = "border-card-border";
          if (meal.mealType === "Breakfast") cardColor = "border-emerald-500/30";
          else if (meal.mealType === "Lunch") cardColor = "border-blue-500/30";
          else if (meal.mealType === "Evening Snack") cardColor = "border-amber-500/30";
          else if (meal.mealType === "Dinner") cardColor = "border-indigo-500/30";

          return (
            <div key={idx} className={`material-card ${cardColor} p-6 flex flex-col justify-between hover:scale-[1.01] transition-transform duration-300`}>
              <div className="space-y-4">
                <div className="flex items-center justify-between border-b border-card-border pb-3">
                  <span className="rounded-full bg-foreground/5 px-2.5 py-0.5 text-[9px] font-bold text-muted uppercase border border-card-border">
                    {meal.mealType}
                  </span>
                  
                  <div className="flex items-center gap-3 text-xs font-semibold text-foreground">
                    <span className="flex items-center gap-0.5 text-orange-500">
                      <Flame className="h-4 w-4" />
                      {meal.calories} kcal
                    </span>
                    <span className="text-sky-500 font-bold border-l border-card-border pl-3">
                      {meal.protein}g protein
                    </span>
                  </div>
                </div>

                <div className="space-y-2">
                  <h3 className="font-heading text-base font-extrabold text-foreground">{meal.name}</h3>
                  <ul className="space-y-1.5 text-xs text-muted">
                    {meal.items.map((item, i) => (
                      <li key={i} className="flex items-start gap-1.5">
                        <CircleDot className="h-3.5 w-3.5 text-accent shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              
              <div className="text-[10px] text-muted flex items-center gap-1.5 mt-6 pt-3 border-t border-card-border">
                <Award className="h-4 w-4 text-accent animate-pulse" />
                <span>Balanced macros support home energy and cellular recovery.</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Info Box */}
      <div className="rounded-2xl border border-card-border bg-card p-4 shadow-sm flex items-start gap-3 bg-accent/5">
        <Info className="h-5 w-5 text-accent shrink-0 mt-0.5" />
        <div className="text-xs text-muted leading-relaxed">
          <strong>Daily Total: 1600 - 1900 kcal.</strong> This plan maintains a safe deficit for steady fat burning. 
          To adjust these calculations, modify your weight, height, or activity coefficients on the **Assessment** tab.
        </div>
      </div>

    </div>
  );
}
