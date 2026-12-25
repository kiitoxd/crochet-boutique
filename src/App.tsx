import { useEffect } from 'react'
import { Header } from './components/Header'
import { Hero } from './components/Hero'
import { Shop } from './components/Shop'
import { Editorial, Footer } from './components/Editorial'
import { YarnCursor } from './components/YarnCursor'
import { StarAccent } from './components/StarAccent'
import { brand } from './data/brand'
import './App.css'

function App() {
  useEffect(() => {
    if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.1 })
    document.querySelectorAll('.section-heading, .showcase-controls, .showcase-track, .custom-section > :not(.custom-sparkle):not(.celestial-details), .footer-main').forEach((element) => observer.observe(element))
    return () => observer.disconnect()
  }, [])

  return (
    <>
      <a className="skip-link" href="#main">skip to content</a>
      <div className="announcement">crocheted by hand in egypt <StarAccent /> <a href={brand.orderUrl}>order by instagram dm</a></div>
      <Header />
      <main id="main">
        <Hero />
        <div className="values-strip"><span><StarAccent /> filet crochet</span><span><StarAccent /> tapestries</span><span><StarAccent /> cozy accessories</span><span><StarAccent /> handmade in egypt</span></div>
        <Shop />
        <Editorial />
      </main>
      <Footer />
      <YarnCursor />
    </>
  )
}

export default App
