import { useState, useEffect } from 'react'
import './App.css'
import logo from './assets/logo.jpeg'

/* Scroll-reveal: fade + zoom-in every element with class "reveal" as it
   enters the viewport. Runs once on mount. */
function useScrollReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal')
    if (!('IntersectionObserver' in window)) {
      els.forEach((el) => el.classList.add('reveal--in'))
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal--in')
            io.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px' }
    )
    els.forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])
}
import {
  NAV,
  STATS,
  TICKER,
  ANNOUNCE,
  SLOGANS,
  LANGUAGES,
  ISSUES,
  TRACKER,
  DEMANDS,
  FAQS,
  ARTICLES,
  MEMBER_TRAITS,
  FOOTER,
  SOCIALS,
} from './data'

/* ---------------------------------- Logo --------------------------------- */
function BugMark({ size = 26 }) {
  return (
    <img
      src={logo}
      alt="Commission-Mukt Bharat logo"
      className="logo-img"
      style={{ height: size, width: 'auto' }}
    />
  )
}

/* --------------------- Big slogan band (below hero) ---------------------- */
function SloganMarquee() {
  const items = [...SLOGANS, ...SLOGANS, ...SLOGANS]
  return (
    <div className="slogans">
      <div className="slogans-track">
        {items.map((s, i) => (
          <span className="slogan-item" key={i}>
            {s}
            <span className="slogan-sep">✦</span>
          </span>
        ))}
      </div>
    </div>
  )
}

/* ----------------------- Announce strip (above nav) ---------------------- */
function AnnounceBar() {
  const items = [...ANNOUNCE, ...ANNOUNCE]
  return (
    <div className="announce">
      <div className="announce-track">
        {items.map((t, i) => (
          <span className="announce-item" key={i}>
            <span className="announce-star">✦</span> {t}
          </span>
        ))}
      </div>
    </div>
  )
}

/* ----------------------- Language dropdown (navbar) ---------------------- */
function LangSelect() {
  const [open, setOpen] = useState(false)
  const [lang, setLang] = useState(LANGUAGES[0])

  // close when clicking outside the dropdown
  useEffect(() => {
    if (!open) return
    const onClick = (e) => {
      if (!e.target.closest('.lang-wrap')) setOpen(false)
    }
    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [open])

  return (
    <div className={`lang-wrap ${open ? 'lang-wrap--open' : ''}`}>
      <button
        className="lang"
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        <span className="lang-globe">🌐</span>
        <span className="lang-current">{lang.name}</span>
        <span className="lang-caret">▾</span>
      </button>
      {open && (
        <ul className="lang-menu" role="listbox">
          {LANGUAGES.map((l) => (
            <li key={l.code}>
              <button
                type="button"
                role="option"
                aria-selected={l.code === lang.code}
                className={`lang-opt ${l.code === lang.code ? 'is-active' : ''}`}
                onClick={() => {
                  setLang(l)
                  setOpen(false)
                }}
              >
                {l.name}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

/* --------------------------------- Header -------------------------------- */
function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header className="site-header">
      <div className="container header-inner">
        <a className="brand" href="#top">
          <span className="brand-bug"><BugMark size={46} /></span>
          <span className="brand-text">
            Commission-Mukt<br /><strong>Bharat</strong>
          </span>
        </a>

        <nav className={`nav ${open ? 'nav--open' : ''}`}>
          {NAV.map((item) => (
            <a key={item.label} href={item.href} onClick={() => setOpen(false)}>
              {item.label}
            </a>
          ))}
        </nav>

        <div className="header-actions">
          <LangSelect />
          <a className="btn btn--ghost" href="#issues">Raise an issue →</a>
          <a className="btn btn--solid" href="#join">Join the party →</a>
          <button
            className="menu-toggle"
            type="button"
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
          >
            <span /><span /><span />
          </button>
        </div>
      </div>
    </header>
  )
}

/* ---------------------------------- Hero --------------------------------- */
function Hero() {
  return (
    <section className="hero" id="top">
      <div className="container hero-grid">
        <div className="hero-copy reveal">
          <span className="eyebrow">Est. 2026 · No corporate donors</span>
          <h1>
            Voice of the <span className="accent grad-text">Burnt-Out Youth.</span>
          </h1>
          <p className="lead">
            A party for a generation raised on promises, push notifications, and
            low-battery warnings. Over-educated, under-employed, and finally
            organised.
          </p>
          <div className="hero-cta">
            <a className="btn btn--solid btn--lg" href="#join">Join the party →</a>
            <a className="btn btn--outline btn--lg" href="#demands">Read the manifesto</a>
          </div>
          <div className="stats">
            {STATS.map((s, i) => (
              <div className="stat reveal" style={{ '--d': `${i * 90}ms` }} key={s.label}>
                <div className="stat-value">{s.value}</div>
                <div className="stat-label">{s.label}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="hero-art reveal" aria-hidden="true">
          <div className="poster">
            <div className="poster-bg"></div>
            <div className="poster-content">
              <div className="poster-bug"><BugMark size={120} /></div>
              <div className="poster-tag">Commission-Mukt Bharat</div>
              <div className="poster-sub">Towards a corruption-free India.</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* --------------------------------- Ticker -------------------------------- */
function Ticker() {
  const items = [...TICKER, ...TICKER]
  return (
    <div className="ticker">
      <div className="ticker-track">
        {items.map((t, i) => (
          <span className="ticker-item" key={i}>
            <span className="ticker-dot">●</span> {t}
          </span>
        ))}
      </div>
    </div>
  )
}

/* --------------------------------- Vision -------------------------------- */
function Vision() {
  return (
    <section className="section" id="vision">
      <div className="container two-col">
        <div className="col-head reveal">
          <span className="kicker">Our movement’s vision</span>
          <h2>We are not anti-everything. We are anti-being-ignored.</h2>
        </div>
        <div className="col-body reveal" style={{ '--d': '120ms' }}>
          <p>
            We built this for the people stuck in the gap between what they were
            promised and what they got — qualified on paper, exhausted in
            practice, and tired of being told to wait their turn.
          </p>
          <p>
            A corruption-free India is the point. No commission at the counter,
            no cut for a clearance. A generation that has finally decided to stop
            paying to be heard.
          </p>
        </div>
      </div>
    </section>
  )
}

/* --------------------------------- Demands ------------------------------- */
function Demands() {
  return (
    <section className="section section--dark" id="demands">
      <div className="container">
        <div className="section-head reveal">
          <span className="kicker kicker--light">The manifesto</span>
          <h2>Five demands. No footnotes.</h2>
        </div>
        <ol className="demands">
          {DEMANDS.map((d, i) => (
            <li className="demand reveal" style={{ '--d': `${i * 90}ms` }} key={d.n}>
              <span className="demand-n">{d.n}</span>
              <div>
                <h3>{d.title}</h3>
                <p>{d.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}

/* ----------------------------------- FAQ --------------------------------- */
function Faq() {
  const [open, setOpen] = useState(0)
  return (
    <section className="section" id="faq">
      <div className="container two-col">
        <div className="col-head reveal">
          <span className="kicker">FAQ</span>
          <h2>The eight questions we get asked most.</h2>
        </div>
        <div className="col-body faq-list">
          {FAQS.map((f, i) => (
            <div className={`faq reveal ${open === i ? 'faq--open' : ''}`} style={{ '--d': `${i * 55}ms` }} key={f.q}>
              <button
                className="faq-q"
                type="button"
                onClick={() => setOpen(open === i ? -1 : i)}
                aria-expanded={open === i}
              >
                <span>{f.q}</span>
                <span className="faq-icon">{open === i ? '–' : '+'}</span>
              </button>
              {open === i && <p className="faq-a">{f.a}</p>}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* -------------------------------- Articles ------------------------------- */
function Articles() {
  return (
    <section className="section section--cream" id="articles">
      <div className="container">
        <div className="section-head reveal">
          <span className="kicker">The journal</span>
          <h2>Longer reads for the doom-scroll breaks.</h2>
        </div>
        <div className="article-grid">
          {ARTICLES.map((a, i) => (
            <article className="article-card reveal" style={{ '--d': `${i * 110}ms` }} key={a.title}>
              <div className="article-meta">{a.date} · {a.read}</div>
              <h3>{a.title}</h3>
              <p>{a.excerpt}</p>
              <a className="text-link" href="#articles">Read article →</a>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

/* -------------------------------- Members -------------------------------- */
function Members() {
  return (
    <section className="section" id="members">
      <div className="container">
        <div className="section-head reveal">
          <span className="kicker">Membership requirements</span>
          <h2>You probably already qualify.</h2>
        </div>
        <div className="member-grid">
          {MEMBER_TRAITS.map((m, i) => (
            <div className="member-card reveal" style={{ '--d': `${i * 90}ms` }} key={m.title}>
              <span className="check">✓</span>
              <h3>{m.title}</h3>
              <p>{m.sub}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ------------------------------ Revolutionaries -------------------------- */
function Gallery() {
  return (
    <section className="section section--dark" id="gallery">
      <div className="container gallery">
        <div className="gallery-poster reveal" aria-hidden="true">
          <div className="poster-bg"></div>
          <div className="poster-content">
            <BugMark size={88} />
            <div className="gallery-year">1857 → 2026</div>
          </div>
        </div>
        <div className="gallery-copy reveal" style={{ '--d': '120ms' }}>
          <span className="kicker kicker--light">In their footsteps</span>
          <h2>Honouring the courage of India’s revolutionaries.</h2>
          <p>
            They were called troublemakers too. We keep their portraits close as
            a reminder that being inconvenient to power has always been the
            point.
          </p>
        </div>
      </div>
    </section>
  )
}

/* --------------------------------- Issues -------------------------------- */
function Issues() {
  const [form, setForm] = useState({ name: '', email: '', issue: '' })
  const [sent, setSent] = useState(false)
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })
  return (
    <section className="section section--cream" id="issues">
      <div className="container">
        <div className="section-head reveal">
          <span className="kicker">The issues</span>
          <h2>What we are actually angry about.</h2>
        </div>
        <div className="issues-grid">
          {ISSUES.map((it, i) => (
            <div className="issue-card reveal" style={{ '--d': `${i * 80}ms` }} key={it.title}>
              <span className="issue-tag">{it.tag}</span>
              <h3>{it.title}</h3>
              <p>{it.body}</p>
            </div>
          ))}
        </div>

        <div className="raise reveal" id="raise">
          <div className="raise-copy">
            <span className="kicker">Raise an issue</span>
            <h3>Something broken near you? Tell us.</h3>
            <p>It goes to a human, not a void. No login, no nonsense.</p>
          </div>
          <form
            className="raise-form"
            onSubmit={(e) => {
              e.preventDefault()
              if (form.name && form.email && form.issue) setSent(true)
            }}
          >
            {sent ? (
              <div className="form-done">
                ✓ Thanks, {form.name.split(' ')[0] || 'comrade'} — your issue is logged.
              </div>
            ) : (
              <>
                <div className="field-row">
                  <input placeholder="Your name" value={form.name} onChange={set('name')} required />
                  <input type="email" placeholder="Email" value={form.email} onChange={set('email')} required />
                </div>
                <textarea
                  placeholder="Describe the issue — what, where, and how long it has been ignored."
                  rows={4}
                  value={form.issue}
                  onChange={set('issue')}
                  required
                />
                <button className="btn btn--solid btn--lg" type="submit">Submit issue →</button>
              </>
            )}
          </form>
        </div>
      </div>
    </section>
  )
}

/* --------------------------------- Tracker ------------------------------- */
function Tracker() {
  const cls = (s) =>
    'status status--' + s.toLowerCase().replace(/\s+/g, '-')
  return (
    <section className="section" id="tracker">
      <div className="container">
        <div className="section-head reveal">
          <span className="kicker">The tracker</span>
          <h2>Promises made. Promises… tracked.</h2>
        </div>
        <div className="tracker-list">
          <div className="tracker-head">
            <span>Promise</span>
            <span>Made by</span>
            <span>Status</span>
          </div>
          {TRACKER.map((row, i) => (
            <div className="tracker-row reveal" style={{ '--d': `${i * 70}ms` }} key={row.promise}>
              <span className="tracker-promise">{row.promise}</span>
              <span className="tracker-who">{row.who}</span>
              <span className={cls(row.status)}>{row.status}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ---------------------------------- Join --------------------------------- */
function Join() {
  const [form, setForm] = useState({ name: '', email: '', city: '' })
  const [joined, setJoined] = useState(false)
  const set = (k) => (e) => setForm({ ...form, [k]: e.target.value })
  return (
    <section className="section section--dark" id="join">
      <div className="container join-grid">
        <div className="join-copy reveal">
          <span className="kicker kicker--light">Join the party</span>
          <h2>Membership is free. Always will be.</h2>
          <p>
            No fees, no corporate donors, no fine print. Lifelong membership —
            revocable only by you. Add your name to the 21,535 already in.
          </p>
          <ul className="join-perks">
            <li>✓ A member ID and a clear conscience</li>
            <li>✓ Vote on every demand we take up</li>
            <li>✓ Zero spam — one email, when it matters</li>
          </ul>
        </div>
        <form
          className="join-form reveal"
          style={{ '--d': '120ms' }}
          onSubmit={(e) => {
            e.preventDefault()
            if (form.name && form.email) setJoined(true)
          }}
        >
          {joined ? (
            <div className="form-done">
              ✓ Welcome aboard, {form.name.split(' ')[0] || 'comrade'}. You are member #21,536.
            </div>
          ) : (
            <>
              <label>Full name<input value={form.name} onChange={set('name')} placeholder="Your name" required /></label>
              <label>Email<input type="email" value={form.email} onChange={set('email')} placeholder="you@example.com" required /></label>
              <label>City<input value={form.city} onChange={set('city')} placeholder="Where the wifi works for you" /></label>
              <button className="btn btn--solid btn--lg" type="submit">Become a member →</button>
              <span className="join-fine">By joining you agree to be mildly, productively furious.</span>
            </>
          )}
        </form>
      </div>
    </section>
  )
}

/* -------------------------------- Contact -------------------------------- */
function Contact() {
  return (
    <section className="section" id="contact">
      <div className="container two-col">
        <div className="col-head reveal">
          <span className="kicker">Contact</span>
          <h2>Headquarters: wherever the wifi works.</h2>
        </div>
        <div className="col-body contact-body reveal" style={{ '--d': '120ms' }}>
          <div className="contact-row">
            <span className="contact-label">General</span>
            <a href="mailto:hello@commissionmuktbharat.com">hello@commissionmuktbharat.com</a>
          </div>
          <div className="contact-row">
            <span className="contact-label">Press</span>
            <a href="mailto:press@commissionmuktbharat.com">press@commissionmuktbharat.com</a>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ------------------------------- Newsletter ------------------------------ */
function Newsletter() {
  const [email, setEmail] = useState('')
  const [done, setDone] = useState(false)
  return (
    <section className="newsletter" id="newsletter">
      <div className="container newsletter-inner reveal">
        <div>
          <h2>One email. When it matters.</h2>
          <p>No spam, no fundraising guilt-trips. Just the moments that count.</p>
        </div>
        <form
          className="newsletter-form"
          onSubmit={(e) => {
            e.preventDefault()
            if (email.trim()) setDone(true)
          }}
        >
          {done ? (
            <span className="newsletter-done">You’re on the list ✓</span>
          ) : (
            <>
              <input
                type="email"
                required
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <button className="btn btn--solid" type="submit">Subscribe →</button>
            </>
          )}
        </form>
      </div>
    </section>
  )
}

/* --------------------------------- Footer -------------------------------- */
function Footer() {
  const cols = [
    { title: 'The party', links: FOOTER.party },
    { title: 'Topics', links: FOOTER.topics },
    { title: 'Get involved', links: FOOTER.involved },
    { title: 'Legal', links: FOOTER.legal },
  ]
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <span className="brand-bug"><BugMark size={64} /></span>
          <p className="footer-tag">Commission-Mukt Bharat</p>
          <p className="footer-note">Voice of the burnt-out youth.</p>
          <div className="socials">
            {SOCIALS.map((s) => (
              <a key={s} href="#" className="social" title={s}>{s[0]}</a>
            ))}
          </div>
        </div>
        {cols.map((c) => (
          <div className="footer-col" key={c.title}>
            <h4>{c.title}</h4>
            <ul>
              {c.links.map((l) => (
                <li key={l.label}><a href={l.href}>{l.label}</a></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="container footer-bottom">
        <span>© 2026 Commission-Mukt Bharat · All rights reserved.</span>
        <span className="footer-disclaimer">
          A work of political satire. Any resemblance to a functioning democracy
          is intentional.
        </span>
      </div>
    </footer>
  )
}

/* ---------------------------------- App ---------------------------------- */
export default function App() {
  useScrollReveal()
  return (
    <>
      <AnnounceBar />
      <Header />
      <Ticker />
      <main>
        <Hero />
        <SloganMarquee />
        <Vision />
        <Demands />
        <Faq />
        <Articles />
        <Members />
        <Issues />
        <Tracker />
        <Gallery />
        <Join />
        <Contact />
        <Newsletter />
      </main>
      <Footer />
    </>
  )
}
