import Hero from '@/components/Hero'
import ClassRecommender from '@/components/ClassRecommender'
import Classes from '@/components/Classes'
import Membership from '@/components/Membership'
import Coaches from '@/components/Coaches'
import Testimonials from '@/components/Testimonials'
import TrialBooking from '@/components/TrialBooking'
import Facilities from '@/components/Facilities'
import Footer from '@/components/Footer'
import Chatbot from '@/components/Chatbot'
import WhatsAppButton from '@/components/WhatsAppButton'
import Navbar from '@/components/Navbar'

export default function Home() {
  return (
    <main className="min-h-screen bg-dark">
      <Navbar />
      <Hero />
      <ClassRecommender />
      <Classes />
      <Membership />
      <Coaches />
      <Testimonials />
      <TrialBooking />
      <Facilities />
      <Footer />
      <Chatbot />
      <WhatsAppButton />
    </main>
  )
}
