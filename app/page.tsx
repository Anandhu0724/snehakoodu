import { ArrowDown, ArrowUpRight, Heart, Mail, Phone, Send } from 'lucide-react'
import { DonationScene } from '@/components/donation-scene'
import { DonationForm } from '@/components/donation-form'

const categories = [
  { icon: '👕', title: 'Clothes', copy: 'Clean, gently-loved clothes for every age.', tone: 'cyan' },
  { icon: '📚', title: 'Books', copy: 'Stories and notebooks that open new worlds.', tone: 'amber' },
  { icon: '✏️', title: 'Stationery', copy: 'Pens, pencils, colours, and learning tools.', tone: 'violet' },
  { icon: '🧸', title: 'Toys', copy: 'A little joy for a child to hold onto.', tone: 'rose' },
]

export default function Page() {
  return <main className="site-shell">
    <nav className="nav container"><a className="brand" href="#home"><img className="org-logo" src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/nss%20logo%20black-NisBVipGTIvmdZgyD2vB19RgBwkBiY.png" alt="National Service Scheme logo" /><span>സ്നേഹക്കൂട്<small>NSS UNIT 180</small></span></a><div className="nav-links"><a href="#home">Home</a><a href="#categories">Categories</a><a href="#impact">Impact</a><a className="nav-cta" href="#donate">Donate <ArrowUpRight /></a></div><a className="mobile-cta" href="#donate"><Heart /></a></nav>

    <section className="hero container" id="home"><div className="hero-copy"><p className="eyebrow"><span className="eyebrow-dot" /> A community donation drive · 01/12</p><h1>Small acts.<br /><em>Big impact.</em></h1><p className="hero-title-malayalam">സ്നേഹക്കൂട്</p><p className="hero-subtitle">Share what you can. Give what you can. Together, we make room for hope.</p><div className="hero-actions"><a className="primary-button" href="#donate">Pledge a donation <ArrowUpRight /></a><a className="quiet-link" href="#categories">See what we collect <ArrowDown /></a></div><div className="hero-trust"><span className="trust-line" /><span>Organised by</span><strong>MBCCET · NSS CELL</strong></div></div><DonationScene /></section>

    <section className="ticker"><div>DONATE WITH PURPOSE <span>✦</span> PASS IT FORWARD <span>✦</span> SMALL ACTS, BIG IMPACT <span>✦</span> </div></section>

    <section className="section container" id="categories"><div className="section-heading"><div><p className="eyebrow">01 / What helps most</p><h2>Bring a little<br /><em>more good.</em></h2></div><p className="section-intro">We accept new and gently-used essentials. Every item is sorted with care and delivered where it can make the most difference.</p></div><div className="category-grid">{categories.map((category) => <article className={`category-card ${category.tone}`} key={category.title}><div className="card-icon">{category.icon}</div><div><p className="card-index">0{categories.indexOf(category) + 1}</p><h3>{category.title}</h3><p>{category.copy}</p></div><ArrowUpRight className="card-arrow" /></article>)}</div></section>

    <section className="impact-section" id="impact"><div className="container impact-inner"><div><p className="eyebrow">02 / Why it matters</p><h2>One box can<br /><em>hold a future.</em></h2></div><div className="impact-statement"><span>“</span><p>When we share what we have, someone else gets a little more space to dream.</p><div className="impact-rule" /><small>— The Snehakoodu promise</small></div></div></section>

    <section className="donate-section container" id="donate"><div className="donate-heading"><div><p className="eyebrow">03 / Make it real</p><h2>Ready to<br /><em>give back?</em></h2></div><p>Fill in the details below and our team will make the rest simple.</p></div><div className="donate-panel"><div className="panel-top"><span>YOUR PLEDGE</span><span>01 / 12</span></div><DonationForm /></div></section>

    <footer className="footer container"><div className="footer-brand"><span className="brand-mark"><Heart /></span><span>സ്നേഹക്കൂട്<small>A little love, passed on.</small></span></div><div className="footer-contact"><a href="mailto:nssunitno.180@gmail.com"><Mail /> nssunitno.180@gmail.com</a><a href="tel:9994420724"><Phone /> 99944 20724</a></div><div className="footer-social"><a href="https://www.instagram.com" aria-label="Instagram"><Send /></a><span>© 2024 Snehakoodu</span></div></footer>
  </main>
}
