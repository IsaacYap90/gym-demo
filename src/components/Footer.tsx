'use client'
import { MapPin, Phone, Mail, Clock, Instagram, Facebook } from 'lucide-react'

export default function Footer() {
  return (
    <footer className="bg-darker border-t border-white/5 pt-16 pb-8 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-10 mb-12">
          <div>
            <h3 className="text-2xl font-black mb-4"><span className="text-primary">IRON</span> TEMPLE</h3>
            <p className="text-gray-light text-sm leading-relaxed">Singapore&apos;s premier combat sports & fitness studio. Forging warriors since 2019.</p>
          </div>
          <div>
            <h4 className="font-bold uppercase tracking-wider mb-4 text-sm">Contact</h4>
            <div className="space-y-3 text-sm text-gray-light">
              <div className="flex items-center gap-2"><MapPin size={14} className="text-primary shrink-0" />88 Temple Street, Singapore 058456</div>
              <div className="flex items-center gap-2"><Phone size={14} className="text-primary" />+65 9123 4567</div>
              <div className="flex items-center gap-2"><Mail size={14} className="text-primary" />hello@irontemple.sg</div>
            </div>
          </div>
          <div>
            <h4 className="font-bold uppercase tracking-wider mb-4 text-sm">Hours</h4>
            <div className="space-y-2 text-sm text-gray-light">
              <div className="flex items-center gap-2"><Clock size={14} className="text-primary" />Mon–Fri: 6AM–10PM</div>
              <div className="flex items-center gap-2"><Clock size={14} className="text-primary" />Sat: 7AM–8PM</div>
              <div className="flex items-center gap-2"><Clock size={14} className="text-primary" />Sun: 8AM–6PM</div>
            </div>
          </div>
          <div>
            <h4 className="font-bold uppercase tracking-wider mb-4 text-sm">Follow Us</h4>
            <div className="flex gap-3">
              <a href="#" className="bg-white/5 hover:bg-primary/20 border border-white/10 hover:border-primary/40 rounded-lg p-3 transition-all"><Instagram size={20} /></a>
              <a href="#" className="bg-white/5 hover:bg-primary/20 border border-white/10 hover:border-primary/40 rounded-lg p-3 transition-all"><Facebook size={20} /></a>
              <a href="#" className="bg-white/5 hover:bg-primary/20 border border-white/10 hover:border-primary/40 rounded-lg p-3 transition-all">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 01-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 01-2.88 2.5 2.89 2.89 0 01-2.89-2.89 2.89 2.89 0 012.89-2.89c.28 0 .54.04.79.1V9.01a6.27 6.27 0 00-.79-.05 6.34 6.34 0 00-6.34 6.34 6.34 6.34 0 006.34 6.34 6.34 6.34 0 006.34-6.34V8.72a8.16 8.16 0 004.76 1.52V6.82a4.83 4.83 0 01-1-.13z"/></svg>
              </a>
            </div>
          </div>
        </div>
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-light text-xs">&copy; 2025 Iron Temple SG. All rights reserved.</p>
          <a href="https://ionicx.ai" target="_blank" rel="noopener noreferrer"
            className="flex items-center gap-2 bg-white/5 hover:bg-primary/10 border border-white/10 hover:border-primary/30 rounded-full px-4 py-2 transition-all group">
            <span className="text-xs text-gray-light group-hover:text-white transition-colors">Powered by</span>
            <span className="text-sm font-bold text-primary">IonicX AI</span>
          </a>
        </div>
      </div>
    </footer>
  )
}
