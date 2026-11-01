import { ArrowDown, ArrowUpRight, Heart, Mail, Phone, Send } from 'lucide-react'
import { DonationScene } from '@/components/donation-scene'
import { DonationForm } from '@/components/donation-form'

const categories = [
  { icon: '01', title: 'Talk it out', copy: 'A private space to share what has been weighing on you.', tone: 'cyan' },
  { icon: '02', title: 'Find support', copy: 'Get connected with someone who will listen without judgement.', tone: 'amber' },
  { icon: '03', title: 'Take one step', copy: 'Small, practical next steps for today — not everything at once.', tone: 'violet' },
  { icon: '04', title: 'Stay connected', copy: 'A reminder that asking for help is a sign of strength.', tone: 'rose' },
]

export default function Page() {
  return <main className="site-shell">
    <nav className="nav container"><a className="brand" href="#home"><img className="org-logo" src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/nss%20logo%20black-NisBVipGTIvmdZgyD2vB19RgBwkBiY.png" alt="National Service Scheme logo" /><span>സ്നേഹക്കൂട്<small>NSS UNIT 180</small></span></a><div className="nav-links"><a href="#home">Home</a><a href="#categories">Categories</a><a href="#impact">Impact</a><a className="nav-cta" href="#donate">Donate <ArrowUpRight /></a></div><a className="mobile-cta" href="#donate"><Heart /></a></nav>

    <section className="hero container" id="home"><div className="hero-copy"><p className="eyebrow"><span className="eyebrow-dot" /> Snehakoodu · A safe place to begin</p><h1>It&apos;s okay<br /><em>to ask for help.</em></h1><p className="hero-title-malayalam">സ്നേഹക്കൂട്</p><p className="hero-subtitle">You&apos;re not alone. Talk to us, share what you need, and let a little kindness meet you where you are.</p><div className="hero-actions"><a className="primary-button" href="#donate">Start a conversation <ArrowUpRight /></a><a className="quiet-link" href="#categories">Find your next step <ArrowDown /></a></div><div className="hero-trust"><span className="trust-line" /><span>Supported by</span><strong>MBCCET · NSS CELL</strong></div></div><DonationScene /></section>

    <section className="ticker"><div>IT&apos;S OKAY TO ASK <span>✦</span> YOU&apos;RE NOT ALONE <span>✦</span> ONE SMALL STEP IS STILL A STEP <span>✦</span> </div></section>

    <section className="section container" id="categories"><div className="section-heading"><div><p className="eyebrow">01 / Start here</p><h2>You don&apos;t have<br /><em>to do it alone.</em></h2></div><p className="section-intro">There is no perfect way to ask for help. Start with the part that feels easiest, and we&apos;ll meet you there.</p></div><div className="category-grid">{categories.map((category) => <article className={`category-card ${category.tone}`} key={category.title}><div className="card-icon">{category.icon}</div><div><p className="card-index">0{categories.indexOf(category) + 1}</p><h3>{category.title}</h3><p>{category.copy}</p></div><ArrowUpRight className="card-arrow" /></article>)}</div></section>

    <section className="impact-section" id="impact"><div className="container impact-inner"><div><p className="eyebrow">02 / Why it matters</p><h2>One honest<br /><em>conversation matters.</em></h2></div><div className="impact-statement"><span>“</span><p>You don&apos;t need the right words. You only need a place to begin.</p><div className="impact-rule" /><small>— The Snehakoodu promise</small></div></div></section>

    <section className="donate-section container" id="donate"><div className="donate-heading"><div><p className="eyebrow">03 / Reach out</p><h2>Ready to<br /><em>talk to us?</em></h2></div><p>Tell us a little about what you need. You can take your time — we&apos;ll make the next step simple.</p></div><div className="donate-panel"><div className="panel-top"><span>YOUR MESSAGE</span><span>03 / 03</span></div><DonationForm /></div></section>

    <footer className="footer container"><div className="footer-brand"><span className="brand-mark"><Heart /></span><span>സ്നേഹക്കൂട്<small>A little love, passed on.</small></span></div><div className="footer-contact"><a href="mailto:nssunitno.180@gmail.com"><Mail /> nssunitno.180@gmail.com</a><a href="tel:9994420724"><Phone /> 99944 20724</a></div><div className="footer-social"><a href="https://www.instagram.com" aria-label="Instagram"><Send /></a><span>© 2024 Snehakoodu</span></div></footer>
  </main>
}
