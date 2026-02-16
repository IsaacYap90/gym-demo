'use client'
import { motion } from 'framer-motion'
import { Star, Quote } from 'lucide-react'

const testimonials = [
  { name: 'Sarah Tan', role: 'Lost 18kg in 8 months', text: 'I walked in as a complete beginner who couldn\'t even do a push-up. The coaches at Iron Temple never judged me — they just pushed me to be better every session. Muay Thai and CrossFit completely changed my body and confidence. Best decision I\'ve made for myself.', rating: 5 },
  { name: 'Marcus Lim', role: 'BJJ Purple Belt, 3x Competition Gold', text: 'I came here to learn self-defense. Two years later, I\'m competing at national level. Coach Renzo\'s methodology is world-class. The team spirit here is unreal — everyone pushes each other. This isn\'t just a gym, it\'s a family.', rating: 5 },
  { name: 'Priya Sharma', role: 'Finance Professional', text: 'After 12-hour days in banking, I needed something to decompress. Boxing at Iron Temple is my therapy. The evening classes fit my schedule perfectly, and I\'ve never felt more mentally sharp at work. The coaches understand balance — they push hard but smart.', rating: 5 },
]

export default function Testimonials() {
  return (
    <section className="py-20 px-4 bg-dark">
      <div className="max-w-7xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
          <p className="text-primary uppercase tracking-[0.3em] text-sm mb-3 font-semibold">Real Stories</p>
          <h2 className="text-4xl md:text-5xl font-black uppercase">Member <span className="text-primary">Testimonials</span></h2>
        </motion.div>
        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <motion.div key={t.name} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.15 }}
              className="bg-gray-dark/50 border border-white/5 rounded-xl p-8 hover:border-primary/20 transition-all">
              <Quote size={32} className="text-primary/30 mb-4" />
              <p className="text-gray-light text-sm leading-relaxed mb-6">{t.text}</p>
              <div className="flex gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} size={14} className="fill-primary text-primary" />
                ))}
              </div>
              <div>
                <p className="font-bold">{t.name}</p>
                <p className="text-primary text-sm">{t.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
