import { NavLink, useParams } from 'react-router-dom'
import { ArrowLeft, ArrowRight, Check, GraduationCap, Search, X } from 'lucide-react'
import { notifySuccess } from '../utils/notifications'

const steps = [
  { path: 'welcome', label: 'Welcome' },
  { path: 'personal', label: 'Personal Info' },
  { path: 'teach', label: 'Skills to Teach' },
  { path: 'learn', label: 'Skills to Learn' },
  { path: 'preferences', label: 'Preferences' },
  { path: 'preview', label: 'Preview' },
  { path: 'success', label: 'Complete' },
]

export default function OnboardingPage() {
  const { step = 'welcome' } = useParams()
  const index = Math.max(0, steps.findIndex((item) => item.path === step))
  const next = steps[index + 1]
  const previous = steps[index - 1]

  return (
    <div className="onboarding-page">
      <header className="onboarding-header">
        <NavLink to="/" className="auth-brand"><span><GraduationCap size={18} /></span><strong>Peeruno</strong></NavLink>
        <div className="onboarding-progress"><span style={{ width: `${((index + 1) / steps.length) * 100}%` }} /></div>
        <span>{index + 1} of 7</span>
      </header>
      <main className="onboarding-main">
        <nav className="onboarding-steps" aria-label="Onboarding steps">
          {steps.map((item, itemIndex) => (
            <NavLink key={item.path} to={`/onboarding/${item.path}`} className={itemIndex === index ? 'active' : itemIndex < index ? 'complete' : ''}>
              <span>{itemIndex < index ? <Check size={14} /> : itemIndex + 1}</span>
              <b>{item.label}</b>
            </NavLink>
          ))}
        </nav>
        <section className="onboarding-card">
          {step === 'welcome' && (
            <>
              <span className="eyebrow">Welcome to Peeruno</span>
              <h1>Let&apos;s build your learning profile.</h1>
              <p>Tell people what you can teach and what you want to learn.</p>
              <div className="onboarding-preview-grid"><div><GraduationCap /><b>Teach</b><span>Share practical skills</span></div><div><Search /><b>Learn</b><span>Find a learning partner</span></div></div>
            </>
          )}
          {step === 'personal' && (
            <>
              <span className="eyebrow">Personal information</span><h1>Introduce yourself</h1>
              <div className="platform-form-grid">
                <label>Full name<input defaultValue="Rahul Sharma" /></label>
                <label>Username<input defaultValue="rahulsharma" /></label>
                <label className="span-two">Short bio<textarea defaultValue="Backend developer learning UI/UX design." /></label>
              </div>
            </>
          )}
          {step === 'teach' && (
            <>
              <span className="eyebrow">Skills I can teach</span><h1>What can you share?</h1>
              <label className="onboarding-search"><Search size={18} /><input placeholder="Search skills" /></label>
              <div className="chip-picker"><button type="button" className="selected">Java Development <X size={14} /></button><button type="button" className="selected">Core Java <X size={14} /></button><button type="button">Python</button><button type="button">React</button></div>
            </>
          )}
          {step === 'learn' && (
            <>
              <span className="eyebrow">Skills I want to learn</span><h1>What would you like to learn?</h1>
              <label className="onboarding-search"><Search size={18} /><input placeholder="Search learning goals" /></label>
              <div className="chip-picker"><button type="button" className="selected">UI/UX Design <X size={14} /></button><button type="button" className="selected">Public Speaking <X size={14} /></button><button type="button">Figma</button></div>
            </>
          )}
          {step === 'preferences' && (
            <>
              <span className="eyebrow">Learning preferences</span><h1>How do you prefer to learn?</h1>
              <div className="option-grid"><button type="button" className="selected">Online</button><button type="button">In person</button><button type="button">Flexible</button></div>
              <label>Availability<select><option>Evenings</option><option>Weekends</option><option>Flexible</option></select></label>
            </>
          )}
          {step === 'preview' && (
            <>
              <span className="eyebrow">Profile preview</span><h1>Rahul Sharma</h1>
              <div className="profile-preview-card"><img src="/src/assets/rahul.svg" alt="" /><div><h2>Rahul Sharma</h2><p>Backend developer learning UI/UX design.</p><div className="skill-list"><b>Java Development</b><b>UI/UX Design</b></div></div></div>
            </>
          )}
          {step === 'success' && (
            <>
              <div className="success-icon"><Check size={32} /></div>
              <span className="eyebrow">Profile complete</span><h1>You&apos;re ready to discover your learning partners!</h1>
              <NavLink className="platform-primary" to="/dashboard" onClick={() => notifySuccess('Profile created locally.')}>Go to Dashboard</NavLink>
            </>
          )}
          {next && (
            <div className="onboarding-actions">
              {previous ? <NavLink className="platform-secondary" to={`/onboarding/${previous.path}`}><ArrowLeft size={16} /> Back</NavLink> : <span />}
              <NavLink className="platform-primary" to={`/onboarding/${next.path}`}>Continue <ArrowRight size={16} /></NavLink>
            </div>
          )}
        </section>
      </main>
    </div>
  )
}
