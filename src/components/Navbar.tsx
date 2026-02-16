'use client'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'

const links = [
  { href: '#classes', label: 'Classes' },
  { href: '#membership', label: 'Membership' },
  { href: '#coaches', label: 'Coaches' },
  { href: '#facilities', label: 'Facilities' },
  { href: '#trial', label: 'Free Trial' },
]

export default function Navbar() {
  const [open, setOpen] = useState(false)
  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-darker/90 backdrop-blur-md border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
        <a href="#" className="text-2xl font-black tracking-wider">
          <span className="text-primary">IRON</span> TEMPLE
        </a>
        <div className="hidden md:flex gap-8">
          {links.map(l => (
            <a key={l.href} href={l.href} className="text-sm uppercase tracking-widest text-gray-light hover:text-primary transition-colors">{l.label}</a>
          ))}
        </div>
        <button className="md:hidden text-white" onClick={() => setOpen(!open)}>
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="md:hidden overflow-hidden bg-darker">
            {links.map(l => (
              <a key={l.href} href={l.href} onClick={() => setOpen(false)} className="block px-6 py-3 text-sm uppercase tracking-widest text-gray-light hover:text-primary hover:bg-white/5 transition-colors">{l.label}</a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}
