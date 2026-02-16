'use client'
import { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { MessageCircle, X, Send } from 'lucide-react'

type Msg = { role: 'bot' | 'user'; text: string }

const KB: Record<string, string> = {
  'class|schedule|time|when': 'Our class schedule:\n🥊 Muay Thai: Mon/Wed/Fri 7PM\n🥋 BJJ: Tue/Thu 7PM, Sat 10AM\n🥊 Boxing: Mon–Fri 6PM\n🏋️ S&C: Mon/Wed/Fri 8AM\n🧘 Yoga: Tue/Thu/Sat 8AM\n💪 CrossFit: Mon–Sat 6:30AM',
  'price|cost|how much|membership|plan': 'Our membership plans:\n💧 Drop-In: $30/class\n⚡ Monthly: $188/mo (unlimited)\n🏆 Annual: $158/mo (save 16%)\n\nAll plans include facility access!',
  'trial|free|try': 'We offer a FREE trial class! No commitment needed. Just scroll down to our booking form or visit #trial to sign up. We\'ll get you started within 24 hours! 🔥',
  'compare|difference|which plan|best plan': 'Monthly ($188) is our most popular — unlimited classes + all facilities. Annual ($158/mo) saves you 16% and includes extras like nutrition planning & competition support. Drop-In ($30) is great for casual visitors!',
  'muay thai|kickbox': 'Muay Thai runs Mon/Wed/Fri at 7PM with Coach Nak (former Lumpinee champion). All levels welcome! It\'s our most popular class.',
  'bjj|jiu|grappl': 'BJJ classes are Tue/Thu at 7PM and Sat at 10AM with Coach Renzo (IBJJF Black Belt). Great for self-defense and competition prep!',
  'box': 'Boxing runs Mon–Fri at 6PM with Coach Ali (former national team coach). Perfect for all fitness levels!',
  'where|location|address': 'We\'re located in the heart of Singapore. Visit us at 88 Temple Street, Singapore 058456. Near Chinatown MRT! 📍',
  'hello|hi|hey|start': 'Hey warrior! 👊 I\'m your AI Coach assistant. Ask me about classes, schedules, pricing, or booking a free trial!',
}

function getResponse(input: string): string {
  const lower = input.toLowerCase()
  for (const [keys, response] of Object.entries(KB)) {
    if (keys.split('|').some(k => lower.includes(k))) return response
  }
  return 'Great question! For detailed info, I\'d recommend booking a free trial — our coaches can answer everything in person. Or ask me about: classes, schedules, pricing, or membership plans! 💪'
}

export default function Chatbot() {
  const [open, setOpen] = useState(false)
  const [msgs, setMsgs] = useState<Msg[]>([{ role: 'bot', text: 'Hey warrior! 👊 I\'m Coach AI. Ask me about classes, schedules, pricing, or book a free trial!' }])
  const [input, setInput] = useState('')
  const endRef = useRef<HTMLDivElement>(null)

  useEffect(() => { endRef.current?.scrollIntoView({ behavior: 'smooth' }) }, [msgs])

  const send = () => {
    if (!input.trim()) return
    const userMsg = input.trim()
    setInput('')
    setMsgs(prev => [...prev, { role: 'user', text: userMsg }])
    setTimeout(() => {
      setMsgs(prev => [...prev, { role: 'bot', text: getResponse(userMsg) }])
    }, 500)
  }

  return (
    <>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ opacity: 0, y: 20, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="fixed bottom-24 right-4 z-50 w-[350px] max-w-[calc(100vw-2rem)] bg-darker border border-white/10 rounded-2xl shadow-2xl overflow-hidden flex flex-col" style={{ height: '500px' }}>
            <div className="bg-primary px-5 py-4 flex items-center justify-between shrink-0">
              <div>
                <p className="font-bold">Coach AI 🤖</p>
                <p className="text-xs text-white/70">Always online</p>
              </div>
              <button onClick={() => setOpen(false)} className="hover:bg-white/20 rounded-full p-1 transition-colors"><X size={20} /></button>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {msgs.map((m, i) => (
                <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`max-w-[80%] px-4 py-2 rounded-2xl text-sm whitespace-pre-line ${m.role === 'user' ? 'bg-primary text-white rounded-br-sm' : 'bg-white/10 text-white rounded-bl-sm'}`}>
                    {m.text}
                  </div>
                </div>
              ))}
              <div ref={endRef} />
            </div>
            <div className="p-3 border-t border-white/10 shrink-0">
              <form onSubmit={(e) => { e.preventDefault(); send() }} className="flex gap-2">
                <input value={input} onChange={e => setInput(e.target.value)} placeholder="Ask about classes, pricing..." className="flex-1 bg-white/5 border border-white/10 rounded-full px-4 py-2 text-sm focus:outline-none focus:border-primary transition-colors" />
                <button type="submit" className="bg-primary hover:bg-primary-dark rounded-full p-2 transition-colors"><Send size={16} /></button>
              </form>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
      <button onClick={() => setOpen(!open)}
        className="fixed bottom-6 right-4 z-50 bg-primary hover:bg-primary-dark text-white rounded-full p-4 shadow-lg transition-all hover:scale-110 animate-pulse-glow">
        {open ? <X size={24} /> : <MessageCircle size={24} />}
      </button>
    </>
  )
}
