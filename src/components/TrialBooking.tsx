'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { Send, CheckCircle } from 'lucide-react'

export default function TrialBooking() {
  const [submitted, setSubmitted] = useState(false)

  if (submitted) {
    return (
      <section id="trial" className="py-20 px-4 bg-darker">
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="max-w-2xl mx-auto text-center">
          <CheckCircle size={64} className="text-green-500 mx-auto mb-4" />
          <h2 className="text-3xl font-black uppercase mb-2">You&apos;re In! 🔥</h2>
          <p className="text-gray-light">Our team will contact you within 24 hours to confirm your trial session.</p>
        </motion.div>
      </section>
    )
  }

  return (
    <section id="trial" className="py-20 px-4 bg-darker">
      <div className="max-w-2xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-12">
          <p className="text-primary uppercase tracking-[0.3em] text-sm mb-3 font-semibold">No Obligation</p>
          <h2 className="text-4xl md:text-5xl font-black uppercase">Book Your <span className="text-primary">Free Trial</span></h2>
          <p className="text-gray-light mt-3">Experience Iron Temple with a complimentary session. No credit card required.</p>
        </motion.div>
        <motion.form initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
          onSubmit={(e) => { e.preventDefault(); setSubmitted(true) }}
          className="bg-gray-dark/50 border border-white/5 rounded-xl p-8 space-y-4">
          <div className="grid sm:grid-cols-2 gap-4">
            <input type="text" placeholder="Full Name *" required className="bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:border-primary focus:outline-none transition-colors w-full" />
            <input type="tel" placeholder="Phone Number *" required className="bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:border-primary focus:outline-none transition-colors w-full" />
          </div>
          <input type="email" placeholder="Email Address *" required className="bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:border-primary focus:outline-none transition-colors w-full" />
          <div className="grid sm:grid-cols-2 gap-4">
            <select required className="bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:border-primary focus:outline-none transition-colors w-full text-gray-light">
              <option value="">Class Interest *</option>
              <option>Muay Thai</option>
              <option>BJJ</option>
              <option>Boxing</option>
              <option>Strength &amp; Conditioning</option>
              <option>Yoga</option>
              <option>CrossFit</option>
            </select>
            <input type="date" required className="bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:border-primary focus:outline-none transition-colors w-full text-gray-light" />
          </div>
          <select required className="bg-white/5 border border-white/10 rounded-lg px-4 py-3 focus:border-primary focus:outline-none transition-colors w-full text-gray-light">
            <option value="">Fitness Level *</option>
            <option>Complete Beginner</option>
            <option>Some Experience</option>
            <option>Intermediate</option>
            <option>Advanced</option>
          </select>
          <button type="submit" className="w-full bg-primary hover:bg-primary-dark text-white font-bold uppercase tracking-wider py-4 rounded-lg transition-all hover:scale-[1.02] flex items-center justify-center gap-2 text-lg">
            <Send size={20} /> Book My Free Trial
          </button>
        </motion.form>
      </div>
    </section>
  )
}
