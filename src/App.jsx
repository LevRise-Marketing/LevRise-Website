import React, { useState } from 'react'
import { ContainerScroll } from './components/ContainerScroll'
import { ButtonColorful } from './components/ButtonColorful'
import { Logo } from './components/Logo'
import { Zap, LockOpen, BarChart2, Eye } from 'lucide-react'

function App() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="dark">
      {/* NAV */}
      <nav>
        <a href="#hero"><Logo height={48} /></a>
        <div className="nav-links">
          <a href="#services">Services</a>
          <a href="#about">About</a>
          <a href="#testimonials">Results</a>
          <a href="#contact">Contact</a>
        </div>
        <a href="#contact"><ButtonColorful label="Book a Call" /></a>
        <div className="hamburger">
          <span></span><span></span><span></span>
        </div>
      </nav>

      {/* HERO */}
      <section id="hero">
        <div>
          <div className="hero-badge">Performance Marketing Agency</div>
          <h1>We Don't Run Ads.<br />We <span className="highlight">Engineer Growth.</span></h1>
          <p>LevRise Marketing helps brands scale with data-driven paid media, conversion-focused funnels, and creative that actually converts.</p>
          <div className="hero-btns">
            <a href="#contact"><ButtonColorful label="Book a Free Strategy Call" className="h-12 px-6 text-base" /></a>
            <a href="#services" className="btn-ghost">See What We Do</a>
          </div>
          <div className="hero-stats">
            <div className="stat-item">
              <div className="num" style={{ filter: 'drop-shadow(0 0 2px #b91c1c) drop-shadow(0 0 4px #b91c1c)' }}>
                <Zap size={28} color="#ff4444" strokeWidth={1.5} />
              </div>
              <div className="label">Performance First</div>
            </div>
            <div className="stat-item">
              <div className="num" style={{ filter: 'drop-shadow(0 0 2px #f59e0b) drop-shadow(0 0 4px #f59e0b)' }}>
                <LockOpen size={28} color="#fbbf24" strokeWidth={1.5} />
              </div>
              <div className="label">No Contracts</div>
            </div>
            <div className="stat-item">
              <div className="num" style={{ filter: 'drop-shadow(0 0 2px #b91c1c) drop-shadow(0 0 4px #b91c1c)' }}>
                <BarChart2 size={28} color="#ff4444" strokeWidth={1.5} />
              </div>
              <div className="label">Data Driven</div>
            </div>
            <div className="stat-item">
              <div className="num" style={{ filter: 'drop-shadow(0 0 1px #f59e0b) drop-shadow(0 0 2px #f59e0b)' }}>
                <Eye size={28} color="#fbbf24" strokeWidth={1.5} />
              </div>
              <div className="label">Full Transparency</div>
            </div>
          </div>
        </div>
      </section>

      {/* SCROLL ANIMATION DEMO */}
      <ContainerScroll
        titleComponent={
          <div style={{ marginBottom: '1rem' }}>
            <div className="section-label" style={{ justifyContent: 'center', display: 'flex' }}>Our Results</div>
            <h2 className="section-title" style={{ color: 'var(--text)' }}>Performance That Speaks<br /><span className="highlight">For Itself.</span></h2>
          </div>
        }
      >
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', background: 'linear-gradient(135deg, #0a0a0f, #16161f)', borderRadius: '16px', flexDirection: 'column', gap: '1.5rem', padding: '2rem' }}>
          <div style={{ color: '#8888a0', fontSize: '0.75rem', fontWeight: 700, letterSpacing: '2px', textTransform: 'uppercase' }}>The LevRise Method</div>
          <div style={{ color: '#f0f0f5', fontSize: '1.4rem', fontWeight: 800, textAlign: 'center', lineHeight: 1.3 }}>A Strategy Built to Deliver<br /><span style={{ background: 'linear-gradient(135deg, #b91c1c, #dc2626)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>5x Return on Ad Spend.</span></div>
          <div style={{ color: '#8888a0', fontSize: '0.9rem', textAlign: 'center', maxWidth: '420px', lineHeight: 1.6 }}>We don't chase vanity metrics. Every campaign is engineered to attract high-quality leads, lower your cost per acquisition, and scale what's working.</div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', width: '100%', maxWidth: '400px' }}>
            {[
              { stat: '5x', label: 'Target ROAS' },
              { stat: '↓ CPL', label: 'Lower Cost Per Lead' },
              { stat: '100%', label: 'Qualified Traffic' },
              { stat: '2 Weeks', label: 'To See Results' },
            ].map(v => (
              <div key={v.label} style={{ background: 'rgba(185,28,28,0.1)', border: '1px solid rgba(185,28,28,0.2)', borderRadius: '10px', padding: '0.75rem', textAlign: 'center' }}>
                <div style={{ color: '#dc2626', fontSize: '1.2rem', fontWeight: 800 }}>{v.stat}</div>
                <div style={{ color: '#8888a0', fontSize: '0.78rem', marginTop: '0.2rem' }}>{v.label}</div>
              </div>
            ))}
          </div>
        </div>
      </ContainerScroll>

      {/* SERVICES */}
      <section id="services">
        <div className="section-header">
          <div className="section-label">What We Do</div>
          <h2 className="section-title">Services Built to Scale</h2>
          <p className="section-sub">Every service is tied directly to revenue outcomes — not vanity metrics.</p>
        </div>
        <div className="services-grid">
          <div className="service-card">
            <div className="service-icon">📈</div>
            <h3>Paid Social Advertising</h3>
            <p>Meta, Instagram, TikTok — full-funnel paid campaigns built to drive leads, sales, and scale efficiently.</p>
          </div>
          <div className="service-card">
            <div className="service-icon">🎯</div>
            <h3>Funnel Strategy & Build</h3>
            <p>Challenge funnels, webinar funnels, VSL pages — we architect the full customer journey for maximum conversion.</p>
          </div>
          <div className="service-card">
            <div className="service-icon">✍️</div>
            <h3>Ad Creative & Copywriting</h3>
            <p>Scroll-stopping hooks, high-converting ad copy, and creative briefs that feed your campaigns with fresh angles.</p>
          </div>
          <div className="service-card">
            <div className="service-icon">🔍</div>
            <h3>Tracking & Analytics</h3>
            <p>Pixel setup, CAPI configuration, attribution modeling — accurate data so every dollar is accountable.</p>
          </div>
          <div className="service-card">
            <div className="service-icon">🌐</div>
            <h3>Website Design & Development</h3>
            <p>Modern, mobile-responsive websites built to convert visitors into leads — whether it's a brand new build or a full redesign of what you already have.</p>
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about">
        <div className="about-visual">
          <div className="about-glow"></div>
          <div className="about-visual-inner">
            <div className="big-icon">🚀</div>
            <p>Focused on results.<br />Built for growth.</p>
          </div>
        </div>
        <div className="about-content">
          <div className="section-label">About Us</div>
          <h2 className="section-title">Performance First.<br />Always.</h2>
          <p className="section-sub">LevRise Marketing is a boutique performance agency focused entirely on paid media that generates real, measurable returns for our clients.</p>
          <ul className="about-list">
            <li>Full transparency — you always know where your budget is going</li>
            <li>No retainer fluff — every deliverable is tied to campaign performance</li>
            <li>Direct access to your strategist, not an account manager</li>
            <li>Weekly reporting with actionable insights, not just screenshots</li>
          </ul>
          <a href="#contact"><ButtonColorful label="Work With Us" className="h-12 px-6 text-base" /></a>
        </div>
      </section>

      {/* GUARANTEE */}
      <section id="guarantee" style={{ background: 'var(--bg2)' }}>
        <div className="section-header">
          <div className="section-label">Our Promise</div>
          <h2 className="section-title">We Put Our Money<br />Where Our Mouth Is.</h2>
          <p className="section-sub">No fluff. No excuses. Just results — or we don't deserve your business.</p>
        </div>
        <div className="services-grid">
          {[
            { icon: '🎯', title: '30-Day Results Guarantee', desc: 'If we don\'t show you measurable progress within the first 30 days, you don\'t pay. Simple as that.' },
            { icon: '🔓', title: 'No Long-Term Contracts', desc: 'We earn your business every single month. Stay because the results are there — not because you\'re locked in.' },
            { icon: '📞', title: 'Free Strategy Call', desc: 'Book a free 30-minute audit. We\'ll look at your current marketing, find the gaps, and tell you exactly what we\'d do. No obligation.' },
            { icon: '💬', title: 'Direct Access. Always.', desc: 'You talk to Trevor directly — not an account manager, not a junior rep. The person who built your strategy is the person running it.' },
          ].map((g) => (
            <div className="service-card" key={g.title}>
              <div className="service-icon">{g.icon}</div>
              <h3>{g.title}</h3>
              <p>{g.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* HOW WE GET RESULTS */}
      <section id="results">
        <div className="section-header">
          <div className="section-label">Our Strategy</div>
          <h2 className="section-title">How We Get You<br />Real Results.</h2>
          <p className="section-sub">We don't guess. Every campaign follows a proven process built to attract high-quality leads and turn ad spend into revenue.</p>
        </div>
        <div className="services-grid">
          {[
            {
              step: '01',
              icon: '🔍',
              title: 'Deep Business Audit',
              desc: 'We start by understanding your business, your market, your competitors, and where the real opportunity is. No assumptions — just data.'
            },
            {
              step: '02',
              icon: '🎯',
              title: 'Precision Audience Targeting',
              desc: 'We identify exactly who your ideal customer is and build audiences that put your ads in front of people most likely to buy — not just anyone scrolling.'
            },
            {
              step: '03',
              icon: '✍️',
              title: 'High-Converting Creative & Copy',
              desc: 'We write the ads, build the creative, and craft the hooks. Every piece of content is designed to stop the scroll and drive action.'
            },
            {
              step: '04',
              icon: '📊',
              title: 'Launch, Track & Optimize',
              desc: 'Campaigns go live and we monitor performance daily. We kill what\'s not working, scale what is, and report everything back to you in plain English.'
            },
            {
              step: '05',
              icon: '📈',
              title: 'Scale What Works',
              desc: 'Once we find winning ads and audiences we scale them — more budget, more reach, more leads. This is where your cost per lead drops and ROAS climbs.'
            },
            {
              step: '06',
              icon: '🔁',
              title: 'Continuous Improvement',
              desc: 'Markets change. Audiences shift. We stay ahead of it — constantly testing new angles, creative, and targeting to keep performance strong month after month.'
            },
          ].map((s) => (
            <div className="service-card" key={s.step} style={{ borderTop: '3px solid var(--accent)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1rem' }}>
                <div style={{ color: 'var(--accent)', fontSize: '0.75rem', fontWeight: 800, letterSpacing: '1px' }}>STEP {s.step}</div>
                <div className="service-icon" style={{ margin: 0, width: '36px', height: '36px', fontSize: '1.1rem' }}>{s.icon}</div>
              </div>
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact">
        <div className="contact-info">
          <div className="section-label">Get In Touch</div>
          <h2 className="section-title">Ready to Scale?<br />Let's Talk.</h2>
          <p className="section-sub">Book a free 30-minute strategy call. We'll audit your current ads and show you exactly where you're leaving money on the table.</p>
          <div className="contact-details">
            <div className="contact-item">
              <div className="contact-item-icon">📞</div>
              <div className="contact-item-text"><strong>Phone</strong><span>(478) 595-9931</span></div>
            </div>
            <div className="contact-item">
              <div className="contact-item-icon">📧</div>
              <div className="contact-item-text"><strong>Email</strong><span>marketing@levrise.com</span></div>
            </div>
            <div className="contact-item">
              <div className="contact-item-icon">📍</div>
              <div className="contact-item-text"><strong>Address</strong><span>611 S Main St<br />Salt Lake City, UT 84111</span></div>
            </div>
          </div>
        </div>
        <div className="contact-form">
          <h3>Book Your Free Strategy Call</h3>
          <form action="https://formspree.io/f/xojydywg" method="POST">
            <div className="form-row">
              <div className="form-group">
                <label>First Name</label>
                <input type="text" name="first_name" placeholder="John" required />
              </div>
              <div className="form-group">
                <label>Last Name</label>
                <input type="text" name="last_name" placeholder="Doe" required />
              </div>
            </div>
            <div className="form-group">
              <label>Email</label>
              <input type="email" name="email" placeholder="john@company.com" required />
            </div>
            <div className="form-group">
              <label>Phone</label>
              <input type="tel" name="phone" placeholder="+1 (555) 000-0000" />
            </div>
            <div className="form-group">
              <label>Current Monthly Ad Spend</label>
              <select name="ad_spend">
                <option value="">Select range...</option>
                <option>Under $1,000/mo</option>
                <option>$1,000 – $5,000/mo</option>
                <option>$5,000 – $15,000/mo</option>
                <option>$15,000 – $50,000/mo</option>
                <option>$50,000+/mo</option>
              </select>
            </div>
            <div className="form-group">
              <label>Tell us about your business</label>
              <textarea name="message" placeholder="What do you sell? What's your current challenge?"></textarea>
            </div>
            <button type="submit" className="btn-submit">Book My Free Call →</button>
          </form>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <div className="footer-top">
          <div className="footer-brand">
            <div style={{ marginBottom: '0.75rem' }}><Logo height={64} /></div>
            <p>Performance marketing for brands that are serious about growth. Every campaign built to scale.</p>
          </div>
          <div className="footer-col">
            <h4>Services</h4>
            <ul>
              <li><a href="#services">Paid Social</a></li>
              <li><a href="#services">Funnel Strategy</a></li>
              <li><a href="#services">Ad Creative</a></li>
              <li><a href="#services">Tracking & Analytics</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Company</h4>
            <ul>
              <li><a href="#about">About</a></li>
              <li><a href="#testimonials">Results</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Connect</h4>
            <ul>
              <li><a href="#">Facebook</a></li>
              <li><a href="#">Instagram</a></li>
              <li><a href="#">LinkedIn</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 LevRise Marketing. All rights reserved.</span>
          <span>Privacy Policy · Terms of Service</span>
        </div>
      </footer>
    </div>
  )
}

export default App
