import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Iron Temple SG — Forge Your Legacy',
  description: 'Singapore\'s premier combat sports & fitness studio. Muay Thai, BJJ, Boxing, CrossFit & more. AI-powered class recommendations.',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  )
}
