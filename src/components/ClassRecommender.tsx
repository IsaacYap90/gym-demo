'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Brain, ChevronRight, RotateCcw } from 'lucide-react'

const questions = [
  { q: 'What\'s your primary fitness goal?', opts: ['Lose Weight', 'Build Strength', 'Learn Self-Defense', 'Competition Prep', 'Stress Relief'] },
  { q: 'What\'s your experience level?', opts: ['Complete Beginner', 'Some Experience', 'Intermediate', 'Advanced', 'Pro/Competitive'] },
  { q: 'What training style excites you?', opts: ['Striking (Punches & Kicks)', 'Grappling (Ground Work)', 'High-Intensity Cardio', 'Mind-Body Balance', 'Mixed / Everything'] },
  { q: 'How many times per week can you train?', opts: ['1-2 times', '3-4 times', '5+ times', 'Flexible / Weekends', 'Daily'] },
  { q: 'What intensity level do you prefer?', opts: ['Low — Ease in', 'Medium — Solid workout', 'High — Push limits', 'Extreme — Competitor level', 'Varies — Mix it up'] },
]

const recommendations: Record<string, { cls: string; why: string }> = {
  'Lose Weight': { cls: 'CrossFit', why: 'High-calorie burn with varied functional movements perfect for weight loss.' },
  'Build Strength': { cls: 'Strength & Conditioning', why: 'Focused strength training with progressive overload for maximum gains.' },
  'Learn Self-Defense': { cls: 'Muay Thai', why: 'The art of 8 limbs — striking with fists, elbows, knees & shins.' },
  'Competition Prep': { cls: 'BJJ', why: 'Technical ground game mastery for competition-level grappling.' },
  'Stress Relief': { cls: 'Boxing', why: 'Nothing beats stress like hitting the heavy bag with proper technique.' },
}

export default function ClassRecommender() {
  const [step, setStep] = useState(0)
  const [answers, setAnswers] = useState<string[]>([])
  const [started, setStarted] = useState(false)
  const [leadForm, setLeadForm] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleAnswer = (opt: string) => {
    const newAnswers = [...answers, opt]
    setAnswers(newAnswers)
    if (step < questions.length - 1) {
      setStep(step + 1)
    } else {
      setLeadForm(true)
    }
  }

  const result = answers[0] ? recommendations[answers[0]] : null
  const reset = () => { setStep(0); setAnswers([]); setStarted(false); setLeadForm(false); setSubmitted(false) }

  return (
    <section className="py-20 px-4 bg-gradient-to-b from-dark to-darker" id="recommender">
      <div className="max-w-3xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
          <div className="inline-flex items-center gap-2 bg-primary/10 border border-primary/20 px-4 py-2 rounded-full mb-4">
            <Brain size={18} className="text-primary" />
            <span className="text-primary text-sm font-semibold uppercase tracking-wider">AI Class Recommender</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-black uppercase">Find Your <span className="text-primary">Fight</span></h2>
          <p className="text-gray-light mt-3">Answer 5 quick questions and we&apos;ll match you with the perfect class.</p>
        </motion.div>

        <div className="bg-gray-dark/50 border border-white/5 rounded-xl p-6 md:p-10 min-h-[300px]">
          <AnimatePresence mode="wait">
            {!started ? (
              <motion.div key="start" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="text-center py-10">
                <button onClick={() => setStarted(true)} className="bg-primary hover:bg-primary-dark text-white font-bold uppercase tracking-wider px-10 py-4 text-lg transition-all hover:scale-105 flex items-center gap-2 mx-auto">
                  Start Quiz <ChevronRight size={20} />
                </button>
              </motion.div>
            ) : !leadForm ? (
              <motion.div key={step} initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -30 }} transition={{ duration: 0.3 }}>
                <div className="flex justify-between items-center mb-6">
                  <span className="text-xs uppercase tracking-widest text-gray-light">Question {step + 1} of {questions.length}</span>
                  <div className="flex gap-1">
                    {questions.map((_, i) => (
                      <div key={i} className={`w-8 h-1 rounded-full ${i <= step ? 'bg-primary' : 'bg-white/10'}`} />
                    ))}
                  </div>
                </div>
                <h3 className="text-2xl font-bold mb-6">{questions[step].q}</h3>
                <div className="grid gap-3">
                  {questions[step].opts.map(opt => (
                    <button key={opt} onClick={() => handleAnswer(opt)} className="text-left px-5 py-4 bg-white/5 hover:bg-primary/20 border border-white/10 hover:border-primary/40 rounded-lg transition-all hover:translate-x-1 font-medium">
                      {opt}
                    </button>
                  ))}
                </div>
              </motion.div>
            ) : !submitted ? (
              <motion.div key="lead" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}>
                <div className="text-center mb-6">
                  <h3 className="text-2xl font-bold">Your Result is Ready! 🔥</h3>
                  <p className="text-gray-light mt-2">Enter your details to see your recommended class.</p>
                </div>
                <form onSubmit={(e) => { e.preventDefault(); setSubmitted(true) }} className="grid gap-4 max-w-sm mx-auto">
                  <input type="text" placeholder="Your Name" required className="bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:border-primary focus:outline-none transition-colors" />
                  <input type="email" placeholder="Email" required className="bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:border-primary focus:outline-none transition-colors" />
                  <button type="submit" className="bg-primary hover:bg-primary-dark text-white font-bold uppercase tracking-wider py-3 rounded-lg transition-all hover:scale-105">
                    Reveal My Class →
                  </button>
                </form>
              </motion.div>
            ) : (
              <motion.div key="result" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-6">
                <p className="text-primary uppercase tracking-widest text-sm mb-2">We Recommend</p>
                <h3 className="text-4xl font-black uppercase mb-3">{result?.cls}</h3>
                <p className="text-gray-light max-w-md mx-auto mb-6">{result?.why}</p>
                <div className="flex gap-4 justify-center flex-wrap">
                  <a href="#trial" className="bg-primary hover:bg-primary-dark text-white font-bold uppercase tracking-wider px-6 py-3 transition-all hover:scale-105">Book Free Trial</a>
                  <button onClick={reset} className="flex items-center gap-2 border border-white/20 hover:border-primary px-6 py-3 font-bold uppercase tracking-wider transition-all">
                    <RotateCcw size={16} /> Retake
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
