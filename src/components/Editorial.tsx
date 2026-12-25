import { brand } from '../data/brand'
import { CelestialDetails } from './CelestialDetails'
import { StarAccent } from './StarAccent'

export function Editorial() {
  return <>
    <section className="custom-section" id="custom">
      <CelestialDetails />
      <StarAccent className="custom-sparkle custom-sparkle-one" />
      <span className="custom-sparkle custom-sparkle-two" aria-hidden="true">✿</span>
      <p className="eyebrow">custom orders</p>
      <h2 className="section-title">what should go <em>on the hook?</em></h2>
      <p>a doodle, a favorite color, a very specific owl? send it over on instagram and let’s talk crochet.</p>
      <a className="button button-light magnetic-button" href={brand.orderUrl}><span className="button-label">chat about a custom piece <span aria-hidden="true">↗</span></span></a>
      <div className="custom-caption">rough sketches welcome</div>
    </section>
    <section className="social section-wrap" id="journal">
      <div className="section-heading">
        <div><p className="eyebrow">the instagram spool</p><h2 className="section-title">loose <em>ends.</em></h2></div>
        <div><p>new pieces, works in progress, and a peek at what’s still on the hook.</p><a className="text-link" href={brand.instagramUrl}>{brand.instagramHandle} <span aria-hidden="true">↗</span></a></div>
      </div>
    </section>
  </>
}

export function Footer() {
  return <footer className="footer" id="contact">
    <div className="footer-main">
      <div className="footer-brand"><a className="brand" href="#top"><span className="brand-mark" aria-hidden="true">☾</span> {brand.name}</a><p>filet crochet, tapestries, and cozy accessories, made by hand in egypt.</p></div>
      <div><h2>have a look</h2><a href="#shop">browse the crochet</a><a href="#custom">custom orders</a></div>
      <div><h2>say hello</h2><a href={brand.orderUrl}>order or ask a question on instagram</a></div>
      <div><h2>follow the yarn</h2><a href={brand.instagramUrl}>instagram</a><a href={brand.tiktokUrl}>tiktok</a></div>
    </div>
    <div className="footer-bottom"><span>© {brand.name}</span><span>last stitch <StarAccent /></span></div>
  </footer>
}
