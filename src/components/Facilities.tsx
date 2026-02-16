'use client'
import { motion } from 'framer-motion'

const facilities = [
  { name: 'Boxing Ring', icon: '🥊', desc: 'Full-size competition ring' },
  { name: 'Weight Room', icon: '🏋️', desc: 'Olympic platforms & free weights' },
  { name: 'Cardio Zone', icon: '🏃', desc: 'Assault bikes, rowers & treadmills' },
  { name: 'Lockers', icon: '🔒', desc: 'Secure personal storage' },
  { name: 'Sauna', icon: '🧖', desc: 'Post-workout recovery sauna' },
  { name: 'Pro Shop', icon: '🛍️', desc: 'Gear, gloves & supplements' },
]

export default function Facilities() {
  return (
    <section id="facilities" className="py-20 px-4 bg-dark">
      <div className="max-w-7xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
          <p className="text-primary uppercase tracking-[0.3em] text-sm mb-3 font-semibold">World-Class Space</p>
          <h2 className="text-4xl md:text-5xl font-black uppercase">Our <span className="text-primary">Facilities</span></h2>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {facilities.map((f, i) => (
            <motion.div key={f.name} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}
              className="aspect-square bg-gradient-to-br from-gray-dark to-darker border border-white/5 rounded-xl flex flex-col items-center justify-center hover:border-primary/30 transition-all hover:scale-105 group cursor-pointer">
              <span className="text-5xl mb-3 group-hover:scale-110 transition-transform">{f.icon}</span>
              <h3 className="font-bold uppercase tracking-wider text-sm">{f.name}</h3>
              <p className="text-gray-light text-xs mt-1 px-4 text-center">{f.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
