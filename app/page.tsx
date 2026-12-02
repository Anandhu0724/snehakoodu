import { ArrowDown, ArrowUpRight } from 'lucide-react'
import { DonationForm } from '@/components/donation-form'
import { EnquiryChat } from '@/components/enquiry-chat'
import { PwaInstallButton } from '@/components/pwa-install-button'
import { outsideDropOffs, studentDropOffs } from '@/lib/drop-off-places'

const categories = [
  { icon: '01', title: 'Clothes', copy: 'Clean, gently-loved clothes for every age.', tone: 'cyan' },
  { icon: '02', title: 'Toys', copy: 'A little joy for a child to hold onto.', tone: 'amber' },
  { icon: '03', title: 'Stationery', copy: 'Pens, pencils, colours, and learning tools.', tone: 'violet' },
  { icon: '04', title: 'Other things', copy: 'Useful everyday items that can make a difference.', tone: 'rose' },
  { icon: '05', title: 'Sponsor', copy: 'Support the drive and help us reach more families.', tone: 'amber' },
]

export default function Page() {
  return <main className="site-shell">
    <nav className="nav container"><a className="brand" href="#home"><img className="org-logo" src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/new-nss-logo-png_seeklogo-458482-0dYmg32m2HjsHovajiDK3iMvZqBngx.png" alt="National Service Scheme logo" /><span>Snehakoodu<small>NSS UNIT 180</small></span></a><div className="nav-links"><a href="#home">Home</a><a href="#categories">Categories</a><a className="nav-cta" href="#donate">Donate <ArrowUpRight /></a><a className="admin-nav-link" href="/admin/login">Admin Portal</a></div><a className="nav-cta nav-cta-mobile" href="#donate">Pledge</a></nav>

    <section className="hero container" id="home"><div className="hero-copy"><p className="eyebrow"><span className="eyebrow-dot" /> Snehakoodu · Small acts, big impact</p><h1>Small acts.<br /><em>Big impact.</em></h1><p className="hero-subtitle">Share what you can. Small acts of giving can make a lasting difference for someone in need.</p><div className="hero-actions"><a className="primary-button" href="#donate">Pledge a donation <ArrowUpRight /></a><a className="quiet-link" href="#categories">See what we collect <ArrowDown /></a><PwaInstallButton /></div><div className="hero-trust"><span className="trust-line" /><span>Supported by</span><strong>MBCCET · NSS CELL</strong></div></div></section>

    <section className="ticker"><div>GIVE WHAT YOU CAN <span>✦</span> SMALL ACTS, BIG IMPACT <span>✦</span> KINDNESS GOES A LONG WAY <span>✦</span> </div></section>

    <section className="section container" id="categories"><div className="section-heading"><div><p className="eyebrow">01 / Give what you can</p><h2>Make room<br /><em>for kindness.</em></h2></div><p className="section-intro">Clothes, toys, stationery, and useful everyday things can bring comfort and opportunity to people who need them.</p></div><div className="category-grid">{categories.map((category) => <article className={`category-card ${category.tone}`} key={category.title}><div className="card-icon">{category.icon}</div><div><p className="card-index">0{categories.indexOf(category) + 1}</p><h3>{category.title}</h3><p>{category.copy}</p></div><ArrowUpRight className="card-arrow" /></article>)}</div></section>

    <section className="dropoff-section container" id="drop-off" aria-labelledby="drop-off-title"><div className="section-heading"><div><p className="eyebrow">02 / Where to drop it</p><h2 id="drop-off-title">Drop off<br /><em>near you.</em></h2></div><p className="section-intro">Drive for MBCCET Kuttikkanam. Choose the list that matches you and bring your items to any listed point.</p></div><div className="dropoff-grid"><article className="dropoff-card"><h3>MBCCET Student / Staff</h3><ul>{studentDropOffs.map((place) => <li key={place}>{place}</li>)}</ul></article><article className="dropoff-card"><h3>Outside Contributor</h3><ul>{outsideDropOffs.map((place) => <li key={place}>{place}</li>)}</ul></article></div></section>

    <section className="impact-section" id="impact"><div className="container impact-inner"><div><p className="eyebrow">03 / Why it matters</p><h2>Small gifts.<br /><em>Real care.</em></h2></div><div className="impact-statement"><span>“</span><p>Give what you can. Together, everyday things become a little more hope for a family in need.</p><div className="impact-rule" /><small>— Snehakoodu · NSS Unit 180</small></div></div></section>

    <section className="donate-section container" id="donate"><div className="donate-heading"><div><p className="eyebrow">04 / Make it real</p><h2>Ready to<br /><em>give back?</em></h2></div><p>Fill in the details below and our team will make the rest simple.</p></div><div className="donate-panel"><div className="panel-top"><span>YOUR PLEDGE</span></div><DonationForm /></div></section>

    <footer className="official-footer container" aria-label="Official NSS Unit 180 footer"><div className="footer-logos"><img src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/ktu%20care-kkTqsUS0tOK14tUL92RcveBN9sszk5.png" alt="KTU Care logo" /><img className="footer-nss-logo" src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/nss%20logo%20white-A6vhsbUEzevjAQLx76J3vpbAHXu0T0.png" alt="National Service Scheme logo" /><img className="footer-snehakoodu-logo" src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/Malayalam%20Heart%20Gift%20Logo-wd0L33A9xAQRn6ny3DcWMkTm9QbJaG.png" alt="Snehakoodu logo" /></div><div className="footer-contact-links"><a href="tel:+919994420724" aria-label="Call NSS Unit 180 at 99944 20724">99944 20724</a><a href="https://instagram.com/nss_mbc" target="_blank" rel="noopener noreferrer" aria-label="Visit NSS MBC on Instagram">instagram.com/nss_mbc</a><a href="https://linktr.ee/NSS_MBCCET" target="_blank" rel="noopener noreferrer">All NSS MBCCET links</a><a className="footer-admin-link" href="/admin/login">Admin Portal</a></div></footer><EnquiryChat />
  </main>
}
