'use client';

import React, { useState } from 'react';
import { 
  BookOpen, 
  Clock, 
  User, 
  X, 
  Sparkles, 
  ArrowLeft, 
  ChevronRight,
  TrendingDown,
  Apple,
  Search,
  Compass,
  ArrowRight
} from 'lucide-react';

interface BlogArticle {
  id: string;
  title: string;
  category: 'Nutrition' | 'Exercise' | 'Lifestyle' | 'Mental Health';
  readTime: string;
  author: string;
  authorTitle: string;
  excerpt: string;
  image: string;
  content: React.ReactNode;
}

export default function WellnessBlogPage() {
  const [selectedArticle, setSelectedArticle] = useState<BlogArticle | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  const articles: BlogArticle[] = [
    {
      id: 'weight-loss',
      title: "Science-Backed Strategies for Healthy Weight Loss",
      category: "Lifestyle",
      readTime: "5 min read",
      author: "Dr. Anjali Sen",
      authorTitle: "Clinical Endocrinologist",
      excerpt: "Understand the biological principles of healthy fat loss, caloric deficits, and how to preserve muscle tissue while shedding weight.",
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?q=80&w=600&auto=format&fit=crop",
      content: (
        <div className="space-y-4">
          <p>Losing weight permanently requires aligning with thermodynamic and physiological principles rather than subscribing to quick-fix detoxes. Here is what current research teaches us about sustainable fat reduction:</p>
          
          <h4 className="font-bold text-foreground mt-2">1. The Principle of Caloric Deficit</h4>
          <p>To lose fat, your energy output must exceed energy intake. A moderate deficit of 350-500 kcal per day is the clinical gold standard. This allows for steady loss (0.5kg per week) without slowing down your thyroid or metabolic rate.</p>
          
          <h4 className="font-bold text-foreground mt-2">2. Preserving Lean Muscle Mass</h4>
          <p>When in a deficit, your body may burn muscle for fuel. To prevent this, consume 1.4 to 1.8 grams of protein per kilogram of bodyweight and engage in regular home resistance training (squats, push-ups, lunges).</p>
          
          <blockquote className="border-l-4 border-accent pl-4 italic my-4 text-muted bg-background/50 p-3 rounded-r-xl">
            "Crash dieting slows down resting energy expenditure by up to 20%. A slow, consistent pacing is the key to maintaining weight loss permanently."
          </blockquote>
          
          <h4 className="font-bold text-foreground mt-2">3. Non-Exercise Activity (NEAT)</h4>
          <p>Never underestimate the power of daily steps. Walking accounts for a massive portion of daily active energy. Setting a step goal of 10,000 steps can elevate caloric burn by 350 to 500 calories a day.</p>
        </div>
      )
    },
    {
      id: 'indian-foods',
      title: "Top Indian Diet Foods for Metabolic Fat Loss",
      category: "Nutrition",
      readTime: "6 min read",
      author: "Dr. Rakesh Patel",
      authorTitle: "Sports Dietitian & Nutritionist",
      excerpt: "Discover common pantry staples in Indian kitchens that support fat loss, build satiety, and offer rich micronutrient density.",
      image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?q=80&w=600&auto=format&fit=crop",
      content: (
        <div className="space-y-4">
          <p>Indian cuisine is packed with metabolic stimulants and fiber-rich pulses. Many traditional foods are highly suited for weight management if cooked with minimal oil and fat.</p>
          
          <h4 className="font-bold text-foreground mt-2">1. Split Lentils (Dal)</h4>
          <p>Moong, Masoor, and Chana dals are high in protein and soluble fiber. They keep blood sugar stable and stimulate peptide YY, the satiety hormone that signals your brain that you are full.</p>
          
          <h4 className="font-bold text-foreground mt-2">2. Roasted Chickpeas (Bhuna Chana)</h4>
          <p>Bhuna Chana is the ultimate low-glycemic evening snack. Rich in complex carbs, magnesium, and protein, it curbs mid-afternoon junk cravings immediately.</p>
          
          <h4 className="font-bold text-foreground mt-2">3. Low-Fat Paneer & Tofu</h4>
          <p>Paneer contains casein protein, which digests slowly and provides a steady release of amino acids. Limit paneer portion size to 120-150g per meal for optimal calorie-to-protein ratios.</p>
          
          <h4 className="font-bold text-foreground mt-2">4. Indian Spices (Turmeric, Ginger, Fenugreek)</h4>
          <p>Fenugreek seed water (methi water) improves insulin response, while ginger contains gingerols that enhance metabolic thermogenesis.</p>
        </div>
      )
    },
    {
      id: 'importance-sleep',
      title: "Why Sleep is More Critical Than You Think for Fat Loss",
      category: "Lifestyle",
      readTime: "4 min read",
      author: "Dr. Sarah D'Souza",
      authorTitle: "Somnologist & Sleep Specialist",
      excerpt: "Struggling to lose weight despite eating clean? The missing link could be your sleep hygiene. Learn how sleep regulates hunger hormones.",
      image: "https://images.unsplash.com/photo-1511295742364-92767fa62d9f?q=80&w=600&auto=format&fit=crop",
      content: (
        <div className="space-y-4">
          <p>Sleep is not just rest; it is active metabolic recovery. If you sleep less than 6 hours a night, your efforts in the kitchen and the living room are significantly compromised.</p>
          
          <h4 className="font-bold text-foreground mt-2">1. The Ghrelin and Leptin Balance</h4>
          <p>Lack of sleep increases ghrelin (the hunger hormone) and decreases leptin (the fullness hormone). Sleep-deprived individuals consume an average of 380 more calories per day, usually in the form of sugary or salty snacks.</p>
          
          <h4 className="font-bold text-foreground mt-2">2. Insulin Resistance</h4>
          <p>Just one night of poor sleep can decrease insulin sensitivity by up to 30%, making your body struggle to process glucose, resulting in fat storage.</p>
          
          <blockquote className="border-l-4 border-accent pl-4 italic my-4 text-muted bg-background/50 p-3 rounded-r-xl">
            "Sleeping 7-8 hours per night optimizes human growth hormone (HGH) secretion, which stimulates tissue repair and supports natural fat burning."
          </blockquote>
          
          <h4 className="font-bold text-foreground mt-2">3. Lowering Cortisol levels</h4>
          <p>Chronic stress and sleeplessness increase cortisol. Cortisol signals the body to accumulate visceral fat, especially around the abdominal organs.</p>
        </div>
      )
    },
    {
      id: 'hydration-guide',
      title: "The Ultimate Guide to Hydration and Caloric Satiety",
      category: "Nutrition",
      readTime: "4 min read",
      author: "Coach Rahul Patel",
      authorTitle: "Head Wellness Coach",
      excerpt: "Did you know mild dehydration is often misidentified as hunger? Master your hydration targets to support digestion and caloric control.",
      image: "https://images.unsplash.com/photo-1548839130-3fd9e274685a?q=80&w=600&auto=format&fit=crop",
      content: (
        <div className="space-y-4">
          <p>Water is the primary medium for lipolysis—the breakdown of fat cells. Being hydrated is not just good for skin; it is a critical metabolic catalyst.</p>
          
          <h4 className="font-bold text-foreground mt-2">1. Distinguishing Dehydration from Hunger</h4>
          <p>The hypothalamus manages both hunger and thirst signals. When dehydrated, it is common to feel a craving for food. Drinking a glass of water first and waiting 15 minutes is a simple, highly effective way to curb artificial hunger.</p>
          
          <h4 className="font-bold text-foreground mt-2">2. Caloric Satiety</h4>
          <p>Consuming 500ml of water 30 minutes before your main meals stretches the stomach wall, signaling the brain that it has volume. Studies show this simple trick increases weight loss rates by up to 44% over 12 weeks.</p>
          
          <h4 className="font-bold text-foreground mt-2">3. Liver Function and Fat Metabolism</h4>
          <p>Your kidneys require sufficient water to filter waste. When dehydrated, the liver has to assist, reducing its capacity to metabolize stored fat efficiently. Keep your water logged above 3.2 liters daily.</p>
        </div>
      )
    },
    {
      id: 'protein-guide',
      title: "Protein Demystified: Meeting Daily Goals on Indian Diets",
      category: "Nutrition",
      readTime: "5 min read",
      author: "Dr. Anjali Sen",
      authorTitle: "Clinical Nutrition Specialist",
      excerpt: "Struggling to hit your protein targets on a vegetarian diet? Learn the exact food combinations to build complete amino acid profiles.",
      image: "https://images.unsplash.com/photo-1574756512586-93e0294ec080?q=80&w=600&auto=format&fit=crop",
      content: (
        <div className="space-y-4">
          <p>One of the largest hurdles in Indian vegetarian diets is achieving optimal protein levels without overshooting carbohydrate and fat limits. Here is how to navigate it:</p>
          
          <h4 className="font-bold text-foreground mt-2">1. The Amino Acid Completeness Rule</h4>
          <p>Vegetarian proteins (pulses, grains) are often deficient in certain essential amino acids like methionine or lysine. To solve this, pair grains and lentils together (e.g. brown rice + Moong dal, or multigrain chapati + chickpea curry) to form a complete amino acid profile.</p>
          
          <h4 className="font-bold text-foreground mt-2">2. Low-Fat Dairy Products</h4>
          <p>Low-fat curd, buttermilk, and low-fat paneer are high-quality sources of complete protein. Consuming Greek yogurt or curd with seeds in the evening offers slow-digesting casein to support overnight recovery.</p>
          
          <h4 className="font-bold text-foreground mt-2">3. Incorporating Soya and Tofu</h4>
          <p>Soya chunks contain 52g of protein per 100g, making them highly cost-effective and protein-dense. Cook soya chunks in tomato-onion dry gravy for a tasty high-protein lunch.</p>
        </div>
      )
    },
    {
      id: 'motivation',
      title: "Cultivating Indomitable Home Fitness Motivation",
      category: "Exercise",
      readTime: "5 min read",
      author: "Coach Rahul Patel",
      authorTitle: "Head Fitness Trainer",
      excerpt: "Relying on motivation is a trap. Learn how to design environmental cues and triggers to establish permanent workout consistency.",
      image: "https://images.unsplash.com/photo-1517838277536-f5f99be501cd?q=80&w=600&auto=format&fit=crop",
      content: (
        <div className="space-y-4">
          <p>Motivation is an emotion—it comes and goes. Habits, systems, and environment are what keep you active when you feel tired. Here is how to build consistency:</p>
          
          <h4 className="font-bold text-foreground mt-2">1. Reduce Friction Points</h4>
          <p>Lay out your workout clothes and yoga mat the night before. If your gear is already sitting in your living room, the brain has less decision fatigue to overcome to start the session.</p>
          
          <h4 className="font-bold text-foreground mt-2">2. Habit Stacking</h4>
          <p>Anchor your home workouts to an existing daily routine. For instance: 'Right after I shut down my work laptop in the evening, I will immediately change into my athletic shorts and complete my 30-minute Beginner circuit.'</p>
          
          <blockquote className="border-l-4 border-accent pl-4 italic my-4 text-muted bg-background/50 p-3 rounded-r-xl">
            "You do not rise to the level of your goals. You fall to the level of your systems."
          </blockquote>
          
          <h4 className="font-bold text-foreground mt-2">3. Celebrate the Streak</h4>
          <p>Establish visible trackers. Use our Streak Counter and Badge list. Unlocking a badge acts as a small, positive dopamine release that reinforces consistency.</p>
        </div>
      )
    },
    {
      id: 'home-workout',
      title: "Essential Rules for Maximizing Home Workouts",
      category: "Exercise",
      readTime: "5 min read",
      author: "Coach Rahul Patel",
      authorTitle: "Head Fitness Trainer",
      excerpt: "No dumbbells? No problem. Learn how to use progressive overload, tempo, and mechanical tension using only bodyweight exercises.",
      image: "https://images.unsplash.com/photo-1599447421416-3414500d18a5?q=80&w=600&auto=format&fit=crop",
      content: (
        <div className="space-y-4">
          <p>Bodyweight training can build significant strength and endurance if you understand the biomechanical rules of progressive overload:</p>
          
          <h4 className="font-bold text-foreground mt-2">1. Adjusting Tempo (Time Under Tension)</h4>
          <p>Instead of rushing squats, drop down slowly over 4 seconds, pause for 2 seconds at the bottom, and stand up. Slowing down the eccentric phase increases mechanical micro-tears in the muscle, stimulating tone and strength.</p>
          
          <h4 className="font-bold text-foreground mt-2">2. Modifying Leverages</h4>
          <p>If push-ups become easy, place your feet on a chair or sofa (Decline Push-ups). This shifts more of your bodyweight load to your chest and shoulders, increasing resistance without weights.</p>
          
          <h4 className="font-bold text-foreground mt-2">3. Minimizing Rest Intervals</h4>
          <p>To drive maximum cardiovascular fitness and fat loss, utilize HIIT models. Rest for a strict 30 seconds between plank shoulder taps, squats, and mountain climbers to keep heart rates elevated.</p>
        </div>
      )
    },
    {
      id: 'mental-health',
      title: "Mindfulness and Stress: The Invisible Weight Loss Blockers",
      category: "Mental Health",
      readTime: "4 min read",
      author: "Dr. Sarah D'Souza",
      authorTitle: "Clinical Psychologist",
      excerpt: "Your mental state directly impacts your weight loss goals. Explore how stress mindfulness curbed cravings and lowered emotional eating.",
      image: "https://images.unsplash.com/photo-1518241353330-0f7941c2d9b5?q=80&w=600&auto=format&fit=crop",
      content: (
        <div className="space-y-4">
          <p>Emotional eating is rarely about actual physical hunger; it is a coping mechanism for stressful emotions. Understanding this psychological connection is crucial for permanent weight control.</p>
          
          <h4 className="font-bold text-foreground mt-2">1. The HALT Method</h4>
          <p>Before opening your kitchen pantry, ask yourself: Am I **H**ungry, **A**ngry, **L**onely, or **T**ired? Identifying the true trigger allows you to seek the right remedy: water, a quick stretch, or calling a friend, rather than calories.</p>
          
          <h4 className="font-bold text-foreground mt-2">2. Deep Breathing and Vagus Nerve Stimulation</h4>
          <p>Daily stressors activate the sympathetic fight-or-flight response. Practicing restorative breathing (like our Corpse Pose or 4-7-8 breathing) stimulates the vagus nerve, immediately signaling the body to stop releasing cortisol.</p>
          
          <h4 className="font-bold text-foreground mt-2">3. Mindful Eating Habit</h4>
          <p>Eat without screens. Turn off your mobile phone and TV while having lunch or dinner. Chew your food 20 times. Eating slowly gives your stomach and satiety hormones the required 20 minutes to communicate fullness to your brain.</p>
        </div>
      )
    }
  ];

  // Filtering Logic
  const filteredArticles = articles.filter(art => {
    const matchesSearch = art.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          art.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || art.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 space-y-10 animate-fade-in-up">
      
      {/* Title */}
      <div className="text-center max-w-3xl mx-auto space-y-2">
        <span className="inline-flex items-center gap-1 rounded-full bg-accent/10 border border-accent/20 px-3 py-1 text-xs font-bold text-accent">
          <BookOpen className="h-3.5 w-3.5" />
          Wellness & Science Blog
        </span>
        <h1 className="font-heading text-4xl font-extrabold tracking-tight text-foreground sm:text-5xl">
          Health Education Center
        </h1>
        <p className="text-xs sm:text-sm text-muted max-w-xl mx-auto leading-relaxed">
          Knowledge is the key to consistency. Read research-backed guides on nutrition, bodyweight fitness, hormones, sleep cycles, and mindfulness.
        </p>
      </div>

      {/* Filter and Search Bar */}
      <div className="flex flex-col md:flex-row items-center justify-between gap-4 border-b border-card-border pb-6">
        
        {/* Category Filters */}
        <div className="flex bg-background border border-card-border rounded-xl p-1 w-full md:w-auto overflow-x-auto">
          {['All', 'Nutrition', 'Exercise', 'Lifestyle', 'Mental Health'].map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-lg px-4 py-2 text-xs font-bold cursor-pointer transition-all whitespace-nowrap ${
                selectedCategory === cat
                  ? 'bg-accent text-white font-extrabold shadow-sm'
                  : 'text-muted hover:text-foreground'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Search Input */}
        <div className="relative w-full md:w-72 shrink-0">
          <input
            type="text"
            placeholder="Search articles..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-xl border border-card-border bg-card pl-9 pr-4 py-2 text-xs text-foreground focus:border-accent focus:outline-none transition-colors"
          />
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted" />
        </div>

      </div>

      {/* Articles Grid */}
      {filteredArticles.length === 0 ? (
        <div className="text-center py-12 space-y-3">
          <p className="text-sm text-muted">No articles found matching your criteria.</p>
          <button 
            onClick={() => { setSearchQuery(''); setSelectedCategory('All'); }}
            className="inline-flex h-9 items-center justify-center rounded-lg border border-card-border bg-card px-4 text-xs font-bold text-foreground hover:bg-foreground/5 cursor-pointer"
          >
            Clear Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredArticles.map((art) => (
            <div 
              key={art.id} 
              className="material-card flex flex-col justify-between overflow-hidden hover:scale-[1.01] transition-all duration-300"
            >
              <div className="space-y-4">
                {/* Visual Header */}
                <div 
                  className="h-44 w-full bg-cover bg-center border-b border-card-border image-overlay relative"
                  style={{ backgroundImage: `url(${art.image})` }}
                >
                  <span className="absolute top-4 left-4 rounded bg-accent/90 border border-white/10 px-2 py-0.5 text-[9px] font-bold text-white uppercase z-10">
                    {art.category}
                  </span>
                </div>

                {/* Excerpt and Title */}
                <div className="px-5 space-y-2.5">
                  <div className="flex items-center gap-4 text-[10px] text-muted font-bold uppercase tracking-wider">
                    <span className="flex items-center gap-1"><User className="h-3 w-3" /> {art.author}</span>
                    <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {art.readTime}</span>
                  </div>

                  <h3 className="font-heading text-base font-extrabold text-foreground leading-tight hover:text-accent transition-colors">
                    {art.title}
                  </h3>
                  
                  <p className="text-[11px] text-muted leading-relaxed">
                    {art.excerpt}
                  </p>
                </div>
              </div>

              {/* Action Button */}
              <div className="px-5 pb-5 pt-4 border-t border-card-border mt-5 flex items-center justify-between">
                <span className="text-[10px] text-muted italic font-medium">{art.authorTitle}</span>
                <button
                  onClick={() => setSelectedArticle(art)}
                  className="inline-flex items-center gap-1 text-xs font-bold text-accent hover:text-accent-hover transition-colors group cursor-pointer"
                >
                  Read More 
                  <ArrowRight className="h-3.5 w-3.5 group-hover:translate-x-0.5 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Full Article Modal Overlay */}
      {selectedArticle && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-md p-4 animate-fade-in-up">
          <div className="w-full max-w-2xl rounded-3xl border border-card-border bg-card shadow-2xl relative overflow-hidden flex flex-col max-h-[85vh]">
            
            {/* Top Fixed Control bar */}
            <div className="flex items-center justify-between p-4 border-b border-card-border bg-card z-10">
              <button
                onClick={() => setSelectedArticle(null)}
                className="inline-flex items-center gap-1 text-xs font-bold text-muted hover:text-foreground transition-colors cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" /> Back to Blog
              </button>
              <button
                onClick={() => setSelectedArticle(null)}
                className="flex h-8 w-8 items-center justify-center rounded-full border border-card-border bg-card text-muted hover:text-foreground transition-colors cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Scrollable Article Body */}
            <div className="overflow-y-auto flex-1">
              
              {/* Graphic Banner */}
              <div 
                className="h-56 sm:h-64 w-full bg-cover bg-center border-b border-card-border image-overlay relative"
                style={{ backgroundImage: `url(${selectedArticle.image})` }}
              >
                <div className="image-overlay-content p-6 h-full flex flex-col justify-end">
                  <span className="rounded bg-accent px-2 py-0.5 text-[9px] font-bold text-white uppercase w-fit">
                    {selectedArticle.category}
                  </span>
                  <h2 className="font-heading text-xl sm:text-2xl font-black text-white mt-1.5 max-w-xl leading-tight">
                    {selectedArticle.title}
                  </h2>
                </div>
              </div>

              {/* Text content details */}
              <div className="p-6 sm:p-8 space-y-6">
                
                {/* Author card details */}
                <div className="flex items-center gap-3 rounded-2xl border border-card-border bg-background p-3.5 shadow-xs">
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-accent/20 text-xs font-black text-accent uppercase">
                    {selectedArticle.author.split(' ').map(n=>n[0]).join('')}
                  </div>
                  <div>
                    <strong className="text-xs font-bold text-foreground block">{selectedArticle.author}</strong>
                    <span className="text-[10px] text-muted block font-semibold mt-0.5">{selectedArticle.authorTitle} • {selectedArticle.readTime}</span>
                  </div>
                </div>

                {/* Article dynamic rich content */}
                <div className="text-xs text-muted leading-relaxed space-y-4">
                  {selectedArticle.content}
                </div>

              </div>
            </div>

            {/* Bottom info footer */}
            <div className="bg-background border-t border-card-border p-4 text-center text-[10px] text-muted">
              *The information shared above is science-grounded. Consult your primary nutritionist for specific therapeutic requirements.
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
