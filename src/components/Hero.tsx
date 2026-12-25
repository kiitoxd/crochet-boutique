import brandArtwork from '../assets/moonlight-crochet.png'
import { CelestialDetails } from './CelestialDetails'

export function Hero() {
  return (
    <section className="hero" id="top">
      <CelestialDetails />
      <div className="hero-inner">
        <div className="hero-copy">
          <p className="eyebrow">a little crochet studio in egypt <span aria-hidden="true">✳</span></p>
          <h1><span>stitched in</span><span><em>moonlight.</em></span></h1>
          <p className="hero-description">a rose for your wall, a scarf for your neck, and whatever else the yarn turns into.</p>
          <a className="button button-light magnetic-button" href="#shop"><span className="button-label">browse the crochet <span aria-hidden="true">↗</span></span></a>
          <span className="hero-flower" aria-hidden="true">✳</span>
        </div>
        <div className="hero-image-wrap">
          <svg className="hero-thread" viewBox="0 0 600 220" fill="none" aria-hidden="true"><path d="M5 172C110 188 121 51 228 86s-27 142 30 85 155-153 337-99" pathLength="1" /></svg>
          <img className="hero-image" src={brandArtwork} alt="moonlight crochet logo: a crescent moon, yarn and stars" fetchPriority="high" />
          <div className="hero-stamp" aria-hidden="true">one hook<br />♡<br />lots of yarn</div>
          <span className="hero-image-caption">the moonlight crochet studio mark</span>
        </div>
      </div>
    </section>
  )
}
