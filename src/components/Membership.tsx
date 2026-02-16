'use client'
import { motion } from 'framer-motion'
import { Check, Zap } from 'lucide-react'

const plans = [
  { name: 'Drop-In', price: '$30', period: '/class', features: ['Any single class', 'Locker access', 'Towel service', 'No commitment'], popular: false },
  { name: 'Monthly', price: '$188', period: '/mo', features: ['Unlimited classes', 'All facilities', 'Coach consultations', '1 guest pass/month', 'Priority booking'], popular: true },
  { name: 'Annual', price: '$158', period: '/mo', features: ['Everything in Monthly', 'Save 16% annually', '2 guest passes/month', 'Free merchandise', 'Nutrition planning', 'Competition support'], popular: false, badge: 'SAVE 16%' },
]

export default function Membership() {
  return (
    <section id="membership" className="py-20 px-4 bg-dark">
      <div className="max-w-6xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
          <p className="text-primary uppercase tracking-[0.3em] text-sm mb-3 font-semibold">Invest in Yourself</p>
          <h2 className="text-4xl md:text-5xl font-black uppercase">Membership <span className="text-primary">Plans</span></h2>
        </motion.div>
        <div className="grid md:grid-cols-3 gap-6 items-stretch">
          {plans.map((p, i) => (
            <motion.div key={p.name} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.15 }}
              className={`relative rounded-xl p-8 border transition-all hover:-translate-y-1 ${p.popular ? 'bg-primary/10 border-primary/40 scale-105' : 'bg-gray-dark/50 border-white/5'}`}>
              {p.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-primary text-white text-xs font-bold uppercase tracking-wider px-4 py-1 rounded-full flex items-center gap-1">
                  <Zap size={12} /> Most Popular
                </div>
              )}
              {p.badge && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-green-600 text-white text-xs font-bold uppercase tracking-wider px-4 py-1 rounded-full">
                  {p.badge}
                </div>
              )}
              <h3 className="text-xl font-bold uppercase tracking-wider mb-4">{p.name}</h3>
              <div className="mb-6">
                <span className="text-5xl font-black">{p.price}</span>
                <span className="text-gray-light">{p.period}</span>
              </div>
              <ul className="space-y-3 mb-8">
                {p.features.map(f => (
                  <li key={f} className="flex items-center gap-2 text-sm">
                    <Check size={16} className="text-primary shrink-0" /> {f}
                  </li>
                ))}
              </ul>
              <a href="#trial" className={`block text-center font-bold uppercase tracking-wider py-3 rounded-lg transition-all hover:scale-105 ${p.popular ? 'bg-primary hover:bg-primary-dark text-white' : 'border border-white/20 hover:border-primary'}`}>
                Get Started
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
