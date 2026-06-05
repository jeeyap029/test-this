import { GoogleGenerativeAI } from '@google/generative-ai';

const apiKey = process.env.NEXT_PUBLIC_GEMINI_API_KEY || process.env.GEMINI_API_KEY;
let ai: any = null;

if (apiKey) {
  try {
    ai = new GoogleGenerativeAI(apiKey);
    console.log("HOME FIT: Gemini AI client initialized.");
  } catch (error) {
    console.error("HOME FIT: Error initializing Gemini, falling back to mock:", error);
  }
} else {
  console.log("HOME FIT: Gemini API key missing. Running in AI Simulation Mode.");
}

// Interfaces
export interface FoodAnalysisResult {
  foodName: string;
  calories: number;
  carbs: number; // in grams
  protein: number; // in grams
  fat: number; // in grams
  confidence: 'high' | 'medium' | 'low';
  healthScore: number; // 1-10
  description: string;
  healthyAlternatives: string[];
  isMock?: boolean;
}

export interface ChatMessage {
  role: 'user' | 'model' | 'system';
  parts: [{ text: string }];
}

// ----------------- Food Photo Analyzer -----------------

const MOCK_FOODS: Record<string, FoodAnalysisResult> = {
  avocado_toast: {
    foodName: "Avocado Toast with Poached Egg",
    calories: 320,
    carbs: 24,
    protein: 14,
    fat: 18,
    confidence: "high",
    healthScore: 8,
    description: "Sourdough bread topped with mashed avocado, cherry tomatoes, and a soft-poached egg. Excellent source of healthy monounsaturated fats, dietary fiber, and high-quality protein.",
    healthyAlternatives: [
      "Use whole grain or rye bread instead of white sourdough for more complex carbs and fiber.",
      "Omit or reduce olive oil drizzle to save 40-50 calories.",
      "Add baby spinach or microgreens for additional micronutrients."
    ]
  },
  chicken_biryani: {
    foodName: "Chicken Biryani (Indian Spiced Rice)",
    calories: 550,
    carbs: 65,
    protein: 28,
    fat: 18,
    confidence: "medium",
    healthScore: 5,
    description: "A rich rice dish layered with spiced chicken, yogurt, and aromatic rice. High in carbohydrates and moderate in fats. Portion control is key for weight management.",
    healthyAlternatives: [
      "Brown rice chicken biryani or Quinoa biryani for lower glycemic index and double the fiber.",
      "Increase chicken breast portion and decrease rice portion to boost protein and reduce carbs.",
      "Serve with a large side of cucumber raita (yogurt-based) to aid digestion and fullness."
    ]
  },
  paneer_tikka: {
    foodName: "Paneer Tikka (Grilled Cottage Cheese)",
    calories: 280,
    carbs: 8,
    protein: 18,
    fat: 20,
    confidence: "high",
    healthScore: 7,
    description: "Marinated cottage cheese cubes grilled with bell peppers and onions. Good vegetarian protein source, but relatively high in saturated fats from full-cream milk paneer.",
    healthyAlternatives: [
      "Use low-fat paneer (tofu / extra firm tofu) to cut fats in half while keeping protein high.",
      "Squeeze fresh lemon juice and serve with mint chutney instead of creamy sauces.",
      "Limit oil/butter basting during grilling."
    ]
  },
  cheeseburger: {
    foodName: "Double Cheeseburger & French Fries",
    calories: 950,
    carbs: 88,
    protein: 38,
    fat: 48,
    confidence: "high",
    healthScore: 2,
    description: "Processed beef patties with melted cheese, sesame bun, and deep-fried potato fries. Extremely high in sodium, saturated fats, and refined carbs, which causes blood sugar spikes and fat storage.",
    healthyAlternatives: [
      "Swap beef patty for a grilled chicken breast or black bean patty on a lettuce wrap or whole-wheat bun.",
      "Replace deep-fried french fries with baked sweet potato wedges or a fresh side salad.",
      "Use mustard or avocado spread instead of mayonnaise and ketchup (sugary sauce)."
    ]
  },
  salad: {
    foodName: "Mediterranean Salmon Salad",
    calories: 420,
    carbs: 12,
    protein: 34,
    fat: 26,
    confidence: "high",
    healthScore: 9,
    description: "Grilled wild salmon on a bed of mixed greens, cucumbers, olives, feta cheese, and olive oil vinaigrette. Rich in Omega-3 fatty acids, antioxidants, and protein, excellent for heart health and muscle recovery.",
    healthyAlternatives: [
      "Keep dressing on the side and use lemon juice to further reduce calorie intake.",
      "Reduce feta cheese portions to lower sodium content."
    ]
  }
};

export const analyzeFoodPhoto = async (
  imageBase64: string, 
  imageMimeType: string,
  detectedFileName?: string
): Promise<FoodAnalysisResult> => {
  if (ai) {
    try {
      const model = ai.getGenerativeModel({ model: 'gemini-1.5-flash' });
      
      const prompt = `
        Analyze this food image. Provide a JSON response representing the calorie and macro breakdown of the food shown.
        Return ONLY a JSON block with this exact format:
        {
          "foodName": "Specific name of the dish",
          "calories": 350,
          "carbs": 25,
          "protein": 20,
          "fat": 15,
          "confidence": "high" | "medium" | "low",
          "healthScore": 8, // 1 to 10 scale
          "description": "Short 2-sentence description of the food and its health profile.",
          "healthyAlternatives": [
            "Alternative suggestion 1",
            "Alternative suggestion 2"
          ]
        }
        Do not add markdown formatting outside the JSON block. Do not write text before or after the JSON block.
      `;

      const result = await model.generateContent([
        {
          inlineData: {
            data: imageBase64,
            mimeType: imageMimeType
          }
        },
        prompt
      ]);

      const response = await result.response;
      const responseText = response.text() || '';
      const jsonMatch = responseText.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        const parsed = JSON.parse(jsonMatch[0]);
        return {
          ...parsed,
          isMock: false
        };
      }
      throw new Error("Could not parse JSON from Gemini response");
    } catch (error) {
      console.error("Gemini food analysis failed, falling back to mock:", error);
    }
  }

  // Fallback High-Fidelity Simulation
  await new Promise(resolve => setTimeout(resolve, 2000)); // Simulate network latency

  let chosenKey = "salad"; // default healthy option
  const nameHint = (detectedFileName || "").toLowerCase();
  
  if (nameHint.includes("avocado") || nameHint.includes("toast") || nameHint.includes("egg")) {
    chosenKey = "avocado_toast";
  } else if (nameHint.includes("biryani") || nameHint.includes("rice") || nameHint.includes("chicken")) {
    chosenKey = "chicken_biryani";
  } else if (nameHint.includes("paneer") || nameHint.includes("tikka") || nameHint.includes("cottage")) {
    chosenKey = "paneer_tikka";
  } else if (nameHint.includes("burger") || nameHint.includes("fries") || nameHint.includes("fast")) {
    chosenKey = "cheeseburger";
  } else {
    const keys = Object.keys(MOCK_FOODS);
    chosenKey = keys[Math.floor(Math.random() * keys.length)];
  }

  return {
    ...MOCK_FOODS[chosenKey],
    isMock: true
  };
};

// ----------------- Chatbot AI Coach -----------------

export const getAICoachResponse = async (
  chatHistory: ChatMessage[],
  userWeight?: number,
  userGoal?: string
): Promise<string> => {
  const systemPrompt = `
    You are "Coach Aria", an empathetic, energetic, and professional AI fitness and nutrition coach for the HOME FIT health and wellness web application. 
    Your goal is to guide users to lose weight safely at home, provide personalized meal adjustments, correct fitness myths, and offer high-energy motivation.
    
    Context about current user:
    - Current Weight: ${userWeight ? `${userWeight} kg` : 'Not assessed yet'}
    - Primary Goal: ${userGoal || 'Healthy weight loss at home'}

    Guidelines:
    1. Keep responses concise, structured, and easy to read (use bullet points and bold text).
    2. Recommend home-based exercises (bodyweight, cardio, yoga) since they don't go to the gym.
    3. Include Indian meal substitutions when appropriate, and support vegetarian diets.
    4. Remind them gently about sleep (7-8 hours) and water intake (2.5L+).
    5. Always be encouraging and positive!
  `;

  if (ai) {
    try {
      const model = ai.getGenerativeModel({ 
        model: 'gemini-1.5-flash',
        systemInstruction: systemPrompt
      });
      
      const formattedHistory = chatHistory.map(h => ({
        role: h.role === 'model' ? 'model' : 'user',
        parts: h.parts
      }));

      const result = await model.generateContent({
        contents: formattedHistory
      });

      const response = await result.response;
      return response.text() || "I'm sorry, I couldn't process that. Let's try again!";
    } catch (error) {
      console.error("Gemini chat response failed, falling back to mock:", error);
    }
  }

  // Fallback High-Fidelity Simulation
  await new Promise(resolve => setTimeout(resolve, 1500)); // Simulate typing latency
  
  const lastUserMessage = chatHistory[chatHistory.length - 1]?.parts[0]?.text.toLowerCase() || "";
  
  if (lastUserMessage.includes("hello") || lastUserMessage.includes("hi ") || lastUserMessage.includes("hey")) {
    return `Hi there! I'm **Coach Aria**, your personal HOME FIT fitness companion! 🌟

How is your day going? I'm here to help you crash your weight-loss goals, plan your home workouts, or optimize your meals. 

To start, let me know what you'd like to focus on today:
1. **Meal/Diet Tweaks** (vegetarian, non-veg, Indian)
2. **Home Workout routines** (beginner to advanced)
3. **Weight Tracking & Motivation**`;
  }
  
  if (lastUserMessage.includes("diet") || lastUserMessage.includes("eat") || lastUserMessage.includes("food") || lastUserMessage.includes("calorie")) {
    return `Meal structure is **70% of the weight-loss equation!** 🥗

Here are 3 key tips to optimize your nutrition:
* **Prioritize Protein**: It boosts thermogenesis and keeps you full. For vegetarian diets, focus on paneer, tofu, lentils, and Greek yogurt.
* **Control Portion Sizes**: Use smaller plates and fill half of it with vegetables/greens.
* **Smart Carb Swaps**: Swap white rice for brown rice, quinoa, or millets.

What meals did you have today? I can help you analyze the calories and suggest a healthier swap!`;
  }

  if (lastUserMessage.includes("workout") || lastUserMessage.includes("exercise") || lastUserMessage.includes("cardio") || lastUserMessage.includes("strength")) {
    return `Home workouts are incredibly effective when done consistently! 🏋️‍♂️

Here is a quick **15-minute Full-Body HIIT circuit** you can do in your living room right now:
1. **Jumping Jacks** (45 secs work, 15 secs rest) - Warm up cardio
2. **Bodyweight Squats** (45 secs work, 15 secs rest) - Legs & glutes
3. **Incline Push-Ups** (using a sofa/bed) (45 secs work, 15 secs rest) - Chest & arms
4. **Plank Hold** (45 secs work, 15 secs rest) - Core strength
*Repeat for 3 rounds total!*

Remember to focus on form. Which fitness level (Beginner, Intermediate, or Advanced) do you feel closest to?`;
  }

  if (lastUserMessage.includes("water") || lastUserMessage.includes("drink") || lastUserMessage.includes("hydrate")) {
    return `Hydration is your **secret weight-loss weapon**! 💧

Drinking water:
* **Boosts Metabolism**: Drinking 500ml of water can temporarily increase metabolic rate by 24-30%.
* **Suppresses Appetite**: Often, our brains mistake thirst for hunger.
* **Recommendation**: Aim for **2.5L to 3L (approx. 10-12 cups)** daily. Try logging a cup right now on your **Diet Planner** page!`;
  }

  if (lastUserMessage.includes("myth") || lastUserMessage.includes("fact")) {
    return `Let's bust a common fitness myth! 🚫

**Myth**: *"You can target fat loss in specific areas, like doing sit-ups to lose belly fat."*
**Fact**: Spot reduction is a scientific impossibility. When you burn fat, your body draws energy from fat stores globally. Doing sit-ups strengthens the abdominal muscles underneath, but a overall calorie deficit is what reveals them. 

Want to bust another myth? Just ask!`;
  }

  return `Keep pushing forward! Consistency beats intensity every single time. 🚀

To help you hit your goal (${userGoal || 'weight loss'}), focus on these daily steps:
* Hit your **daily calorie target** (stay in a moderate deficit).
* Aim for at least **8,000 steps** (brisk walking).
* Dedicate **20-30 minutes** to a home workout.
* Sleep **7-8 hours** to keep cortisol (stress hormone) low.

What's on your mind? Feel free to ask me anything about workouts, diets, or motivation!`;
};
