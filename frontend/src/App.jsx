import React from 'react'
import Navbar from './components/Navbar'
import HeroSection from './components/HeroSection'
import Testimonial from './components/Testimonial'
import About from './components/About'
import ContactForm from './components/ContactForm'
import Footer from './components/footer'

const App = () => {
  return (
    <div>
      <Navbar/>
      <HeroSection/>
      <Testimonial/>
      <About/>
      <ContactForm/>
      <Footer/>
    </div>
  )
}

export default App