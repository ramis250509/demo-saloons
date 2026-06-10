import { useState } from 'react'
import Hero from './components/Hero'
import Stats from './components/Stats'
import Masters from './components/Masters'
import Services from './components/Services'
import BookingWizard from './components/BookingWizard'
import Footer from './components/Footer'

export default function App() {
  return (
    <div className="bg-dark">
      <Hero />
      <Stats />
      <Masters />
      <Services />
      <BookingWizard />
      <Footer />
    </div>
  )
}
