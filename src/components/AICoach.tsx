'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Sparkles, Bot, Dumbbell, Utensils, Activity, Droplets, Flame, CheckCircle2, RefreshCw } from 'lucide-react';

export const AICoach: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'bmi' | 'calories' | 'workout' | 'diet' | 'water'>('bmi');

  // BMI State
  const [heightCm, setHeightCm] = useState(178);
  const [weightKg, setWeightKg] = useState(78);
  const bmiValue = parseFloat((weightKg / ((heightCm / 100) * (heightCm / 100))).toFixed(1));

  const getBmiCategory = (val: number) => {
    if (val < 18.5) return { category: 'Underweight', color: 'text-blue-400' };
    if (val < 24.9) return { category: 'Optimal Athletic Range', color: 'text-emerald-400' };
    if (val < 29.9) return { category: 'Overweight', color: 'text-amber-400' };
    return { category: 'High Mass Range', color: 'text-purple-400' };
  };

  // Calories & Protein State
  const [activityLevel, setActivityLevel] = useState<'moderate' | 'high' | 'extreme'>('high');
  const [fitnessGoal, setFitnessGoal] = useState<'recomp' | 'cut' | 'bulk'>('recomp');

  const bmr = 10 * weightKg + 6.25 * heightCm - 5 * 25 + 5;
  const activityMultiplier = activityLevel === 'moderate' ? 1.55 : activityLevel === 'high' ? 1.725 : 1.9;
  const baseTdee = Math.round(bmr * activityMultiplier);

  const targetCalories = fitnessGoal === 'cut' ? baseTdee - 500 : fitnessGoal === 'bulk' ? baseTdee + 400 : baseTdee;
  const proteinGrams = Math.round(weightKg * (fitnessGoal === 'bulk' ? 2.2 : 2.0));

  // AI Workout State
  const [aiWorkoutGenerated, setAiWorkoutGenerated] = useState(false);
  const [isGeneratingWorkout, setIsGeneratingWorkout] = useState(false);

  // AI Diet State
  const [aiDietGenerated, setAiDietGenerated] = useState(false);
  const [isGeneratingDiet, setIsGeneratingDiet] = useState(false);

  // Water State
  const waterTargetLiters = (weightKg * 0.035).toFixed(1);
  const [waterReminderActive, setWaterReminderActive] = useState(true);

  const handleGenerateWorkout = () => {
    setIsGeneratingWorkout(true);
    setTimeout(() => {
      setIsGeneratingWorkout(false);
      setAiWorkoutGenerated(true);
    }, 800);
  };

  const handleGenerateDiet = () => {
    setIsGeneratingDiet(true);
    setTimeout(() => {
      setIsGeneratingDiet(false);
      setAiDietGenerated(true);
    }, 800);
  };

  return (
    <section id="ai-coach" className="py-16 sm:py-24 bg-[#0B0910] relative overflow-hidden">
      {/* Background Lighting */}
      <div className="absolute top-1/3 right-0 w-[300px] sm:w-[500px] h-[300px] sm:h-[500px] bg-[#6E3482]/20 rounded-full blur-[100px] sm:blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-3 sm:space-y-4 mb-12 sm:mb-16">
          <div className="inline-flex items-center gap-2 px-3 sm:px-4 py-1.5 rounded-full bg-gradient-to-r from-[#49225B] to-[#6E3482] border border-[#A56ABD]/40 text-[10px] sm:text-xs font-bold text-[#E7DBEF] uppercase tracking-wider glow-purple-sm">
            <Bot className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#A56ABD]" />
            <span>Next-Gen Athletic Intelligence</span>
          </div>
          <h2 className="font-heading font-extrabold text-2xl xs:text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight">
            Absolute <span className="text-gradient-purple">AI Fitness Coach</span>
          </h2>
          <p className="text-xs sm:text-sm md:text-base text-[#E7DBEF]/80 max-w-2xl mx-auto">
            Powered by advanced biometric algorithms to generate hyper-personalized workout plans,
            diet blueprints, and real-time metabolic recommendations.
          </p>
        </div>

        {/* Feature Check Grid: Responsive Ribbon on Mobile/Tablet (< 1024px), Desktop Grid (>= 1024px) */}
        <div className="flex lg:grid lg:grid-cols-7 gap-2.5 sm:gap-3 mb-10 sm:mb-12 overflow-x-auto no-scrollbar snap-x snap-mandatory -mx-4 px-4 sm:-mx-6 sm:px-6 lg:mx-0 lg:px-0 py-1">
          {[
            'AI Workout Generator',
            'AI Diet Planner',
            'BMI Calculator',
            'Daily Calories',
            'Protein Requirement',
            'Water Intake Reminder',
            'Workout Suggestions',
          ].map((feat, idx) => (
            <div key={idx} className="shrink-0 snap-center min-w-[170px] lg:min-w-0 glass-card p-2.5 sm:p-3 rounded-xl flex items-center gap-2 border border-white/10 text-xs font-semibold text-[#E7DBEF]">
              <CheckCircle2 className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-[#A56ABD] shrink-0" />
              <span className="truncate">{feat}</span>
            </div>
          ))}
        </div>

        {/* Video Feature Banner */}
        <div className="relative w-full h-[200px] xs:h-[260px] sm:h-[340px] md:h-[420px] rounded-3xl overflow-hidden mb-12 sm:mb-16 border border-white/10 glass-card shadow-2xl">
          <video
            autoPlay
            muted
            loop
            playsInline
            className="absolute inset-0 w-full h-full object-cover"
          >
            <source src="/videos/remove_zoom_in_zoom_out_effect (online-video-cutter.com).mp4" type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B0910]/80 via-transparent to-transparent" />
        </div>

        {/* Main Interactive Suite Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch">

          {/* Left Column: Futuristic Muscle Anatomy Illustration */}
          <div className="lg:col-span-5 glass-card p-5 sm:p-6 rounded-3xl border border-white/15 flex flex-col justify-between items-center text-center relative overflow-hidden">
            <div className="w-full flex items-center justify-between mb-4">
              <span className="text-[11px] sm:text-xs font-bold uppercase tracking-wider text-[#A56ABD] flex items-center gap-1.5">
                <Activity className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                Biomechanical Muscle Map
              </span>
              <span className="px-2 sm:px-2.5 py-0.5 sm:py-1 text-[9px] sm:text-[10px] font-extrabold uppercase rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                Live Scanner
              </span>
            </div>

            {/* User Provided Muscle Anatomy Model Image */}
            <div className="relative w-full h-[280px] xs:h-[340px] sm:h-[400px] rounded-2xl overflow-hidden my-2 border border-white/10">
              <Image
                src="/images/anatomy-model.jpg"
                alt="Absolute Fitness AI Muscle Anatomy Model"
                fill
                className="object-contain"
                sizes="(max-width: 1024px) 100vw, 40vw"
              />
              {/* Scanline overlay effect */}
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#A56ABD]/10 to-transparent animate-pulse pointer-events-none" />
            </div>

            <div className="w-full pt-4 border-t border-white/10 text-left">
              <h4 className="text-sm font-bold text-white font-heading">Active Muscle Fiber Targeting</h4>
              <p className="text-xs text-[#E7DBEF]/70 mt-1">
                Optimized for Pectus, Rectus Abdominis, Deltoids & Quadriceps kinetic chains.
              </p>
            </div>
          </div>

          {/* Right Column: AI Calculator & Planner Suite */}
          <div className="lg:col-span-7 glass-card p-5 sm:p-8 rounded-3xl border border-white/15 flex flex-col justify-between">

            {/* Tool Selection Tabs */}
            <div className="flex overflow-x-auto no-scrollbar snap-x gap-1.5 sm:gap-2 pb-5 sm:pb-6 border-b border-white/10 -mx-2 px-2 sm:mx-0 sm:px-0">
              <button
                onClick={() => setActiveTab('bmi')}
                className={`shrink-0 snap-center px-3 sm:px-4 py-2 text-[11px] sm:text-xs font-bold rounded-xl transition-all flex items-center gap-1.5 ${activeTab === 'bmi'
                  ? 'bg-[#A56ABD] text-white shadow-[0_0_15px_rgba(165,106,189,0.5)]'
                  : 'bg-white/5 text-[#E7DBEF]/70 hover:bg-white/10'
                  }`}
              >
                <Activity className="w-3.5 h-3.5" />
                BMI & Body Comp
              </button>

              <button
                onClick={() => setActiveTab('calories')}
                className={`shrink-0 snap-center px-3 sm:px-4 py-2 text-[11px] sm:text-xs font-bold rounded-xl transition-all flex items-center gap-1.5 ${activeTab === 'calories'
                  ? 'bg-[#A56ABD] text-white shadow-[0_0_15px_rgba(165,106,189,0.5)]'
                  : 'bg-white/5 text-[#E7DBEF]/70 hover:bg-white/10'
                  }`}
              >
                <Flame className="w-3.5 h-3.5" />
                Calories & Protein
              </button>

              <button
                onClick={() => setActiveTab('workout')}
                className={`shrink-0 snap-center px-3 sm:px-4 py-2 text-[11px] sm:text-xs font-bold rounded-xl transition-all flex items-center gap-1.5 ${activeTab === 'workout'
                  ? 'bg-[#A56ABD] text-white shadow-[0_0_15px_rgba(165,106,189,0.5)]'
                  : 'bg-white/5 text-[#E7DBEF]/70 hover:bg-white/10'
                  }`}
              >
                <Dumbbell className="w-3.5 h-3.5" />
                AI Workout Plan
              </button>

              <button
                onClick={() => setActiveTab('diet')}
                className={`shrink-0 snap-center px-3 sm:px-4 py-2 text-[11px] sm:text-xs font-bold rounded-xl transition-all flex items-center gap-1.5 ${activeTab === 'diet'
                  ? 'bg-[#A56ABD] text-white shadow-[0_0_15px_rgba(165,106,189,0.5)]'
                  : 'bg-white/5 text-[#E7DBEF]/70 hover:bg-white/10'
                  }`}
              >
                <Utensils className="w-3.5 h-3.5" />
                AI Diet Plan
              </button>

              <button
                onClick={() => setActiveTab('water')}
                className={`shrink-0 snap-center px-3 sm:px-4 py-2 text-[11px] sm:text-xs font-bold rounded-xl transition-all flex items-center gap-1.5 ${activeTab === 'water'
                  ? 'bg-[#A56ABD] text-white shadow-[0_0_15px_rgba(165,106,189,0.5)]'
                  : 'bg-white/5 text-[#E7DBEF]/70 hover:bg-white/10'
                  }`}
              >
                <Droplets className="w-3.5 h-3.5" />
                Hydration Tracker
              </button>
            </div>

            {/* TAB CONTENT 1: BMI CALCULATOR */}
            {activeTab === 'bmi' && (
              <div className="space-y-6 my-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-[#E7DBEF] flex justify-between">
                      <span>Height</span>
                      <span className="text-[#A56ABD] font-mono">{heightCm} cm</span>
                    </label>
                    <input
                      type="range"
                      min="140"
                      max="220"
                      value={heightCm}
                      onChange={(e) => setHeightCm(Number(e.target.value))}
                      className="w-full accent-[#A56ABD] cursor-pointer"
                    />
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-[#E7DBEF] flex justify-between">
                      <span>Weight</span>
                      <span className="text-[#A56ABD] font-mono">{weightKg} kg</span>
                    </label>
                    <input
                      type="range"
                      min="40"
                      max="150"
                      value={weightKg}
                      onChange={(e) => setWeightKg(Number(e.target.value))}
                      className="w-full accent-[#A56ABD] cursor-pointer"
                    />
                  </div>
                </div>

                {/* BMI Result Display */}
                <div className="glass-card p-5 sm:p-6 rounded-2xl border border-white/10 flex items-center justify-between gap-4">
                  <div>
                    <span className="text-xs text-[#E7DBEF]/60 block font-medium">Calculated BMI Score</span>
                    <span className="font-heading font-black text-3xl sm:text-4xl text-white">{bmiValue}</span>
                    <span className={`block text-xs font-bold mt-1 ${getBmiCategory(bmiValue).color}`}>
                      {getBmiCategory(bmiValue).category}
                    </span>
                  </div>

                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full border-4 border-[#6E3482] flex items-center justify-center p-2 bg-[#49225B]/40 glow-purple-sm shrink-0">
                    <Sparkles className="w-6 h-6 sm:w-8 sm:h-8 text-[#A56ABD]" />
                  </div>
                </div>
              </div>
            )}

            {/* TAB CONTENT 2: CALORIES & PROTEIN */}
            {activeTab === 'calories' && (
              <div className="space-y-6 my-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-[#E7DBEF]">Fitness Primary Goal</label>
                    <select
                      value={fitnessGoal}
                      onChange={(e: any) => setFitnessGoal(e.target.value)}
                      className="w-full bg-[#0B0910] border border-white/15 rounded-xl p-2.5 text-xs text-white focus:border-[#A56ABD] outline-none"
                    >
                      <option value="recomp">Body Recomposition</option>
                      <option value="cut">Accelerated Fat Loss (Cut)</option>
                      <option value="bulk">Lean Muscle Bulk</option>
                    </select>
                  </div>

                  <div className="space-y-2">
                    <label className="text-xs font-bold text-[#E7DBEF]">Weekly Activity Level</label>
                    <select
                      value={activityLevel}
                      onChange={(e: any) => setActivityLevel(e.target.value)}
                      className="w-full bg-[#0B0910] border border-white/15 rounded-xl p-2.5 text-xs text-white focus:border-[#A56ABD] outline-none"
                    >
                      <option value="moderate">3-4 Workouts / Week</option>
                      <option value="high">5-6 Workouts / Week (High)</option>
                      <option value="extreme">Daily Heavy Athletic Training</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                  <div className="glass-card p-4 sm:p-5 rounded-2xl border border-white/10 text-center">
                    <span className="text-xs text-[#E7DBEF]/60 font-medium">Daily Calorie Target</span>
                    <h3 className="font-heading font-black text-2xl sm:text-3xl text-amber-400 mt-1">{targetCalories}</h3>
                    <span className="text-[10px] text-[#E7DBEF]/50">kcal / day</span>
                  </div>

                  <div className="glass-card p-4 sm:p-5 rounded-2xl border border-white/10 text-center">
                    <span className="text-xs text-[#E7DBEF]/60 font-medium">Protein Requirement</span>
                    <h3 className="font-heading font-black text-2xl sm:text-3xl text-[#A56ABD] mt-1">{proteinGrams}g</h3>
                    <span className="text-[10px] text-[#E7DBEF]/50">grams / day</span>
                  </div>
                </div>
              </div>
            )}

            {/* TAB CONTENT 3: AI WORKOUT GENERATOR */}
            {activeTab === 'workout' && (
              <div className="space-y-4 my-4">
                <p className="text-xs text-[#E7DBEF]/80">
                  Generate an instant 4-day hyper-targeted workout split based on your biometric profile ({weightKg}kg, {heightCm}cm).
                </p>

                {aiWorkoutGenerated ? (
                  <div className="space-y-3 bg-white/5 p-4 rounded-2xl border border-[#A56ABD]/40 text-xs">
                    <div className="flex items-center justify-between text-[#A56ABD] font-bold">
                      <span className="flex items-center gap-1">
                        <Sparkles className="w-4 h-4" /> AI Generated Routine
                      </span>
                      <button onClick={handleGenerateWorkout} className="text-white hover:underline flex items-center gap-1">
                        <RefreshCw className="w-3 h-3" /> Regenerate
                      </button>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-left pt-2">
                      <div className="bg-[#0B0910] p-2.5 rounded-xl border border-white/10">
                        <span className="text-[#A56ABD] font-bold block">Day 1: Heavy Chest & Triceps</span>
                        <span className="text-[10px] text-[#E7DBEF]/70">Incline Press 4x8 • Dips 3x12</span>
                      </div>
                      <div className="bg-[#0B0910] p-2.5 rounded-xl border border-white/10">
                        <span className="text-[#A56ABD] font-bold block">Day 2: Back Width & Biceps</span>
                        <span className="text-[10px] text-[#E7DBEF]/70">Weighted Pullups 4x6 • Rows 3x10</span>
                      </div>
                      <div className="bg-[#0B0910] p-2.5 rounded-xl border border-white/10">
                        <span className="text-[#A56ABD] font-bold block">Day 3: Quads & Hamstrings</span>
                        <span className="text-[10px] text-[#E7DBEF]/70">Barbell Squats 4x6 • RDL 3x10</span>
                      </div>
                      <div className="bg-[#0B0910] p-2.5 rounded-xl border border-white/10">
                        <span className="text-[#A56ABD] font-bold block">Day 4: Shoulders & Abs</span>
                        <span className="text-[10px] text-[#E7DBEF]/70">Military Press 4x8 • Hanging Raises</span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <button
                    onClick={handleGenerateWorkout}
                    disabled={isGeneratingWorkout}
                    className="w-full gradient-purple-btn py-3.5 sm:py-4 text-xs font-bold text-white rounded-2xl glow-purple flex items-center justify-center gap-2"
                  >
                    {isGeneratingWorkout ? (
                      <>
                        <RefreshCw className="w-4 h-4 animate-spin" />
                        <span>Synthesizing Workout Plan...</span>
                      </>
                    ) : (
                      <>
                        <Bot className="w-4 h-4" />
                        <span>Generate AI Workout Plan Now</span>
                      </>
                    )}
                  </button>
                )}
              </div>
            )}

            {/* TAB CONTENT 4: AI DIET PLANNER */}
            {activeTab === 'diet' && (
              <div className="space-y-4 my-4">
                <p className="text-xs text-[#E7DBEF]/80">
                  Calculates macro splits for optimum protein synthesis and energy retention.
                </p>

                {aiDietGenerated ? (
                  <div className="space-y-3 bg-white/5 p-4 rounded-2xl border border-[#A56ABD]/40 text-xs">
                    <div className="flex items-center justify-between text-[#A56ABD] font-bold">
                      <span className="flex items-center gap-1">
                        <Utensils className="w-4 h-4" /> AI Blueprint ({targetCalories} kcal)
                      </span>
                      <button onClick={handleGenerateDiet} className="text-white hover:underline flex items-center gap-1">
                        <RefreshCw className="w-3 h-3" /> Regenerate
                      </button>
                    </div>
                    <div className="space-y-2 text-left pt-2">
                      <div className="bg-[#0B0910] p-2.5 rounded-xl border border-white/10 flex justify-between items-center gap-2">
                        <span className="font-bold text-white shrink-0">Meal 1 (Post-Workout):</span>
                        <span className="text-[11px] text-[#E7DBEF]/80 text-right">Whey Isolate + Oats & Blueberries</span>
                      </div>
                      <div className="bg-[#0B0910] p-2.5 rounded-xl border border-white/10 flex justify-between items-center gap-2">
                        <span className="font-bold text-white shrink-0">Meal 2 (Lunch):</span>
                        <span className="text-[11px] text-[#E7DBEF]/80 text-right">Grilled Chicken Breast + Jasmine Rice</span>
                      </div>
                      <div className="bg-[#0B0910] p-2.5 rounded-xl border border-white/10 flex justify-between items-center gap-2">
                        <span className="font-bold text-white shrink-0">Meal 3 (Dinner):</span>
                        <span className="text-[11px] text-[#E7DBEF]/80 text-right">Wild Atlantic Salmon + Sweet Potato</span>
                      </div>
                    </div>
                  </div>
                ) : (
                  <button
                    onClick={handleGenerateDiet}
                    disabled={isGeneratingDiet}
                    className="w-full gradient-purple-btn py-3.5 sm:py-4 text-xs font-bold text-white rounded-2xl glow-purple flex items-center justify-center gap-2"
                  >
                    {isGeneratingDiet ? (
                      <>
                        <RefreshCw className="w-4 h-4 animate-spin" />
                        <span>Creating Diet Blueprint...</span>
                      </>
                    ) : (
                      <>
                        <Utensils className="w-4 h-4" />
                        <span>Generate AI Diet Plan Now</span>
                      </>
                    )}
                  </button>
                )}
              </div>
            )}

            {/* TAB CONTENT 5: WATER REMINDER */}
            {activeTab === 'water' && (
              <div className="space-y-4 my-4">
                <div className="glass-card p-5 sm:p-6 rounded-2xl border border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div className="text-center sm:text-left">
                    <span className="text-xs text-[#E7DBEF]/60 font-medium">Recommended Daily Hydration</span>
                    <h3 className="font-heading font-black text-3xl sm:text-4xl text-cyan-400 mt-1">{waterTargetLiters} L</h3>
                    <span className="text-[10px] text-[#E7DBEF]/60">Based on your {weightKg}kg mass</span>
                  </div>

                  <button
                    onClick={() => setWaterReminderActive(!waterReminderActive)}
                    className={`w-full sm:w-auto px-4 py-2.5 rounded-xl text-xs font-bold transition-all border ${waterReminderActive
                      ? 'bg-cyan-500/20 text-cyan-300 border-cyan-500/40 glow-purple-sm'
                      : 'bg-white/5 text-[#E7DBEF]/50 border-white/10'
                      }`}
                  >
                    {waterReminderActive ? '🔔 Reminders ACTIVE' : '🔕 Enable Reminders'}
                  </button>
                </div>
              </div>
            )}

            {/* AI Suggestion Footer Banner */}
            <div className="pt-4 sm:pt-6 border-t border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs text-[#E7DBEF]/80">
                <Sparkles className="w-4 h-4 text-[#A56ABD] shrink-0" />
                <span className="text-[11px] sm:text-xs">AI Recommendation: Combine Powerlifting with High-Protein Diet for optimal mass.</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};

