'use client'
import { motion } from 'framer-motion'

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-darker via-dark to-gray-dark" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_40%,rgba(220,38,38,0.15),transparent_60%)]" />

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 opacity-5" style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)', backgroundSize: '50px 50px' }} />

      <div className="relative z-10 max-w-5xl mx-auto px-4 text-center">
        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
          <p className="text-primary uppercase tracking-[0.3em] text-sm md:text-base mb-4 font-semibold">Singapore&apos;s Premier Combat Sports Studio</p>
        </motion.div>

        <motion.h1 initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }} className="text-5xl md:text-7xl lg:text-8xl font-black uppercase leading-none mb-6">
          Forge Your<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-red-400">Legacy</span>
        </motion.h1>

        <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }} className="text-gray-light text-lg md:text-xl max-w-2xl mx-auto mb-10">
          Where warriors are made. Train Muay Thai, BJJ, Boxing & more under world-class coaches in the heart of Singapore.
        </motion.p>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }} className="flex flex-col sm:flex-row gap-4 justify-center">
          <a href="#trial" className="bg-primary hover:bg-primary-dark text-white font-bold uppercase tracking-wider px-8 py-4 text-lg transition-all hover:scale-105 animate-pulse-glow">
            Start Free Trial
          </a>
          <a href="#classes" className="border-2 border-white/20 hover:border-primary text-white font-bold uppercase tracking-wider px-8 py-4 text-lg transition-all hover:scale-105">
            View Classes
          </a>
        </motion.div>

        {/* Stats */}
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }} className="grid grid-cols-3 gap-8 mt-16 max-w-lg mx-auto">
          {[{ n: '500+', l: 'Members' }, { n: '12', l: 'Coaches' }, { n: '50+', l: 'Classes/Week' }].map(s => (
            <div key={s.l} className="text-center">
              <div className="text-3xl md:text-4xl font-black text-primary">{s.n}</div>
              <div className="text-xs uppercase tracking-widest text-gray-light mt-1">{s.l}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div animate={{ y: [0, 10, 0] }} transition={{ repeat: Infinity, duration: 2 }} className="absolute bottom-8 left-1/2 -translate-x-1/2">
        <div className="w-6 h-10 border-2 border-white/20 rounded-full flex justify-center pt-2">
          <div className="w-1 h-3 bg-primary rounded-full" />
        </div>
      </motion.div>
    </section>
  )
}
