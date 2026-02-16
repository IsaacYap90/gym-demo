'use client'
import { motion } from 'framer-motion'
import { Clock, Flame, User } from 'lucide-react'

const classes = [
  { name: 'Muay Thai', schedule: 'Mon/Wed/Fri 7PM', level: 'All Levels', coach: 'Coach Nak', emoji: '🥊', desc: 'The art of 8 limbs. Master strikes using fists, elbows, knees & shins.', color: 'from-red-600 to-red-800' },
  { name: 'BJJ', schedule: 'Tue/Thu 7PM, Sat 10AM', level: 'Beginner–Advanced', coach: 'Coach Renzo', emoji: '🥋', desc: 'Ground fighting & submissions. Leverage technique over brute strength.', color: 'from-blue-600 to-blue-800' },
  { name: 'Boxing', schedule: 'Mon–Fri 6PM', level: 'All Levels', coach: 'Coach Ali', emoji: '🥊', desc: 'Sweet science of the ring. Footwork, combos & defensive mastery.', color: 'from-yellow-600 to-yellow-800' },
  { name: 'Strength & Conditioning', schedule: 'Mon/Wed/Fri 8AM', level: 'Intermediate+', coach: 'Coach Tank', emoji: '🏋️', desc: 'Build raw power. Olympic lifts, compound movements & progressive overload.', color: 'from-green-600 to-green-800' },
  { name: 'Yoga', schedule: 'Tue/Thu/Sat 8AM', level: 'All Levels', coach: 'Coach Maya', emoji: '🧘', desc: 'Recovery & flexibility. Essential for fighters and desk warriors alike.', color: 'from-purple-600 to-purple-800' },
  { name: 'CrossFit', schedule: 'Mon–Sat 6:30AM', level: 'All Levels', coach: 'Coach Rex', emoji: '💪', desc: 'High-intensity functional fitness. Different WOD every day.', color: 'from-orange-600 to-orange-800' },
]

export default function Classes() {
  return (
    <section id="classes" className="py-20 px-4 bg-darker">
      <div className="max-w-7xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
          <p className="text-primary uppercase tracking-[0.3em] text-sm mb-3 font-semibold">Train Like a Warrior</p>
          <h2 className="text-4xl md:text-5xl font-black uppercase">Our <span className="text-primary">Classes</span></h2>
        </motion.div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {classes.map((c, i) => (
            <motion.div key={c.name} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="group bg-gray-dark/50 border border-white/5 rounded-xl overflow-hidden hover:border-primary/30 transition-all hover:-translate-y-1">
              <div className={`h-2 bg-gradient-to-r ${c.color}`} />
              <div className="p-6">
                <div className="text-4xl mb-3">{c.emoji}</div>
                <h3 className="text-2xl font-black uppercase mb-2">{c.name}</h3>
                <p className="text-gray-light text-sm mb-4">{c.desc}</p>
                <div className="space-y-2 text-sm">
                  <div className="flex items-center gap-2 text-gray-light"><Clock size={14} className="text-primary" />{c.schedule}</div>
                  <div className="flex items-center gap-2 text-gray-light"><Flame size={14} className="text-primary" />{c.level}</div>
                  <div className="flex items-center gap-2 text-gray-light"><User size={14} className="text-primary" />{c.coach}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
