'use client'
import { motion } from 'framer-motion'
import { Award, Trophy, Target } from 'lucide-react'

const coaches = [
  { name: 'Coach Nak', specialty: 'Muay Thai', credentials: 'Former Lumpinee Stadium Champion', record: '47-6-0', bio: '15 years coaching experience. Trained fighters across Asia.', icon: '🇹🇭' },
  { name: 'Coach Renzo', specialty: 'Brazilian Jiu-Jitsu', credentials: 'IBJJF Black Belt 3rd Degree', record: '200+ competition wins', bio: 'Pan Asian champion. Specialized in no-gi and competition prep.', icon: '🇧🇷' },
  { name: 'Coach Ali', specialty: 'Boxing', credentials: 'Former National Team Coach', record: '32-3-0', bio: 'Olympic training methodology. Develops world-class footwork & defense.', icon: '🥇' },
  { name: 'Coach Maya', specialty: 'Yoga & S&C', credentials: 'RYT-500, CSCS Certified', record: '10 years experience', bio: 'Specializes in fighter recovery, mobility & athletic performance.', icon: '🧘' },
]

export default function Coaches() {
  return (
    <section id="coaches" className="py-20 px-4 bg-darker">
      <div className="max-w-7xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
          <p className="text-primary uppercase tracking-[0.3em] text-sm mb-3 font-semibold">Learn From The Best</p>
          <h2 className="text-4xl md:text-5xl font-black uppercase">Our <span className="text-primary">Coaches</span></h2>
        </motion.div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {coaches.map((c, i) => (
            <motion.div key={c.name} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
              className="bg-gray-dark/50 border border-white/5 rounded-xl overflow-hidden hover:border-primary/30 transition-all hover:-translate-y-1 group">
              <div className="h-48 bg-gradient-to-br from-gray-mid to-darker flex items-center justify-center">
                <span className="text-7xl group-hover:scale-110 transition-transform">{c.icon}</span>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-black uppercase">{c.name}</h3>
                <p className="text-primary text-sm font-semibold mb-3">{c.specialty}</p>
                <p className="text-gray-light text-sm mb-4">{c.bio}</p>
                <div className="space-y-2 text-xs">
                  <div className="flex items-center gap-2 text-gray-light"><Award size={12} className="text-primary" />{c.credentials}</div>
                  <div className="flex items-center gap-2 text-gray-light"><Trophy size={12} className="text-primary" />{c.record}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
