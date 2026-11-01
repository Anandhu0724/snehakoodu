import { ArrowDown, ArrowUpRight, Heart } from 'lucide-react'
import { DonationForm } from '@/components/donation-form'
import { EnquiryChat } from '@/components/enquiry-chat'

const categories = [
  { icon: '01', title: 'Clothes', copy: 'Clean, gently-loved clothes for every age.', tone: 'cyan' },
  { icon: '02', title: 'Toys', copy: 'A little joy for a child to hold onto.', tone: 'amber' },
  { icon: '03', title: 'Stationery', copy: 'Pens, pencils, colours, and learning tools.', tone: 'violet' },
  { icon: '04', title: 'Sponsor', copy: 'Support the drive and help us reach more families.', tone: 'rose' },
]

export default function Page() {
  return <main className="site-shell">
    <nav className="nav container"><a className="brand" href="#home"><img className="org-logo" src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/new-nss-logo-png_seeklogo-458482-0dYmg32m2HjsHovajiDK3iMvZqBngx.png" alt="National Service Scheme logo" /><span>സ്നേഹക്കൂട്<small>NSS UNIT 180</small></span></a><div className="nav-links"><a href="#home">Home</a><a href="#categories">Categories</a><a href="#impact">Impact</a><a className="nav-cta" href="#donate">Donate <ArrowUpRight /></a></div><a className="mobile-cta" href="#donate"><Heart /></a></nav>

    <section className="hero container" id="home"><div className="hero-copy"><p className="eyebrow"><span className="eyebrow-dot" /> Snehakoodu · Small acts, big impact</p><h1>Small acts.<br /><em>Big impact.</em></h1><p className="hero-title-malayalam">സ്നേഹക്കൂട്</p><p className="hero-subtitle">Share what you can, give what you can, and help us pass a little kindness forward.</p><div className="hero-actions"><a className="primary-button" href="#donate">Pledge a donation <ArrowUpRight /></a><a className="quiet-link" href="#categories">See what we collect <ArrowDown /></a></div><div className="hero-trust"><span className="trust-line" /><span>Supported by</span><strong>MBCCET · NSS CELL</strong></div></div><div className="hero-video-shell"><video className="hero-video" autoPlay muted loop playsInline preload="metadata" aria-label="Snehakoodu campaign video"><source src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Bank-PhmO0bccQIxK5KhWEav2KBZcT4Cmd7.mp4" type="video/mp4" />Your browser does not support the campaign video.</video></div></section>

    <section className="ticker"><div>IT&apos;S OKAY TO ASK <span>✦</span> YOU&apos;RE NOT ALONE <span>✦</span> ONE SMALL STEP IS STILL A STEP <span>✦</span> </div></section>

    <section className="section container" id="categories"><div className="section-heading"><div><p className="eyebrow">01 / Start here</p><h2>You don&apos;t have<br /><em>to do it alone.</em></h2></div><p className="section-intro">There is no perfect way to ask for help. Start with the part that feels easiest, and we&apos;ll meet you there.</p></div><div className="category-grid">{categories.map((category) => <article className={`category-card ${category.tone}`} key={category.title}><div className="card-icon">{category.icon}</div><div><p className="card-index">0{categories.indexOf(category) + 1}</p><h3>{category.title}</h3><p>{category.copy}</p></div><ArrowUpRight className="card-arrow" /></article>)}</div></section>

    <section className="impact-section" id="impact"><div className="container impact-inner"><div><p className="eyebrow">02 / Why it matters</p><h2>One honest<br /><em>conversation matters.</em></h2></div><div className="impact-statement"><span>“</span><p>You don&apos;t need the right words. You only need a place to begin.</p><div className="impact-rule" /><small>— The Snehakoodu promise</small></div></div></section>

    <section className="donate-section container" id="donate"><div className="donate-heading"><div><p className="eyebrow">03 / Make it real</p><h2>Ready to<br /><em>give back?</em></h2></div><p>Fill in the details below and our team will make the rest simple.</p></div><div className="donate-panel"><div className="panel-top"><span>YOUR MESSAGE</span><span>03 / 03</span></div><DonationForm /></div></section>

    <footer className="official-footer container" aria-label="Official NSS Unit 180 footer"><div className="footer-logos"><img src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/ktu%20care-Z0kHBLXHkvcZHNX3olwHmA3zEHP18q.png" alt="KTU Care logo" /><img src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/nss%20logo%20black-yZakOs0AQqYZMTUvyU4LHQf6TPHeFv.png" alt="National Service Scheme logo" /><img className="footer-snehakoodu-logo" src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Malayalam%20Heart%20Gift%20Logo-F7dTpDMmcBHr7TB83poO906EMR8ro2.png" alt="Snehakoodu logo" /></div><div className="footer-contact-links"><a href="tel:+919994420724" aria-label="Call NSS Unit 180 at 99944 20724">99944 20724</a><a href="https://instagram.com/nss_mbc?mdxt=b2l0ZnJvaW5icHd4" target="_blank" rel="noreferrer" aria-label="Visit NSS MBC on Instagram">instagram.com/nss_mbc</a></div></footer><EnquiryChat />
  </main>
}
