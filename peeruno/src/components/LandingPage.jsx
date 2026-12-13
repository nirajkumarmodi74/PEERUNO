import { useState } from 'react'
import {
  ArrowRight,
  BriefcaseBusiness,
  Camera,
  CheckCircle2,
  ChevronDown,
  Clapperboard,
  Code2,
  Languages,
  Megaphone,
  Mic2,
  Palette,
  Search,
  Users,
  ArrowLeftRight,
} from 'lucide-react'
import PublicNavbar from './PublicNavbar'
import Footer from './Footer'
import {
  featuredPeople,
  faqs,
  landingAssets,
  skillCategories,
  mobileSkillCategories,
  testimonials,
} from '../data/landingData'

const categoryIcons = {
  code: Code2,
  palette: Palette,
  business: BriefcaseBusiness,
  marketing: Megaphone,
  communication: Mic2,
  camera: Camera,
  video: Clapperboard,
  languages: Languages,
}

export default function LandingPage() {
  const [searchValue, setSearchValue] = useState('')

  const handleSearch = (event) => {
    event.preventDefault()
    const query = searchValue.trim()
    window.location.assign(query ? `/explore?q=${encodeURIComponent(query)}` : '/explore')
  }

  return (
    <div className="landing-page">
      <PublicNavbar />

      <main>
        <section className="hero-section">
          <div className="hero-inner page-container">
            <div className="hero-copy">
              <div className="hero-badge">
                <Users size={16} />
                <span>Learn Together. Grow Together.</span>
              </div>

              <h1>Your Skills Have Value. Exchange Them.</h1>
              <p className="hero-description">
                <span className="desktop-copy">Learn something new by sharing what you already know. Connect with people, exchange skills and grow together.</span>
                <span className="mobile-copy">Learn something new by sharing what you already know. Connect with peers, exchange skills and grow together.</span>
              </p>

              <form className="hero-search" onSubmit={handleSearch}>
                <label className="search-field">
                  <span className="sr-only">What do you want to learn?</span>
                  <Search size={19} aria-hidden="true" />
                  <input
                    className="desktop-search-input"
                    type="search"
                    value={searchValue}
                    onChange={(event) => setSearchValue(event.target.value)}
                    placeholder="Try Java, UI/UX Design, Video Editing..."
                  />
                  <input
                    className="mobile-search-input"
                    type="search"
                    value={searchValue}
                    onChange={(event) => setSearchValue(event.target.value)}
                    placeholder="Try Java, UI/UX, Video Editing..."
                  />
                </label>
                <button className="button button-primary" type="submit">
                  <span className="desktop-copy">Explore</span>
                  <span className="mobile-copy">Explore Skills</span>
                </button>
              </form>

              <div className="hero-actions">
                <a className="button button-accent" href="/signup">
                  Start Your Learning Journey
                </a>
                <a className="button button-secondary" href="/explore">
                  <span className="desktop-copy">Explore Skills</span>
                  <span className="mobile-copy">Browse Categories</span>
                </a>
              </div>
            </div>

            <div className="hero-visual">
              <div className="hero-image-wrap">
                <img
                  src={landingAssets.heroPeers}
                  alt="Two peers collaborating over a laptop and design wireframes"
                />
              </div>

              <div className="match-preview">
                <div className="match-person">
                  <img src={landingAssets.rahulAvatar} alt="Rahul Sharma" />
                  <div className="match-person-copy">
                    <strong>Rahul Sharma</strong>
                    <span>Teaches Java · Learns UI/UX</span>
                  </div>
                </div>
                <span className="match-badge">
                  <ArrowLeftRight size={14} />
                  <span className="desktop-copy">Mutual Match</span>
                  <span className="mobile-copy">Match</span>
                </span>
                <span className="match-divider" aria-hidden="true"></span>
                <div className="match-person">
                  <img src={landingAssets.priyaAvatar} alt="Priya Verma" />
                  <div className="match-person-copy">
                    <strong>Priya Verma</strong>
                    <span>Teaches UI/UX · Learns Java</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="community-snapshot" aria-label="Community snapshot">
          <div className="page-container snapshot-inner">
            <div className="snapshot-caption">
              <span className="desktop-copy">Illustrative prototype community snapshot</span>
              <span className="desktop-copy">Sample Preview Data</span>
              <span className="mobile-copy">Community Snapshot</span>
              <span className="mobile-copy">Sample Data</span>
            </div>
            <div className="snapshot-grid">
              <article>
                <strong>40+</strong>
                <p className="desktop-copy">Sample skill topics across tech, design and communication</p>
                <p className="mobile-copy">Skill topics</p>
              </article>
              <article>
                <strong>1-on-1</strong>
                <p className="desktop-copy">Direct peer-to-peer learning sessions scheduled by you</p>
                <p className="mobile-copy">Live sessions</p>
              </article>
              <article>
                <strong className="sage-text">Free</strong>
                <p className="desktop-copy">Exchange knowledge without paying course fees</p>
                <p className="mobile-copy">Peer swap</p>
              </article>
            </div>
          </div>
        </section>

        <section className="how-section section-white" id="how-it-works">
          <div className="page-container section-inner">
            <div className="section-heading">
              <h2>How Peeruno Works</h2>
              <p className="desktop-copy">Three simple steps to start teaching what you know and learning what you need.</p>
              <p className="mobile-copy">Three simple steps to start teaching and learning.</p>
            </div>
            <div className="steps-grid">
              <article className="step-card">
                <span>01 — Share Your Skills</span>
                <h3>Tell people what you know and what you want to learn.</h3>
                <p>Add your strengths, your experience level, and the skills you are excited to pick up next.</p>
              </article>
              <article className="step-card">
                <span>02 — Find Your Match</span>
                <h3>Discover people with complementary skills.</h3>
                <p>Browse learners whose teaching skills match your goals and whose goals match yours.</p>
              </article>
              <article className="step-card">
                <span>03 — Learn Together</span>
                <h3>Connect, exchange knowledge and grow.</h3>
                <p>Send a learning request, agree on a time, and hold focused online or in-person sessions.</p>
              </article>
            </div>
          </div>
        </section>

        <section className="categories-section" id="featured-skills">
          <div className="page-container section-inner">
            <div className="section-heading-row">
              <div className="section-heading">
                <h2 className="desktop-copy">Explore Skill Categories</h2>
                <h2 className="mobile-copy">Skill Categories</h2>
                <p className="desktop-copy">From software engineering to creative storytelling, find a partner in every craft.</p>
              </div>
              <a className="text-link desktop-copy" href="/explore">
                Browse all skills <ArrowRight size={17} />
              </a>
              <a className="text-link mobile-copy" href="/explore">See all</a>
            </div>

            <div className="category-grid desktop-category-grid">
              {skillCategories.map((category) => {
                const Icon = categoryIcons[category.icon]
                return (
                  <a className="category-card" href={`/explore?q=${encodeURIComponent(category.name)}`} key={category.name}>
                    <span className="category-icon" aria-hidden="true">
                      <Icon size={21} />
                    </span>
                    <div>
                      <h3>{category.name}</h3>
                      <p>{category.skills}</p>
                    </div>
                  </a>
                )
              })}
            </div>
            <div className="category-grid mobile-category-grid">
              {mobileSkillCategories.map((category) => {
                const Icon = categoryIcons[category.icon]
                return (
                  <a className="category-card" href={`/explore?q=${encodeURIComponent(category.name)}`} key={category.name}>
                    <span className="category-icon" aria-hidden="true">
                      <Icon size={21} />
                    </span>
                    <div>
                      <h3>{category.name}</h3>
                      <p>{category.skills}</p>
                    </div>
                  </a>
                )
              })}
            </div>
          </div>
        </section>

        <section className="people-section section-white">
          <div className="page-container section-inner">
            <div className="section-heading people-heading">
              <h2 className="desktop-copy">Meet Sample Learning Partners</h2>
              <h2 className="mobile-copy">Sample Learning Partners</h2>
              <p className="desktop-copy">Illustrative profiles showing how complementary skills connect on Peeruno.</p>
              <p className="mobile-copy">See how complementary skills connect on Peeruno.</p>
            </div>
            <div className="people-grid">
              {featuredPeople.map((person) => (
                <article className="person-card" key={person.name}>
                  <div className="person-card-main">
                    <header className="person-header">
                      <img src={person.avatar} alt={person.name} />
                      <div>
                        <h3>{person.name}</h3>
                        <p>{person.availability}</p>
                      </div>
                    </header>
                    <p className="person-description">{person.description}</p>
                    <div className="person-skills">
                      <span>Can Teach</span>
                      <div className="skill-list">
                        <b className="skill-chip teach-chip">{person.teaches}</b>
                      </div>
                      <span>Wants to Learn</span>
                      <div className="skill-list">
                        <b className="skill-chip">{person.learns}</b>
                      </div>
                    </div>
                    <div className="mobile-person-skills">
                      <b className="skill-chip teach-chip">Teaches: {person.teaches}</b>
                      <b className="skill-chip">Wants: {person.learns}</b>
                    </div>
                  </div>
                  <footer>
                    <a className="button button-secondary full-width" href="/explore">
                      View Profile
                    </a>
                  </footer>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="why-section" id="why-peeruno">
          <div className="page-container why-inner">
            <div className="why-copy">
              <h2>Why Peeruno?</h2>
              <p>Built for genuine collaboration—not passive video playlists.</p>
              <ul>
                <li><CheckCircle2 size={20} /><span>Learn from real people with hands-on experience</span></li>
                <li><CheckCircle2 size={20} /><span>Share what you know and sharpen your own mastery</span></li>
                <li><CheckCircle2 size={20} /><span>Build meaningful connections across disciplines</span></li>
                <li><CheckCircle2 size={20} /><span>Improve practical skills without depending on paid courses</span></li>
              </ul>
            </div>

            <div className="testimonials-grid">
              {testimonials.map((testimonial) => (
                <blockquote className="testimonial-card" key={testimonial.name}>
                  <p>“{testimonial.quote}”</p>
                  <footer>
                    <img src={testimonial.avatar} alt={testimonial.name} />
                    <div>
                      <strong>{testimonial.name}</strong>
                      <span>Sample Member Story</span>
                    </div>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </section>

        <section className="faq-section" id="faq">
          <div className="faq-inner">
            <h2>Frequently Asked Questions</h2>
            <div className="faq-list">
              {faqs.map((faq, index) => (
                <details key={faq.question} open={index === 0}>
                  <summary>
                    <span>{faq.question}</span>
                    <ChevronDown size={20} aria-hidden="true" />
                  </summary>
                  <p>{faq.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="final-cta" id="join">
          <div>
            <h2>Someone knows what you want to learn. You might know what they want to learn.</h2>
            <a className="button button-accent" href="/signup">
              Join Peeruno
            </a>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  )
}
