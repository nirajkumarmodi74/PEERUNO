import { NavLink, useLocation, useNavigate, useParams } from 'react-router-dom'
import {
  ArrowLeft,
  Bookmark,
  CalendarDays,
  Check,
  ChevronRight,
  Clock3,
  Filter,
  Flag,
  GraduationCap,
  MapPin,
  Search,
  Send,
  Shield,
  Star,
  UserRoundX,
  LockKeyhole,
  Mail,
  Eye,
  EyeOff,
  Bell,
  Trash2,
} from 'lucide-react'
import { useState } from 'react'
import AppShell from '../components/AppShell'
import StateView from '../components/StateView'
import { useAuth } from '../context/useAuth'
import { conversations, currentUser, people, platformRepository, requests, sessions } from '../data/platformData'
import { notifyError, notifyInfo, notifySuccess, notifyWarning } from '../utils/notifications'

function PageCard({ children, className = '' }) {
  return <section className={`platform-card ${className}`}>{children}</section>
}

function Avatar({ person, size = 'md' }) {
  return <img className={`platform-avatar ${size}`} src={person.avatar} alt={person.name} />
}

export function AuthPage({ mode = 'login' }) {
  const isSignup = mode === 'signup'
  const isReset = mode === 'reset'
  const isForgot = mode === 'forgot'
  const { login, register } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const [submitted, setSubmitted] = useState(false)
  const [fieldErrors, setFieldErrors] = useState({})
  const [submissionError, setSubmissionError] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [passwordVisible, setPasswordVisible] = useState(false)

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (isSubmitting) return
    setFieldErrors({})
    setSubmissionError('')
    if (isForgot || isReset) {
      setSubmitted(true)
      notifySuccess(isReset ? 'Password updated locally.' : 'Password recovery request submitted.')
      return
    }
    const form = new FormData(event.currentTarget)
    const name = String(form.get('fullName') || '').trim()
    const email = String(form.get('email') || '').trim()
    const password = String(form.get('password') || '')
    const confirmPassword = String(form.get('confirmPassword') || '')
    const errors = {}
    const validEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)

    if (isSignup && !name) errors.fullName = 'Enter your full name.'
    if (!email) errors.email = 'Enter your email address.'
    else if (!validEmail) errors.email = 'Enter a valid email address.'
    if (!password) errors.password = 'Enter your password.'
    else if (isSignup && password.length < 12) errors.password = 'Password must be at least 12 characters.'
    if (isSignup && !confirmPassword) errors.confirmPassword = 'Confirm your password.'
    else if (isSignup && confirmPassword !== password) errors.confirmPassword = 'Passwords do not match.'
    if (isSignup && !form.has('terms')) errors.terms = 'You must agree to the Terms of Service and Privacy Policy.'

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors)
      return
    }

    setIsSubmitting(true)
    try {
      if (isSignup) {
        await register({ name, email, password })
        notifySuccess('Account created successfully!')
        navigate('/onboarding/welcome', { replace: true })
      } else {
        await login(email, password)
        notifySuccess('Welcome back to Peeruno!')
        const destination = typeof location.state?.from === 'string' ? location.state.from : '/dashboard'
        navigate(destination, { replace: true })
      }
    } catch (caughtError) {
      if (isSignup && caughtError.code === 'DUPLICATE_EMAIL') {
        setSubmissionError('An account with this email already exists.')
        notifyError('An account with this email already exists.')
      } else {
        setSubmissionError(isSignup ? 'Unable to create your account. Please try again.' : 'Invalid email or password.')
        notifyError(isSignup ? 'Unable to create your account. Please try again.' : 'Invalid email or password.')
      }
    } finally {
      setIsSubmitting(false)
    }
  }

  if (submitted) {
    return (
      <StateView
        type="success"
        title={isReset ? 'Password updated' : 'Check your email'}
        description={isReset ? 'You can now log in with your new password.' : 'If an account exists for that email, a recovery link has been sent.'}
        action={isReset ? 'Return to login' : 'Back to login'}
        actionTo="/login"
      />
    )
  }

  return (
    <div className={`auth-page ${isSignup ? 'signup' : ''}`}>
      <aside className="auth-brand-panel">
        <NavLink className="auth-brand" to="/"><span><GraduationCap size={20} /></span><strong>Peeruno</strong></NavLink>
        <div>
          <h2>Learn Together.<br />Grow Together.</h2>
          <p>Share what you know. Find people who can help you learn what is next.</p>
        </div>
        <div className="auth-quote">“The best learning starts with a real human connection.”</div>
      </aside>
      <main className="auth-form-panel">
        <form className="auth-form" onSubmit={handleSubmit} noValidate={!isForgot && !isReset}>
          <NavLink className="auth-mobile-brand" to="/"><GraduationCap size={18} /> <strong>Peeruno</strong></NavLink>
          <h1>{isSignup ? 'Create your account' : isForgot ? 'Forgot your password?' : isReset ? 'Set a new password' : 'Log in to Peeruno'}</h1>
          <p>{isSignup ? 'Start your peer-to-peer learning journey.' : isForgot ? 'Enter your email and we will send you a recovery link.' : isReset ? 'Choose a strong password for your account.' : 'Welcome back to your learning circle.'}</p>
          {isSignup && (
            <label htmlFor="fullName">Full name
              <input id="fullName" name="fullName" required autoComplete="name" placeholder="Enter your full name" aria-invalid={Boolean(fieldErrors.fullName)} aria-describedby={fieldErrors.fullName ? 'fullName-error' : undefined} />
              {fieldErrors.fullName && <span id="fullName-error" className="auth-field-error">{fieldErrors.fullName}</span>}
            </label>
          )}
          {!isReset && (
            <label htmlFor="email">Email address
              <input id="email" name="email" required type="email" autoComplete="email" placeholder="you@example.com" aria-invalid={Boolean(fieldErrors.email)} aria-describedby={fieldErrors.email ? 'email-error' : undefined} />
              {fieldErrors.email && <span id="email-error" className="auth-field-error">{fieldErrors.email}</span>}
            </label>
          )}
          {!isForgot && (
            <label htmlFor="password">Password
              <span className="password-input"><input id="password" name="password" required autoComplete={isSignup ? 'new-password' : 'current-password'} type={passwordVisible ? 'text' : 'password'} placeholder="Enter your password" aria-invalid={Boolean(fieldErrors.password)} aria-describedby={fieldErrors.password ? 'password-error' : undefined} /><button type="button" aria-label={passwordVisible ? 'Hide password' : 'Show password'} onClick={() => setPasswordVisible((visible) => !visible)}>{passwordVisible ? <EyeOff size={18} /> : <Eye size={18} />}</button></span>
              {fieldErrors.password && <span id="password-error" className="auth-field-error">{fieldErrors.password}</span>}
            </label>
          )}
          {isSignup || isReset ? (
            <label htmlFor="confirmPassword">Confirm password
              <span className="password-input"><input id="confirmPassword" name="confirmPassword" required autoComplete="new-password" type={passwordVisible ? 'text' : 'password'} placeholder="Confirm your password" aria-invalid={Boolean(fieldErrors.confirmPassword)} aria-describedby={fieldErrors.confirmPassword ? 'confirmPassword-error' : undefined} /><button type="button" aria-label={passwordVisible ? 'Hide password' : 'Show password'} onClick={() => setPasswordVisible((visible) => !visible)}>{passwordVisible ? <EyeOff size={18} /> : <Eye size={18} />}</button></span>
              {fieldErrors.confirmPassword && <span id="confirmPassword-error" className="auth-field-error">{fieldErrors.confirmPassword}</span>}
            </label>
          ) : null}
          {isSignup && <label className="check-label"><input name="terms" type="checkbox" required aria-invalid={Boolean(fieldErrors.terms)} aria-describedby={fieldErrors.terms ? 'terms-error' : undefined} /><span>I agree to the Terms of Service and Privacy Policy.{fieldErrors.terms && <span id="terms-error" className="auth-field-error">{fieldErrors.terms}</span>}</span></label>}
          {submissionError && <p className="auth-error" role="alert">{submissionError}</p>}
          <button className="platform-primary" type="submit" disabled={isSubmitting}>{isSubmitting ? 'Please wait…' : isSignup ? 'Create Account' : isForgot ? 'Send Reset Link' : isReset ? 'Update Password' : 'Log In'}</button>
          {!isSignup && !isForgot && !isReset && <NavLink className="auth-link" to="/forgot-password">Forgot password?</NavLink>}
          {isForgot && <NavLink className="auth-link" to="/login">Back to login</NavLink>}
          {isReset && <NavLink className="auth-link" to="/login">Return to login</NavLink>}
          {isSignup && <p className="auth-switch">Already have an account? <NavLink to="/login">Log in</NavLink></p>}
          {!isSignup && !isForgot && !isReset && <p className="auth-switch">New to Peeruno? <NavLink to="/signup">Create an account</NavLink></p>}
        </form>
      </main>
    </div>
  )
}

export function DashboardPage() {
  return (
    <AppShell title="Dashboard">
      <div className="welcome-row">
        <div><span>Tuesday, 13 December</span><h2>Good morning, Rahul!</h2><p>Here is what is happening in your learning circle.</p></div>
        <NavLink className="platform-primary" to="/explore"><Search size={16} /> Find a Partner</NavLink>
      </div>
      <div className="summary-grid">
        <PageCard><span>Teaching Skills</span><strong>3</strong><small>Skills you can share</small></PageCard>
        <PageCard><span>Learning Goals</span><strong>2</strong><small>Skills to learn</small></PageCard>
        <PageCard><span>Learning Partners</span><strong>5</strong><small>Active connections</small></PageCard>
        <PageCard><span>Upcoming Sessions</span><strong>2</strong><small>Next 7 days</small></PageCard>
      </div>
      <div className="dashboard-grid">
        <PageCard className="dashboard-skills">
          <div className="card-heading"><h3>My Skills</h3><NavLink to="/skills">Manage <ChevronRight size={15} /></NavLink></div>
          <div className="skill-column"><span>Skills I can teach</span><div className="chip-row"><b>Java Development</b><b>Core Java</b></div></div>
          <div className="skill-column"><span>Skills I want to learn</span><div className="chip-row"><b>UI/UX Design</b><b>Public Speaking</b></div></div>
        </PageCard>
        <PageCard className="dashboard-matches">
          <div className="card-heading"><h3>Recommended Matches</h3><NavLink to="/matches">View all</NavLink></div>
          {people.slice(0, 2).map((person) => (
            <NavLink className="compact-person" to={`/profiles/${person.id}`} key={person.id}>
              <Avatar person={person} /><div><strong>{person.name}</strong><span>{person.teaches.join(', ')}</span></div><ChevronRight size={17} />
            </NavLink>
          ))}
        </PageCard>
        <PageCard>
          <div className="card-heading"><h3>Learning Activity</h3></div>
          <div className="activity-row"><span className="activity-icon"><CalendarDays size={18} /></span><div><strong>UI/UX Design session</strong><small>Tue, 6:30 PM with Priya</small></div></div>
        </PageCard>
        <PageCard>
          <div className="card-heading"><h3>Recent Requests</h3><NavLink to="/requests">View all</NavLink></div>
          {requests.slice(0, 2).map((request) => (
            <NavLink className="request-mini" to={`/requests/${request.id}`} key={request.id}><Avatar person={request.person} /><div><strong>{request.person.name}</strong><span>{request.skill}</span></div><b className={`status ${request.status.toLowerCase()}`}>{request.status}</b></NavLink>
          ))}
        </PageCard>
      </div>
    </AppShell>
  )
}

export function ExplorePage() {
  const [query, setQuery] = useState(new URLSearchParams(window.location.search).get('q') || '')
  const [category, setCategory] = useState('All')
  const [savedIds, setSavedIds] = useState([])
  const filteredPeople = people.filter((person) => {
    const searchable = [person.name, person.username, ...person.teaches, ...person.learns, person.match].join(' ').toLowerCase()
    const matchesQuery = !query.trim() || searchable.includes(query.trim().toLowerCase())
    const matchesCategory = category === 'All'
      || (category === 'Programming' && person.teaches.some((skill) => /java|react|python/i.test(skill)))
      || (category === 'Design' && person.teaches.some((skill) => /design|figma/i.test(skill)))
      || (category === 'Marketing' && person.teaches.some((skill) => /marketing/i.test(skill)))
      || (category === 'Video' && person.teaches.some((skill) => /video/i.test(skill)))
    return matchesQuery && matchesCategory
  })
  return (
    <AppShell title="Explore Skills">
      <div className="page-heading"><div><h2>Find People Who Can Help You Grow</h2><p>Search by skill, person or category.</p></div></div>
      <div className="search-toolbar"><label><Search size={18} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search skills or people" /></label><button type="button" onClick={() => setCategory('All')}><Filter size={17} /> Reset Filters</button></div>
      <div className="filter-chips">{['All', 'Programming', 'Design', 'Marketing', 'Video'].map((item) => <button type="button" className={category === item ? 'active' : ''} onClick={() => setCategory(item)} key={item}>{item}</button>)}</div>
      <div className="people-grid platform-people-grid">
        {filteredPeople.length === 0 && <StateView type="empty" title="No matching people" description="Try another skill or clear your filters." />}
        {filteredPeople.map((person) => (
          <PageCard className="platform-person-card" key={person.id}>
            <div className="person-card-top"><Avatar person={person} size="lg" /><div><h3>{person.name}</h3><span>@{person.username.replace('@', '')}</span></div><button type="button" aria-label={`Save ${person.name}`} onClick={() => setSavedIds((ids) => ids.includes(person.id) ? ids.filter((id) => id !== person.id) : [...ids, person.id])}><Bookmark size={18} fill={savedIds.includes(person.id) ? 'currentColor' : 'none'} /></button></div>
            <p>{person.match}</p>
            <div className="chip-row"><b>{person.teaches[0]}</b><b>Wants {person.learns[0]}</b></div>
            <div className="person-meta"><MapPin size={15} /> {person.availability}</div>
            <NavLink className="platform-secondary" to={`/profiles/${person.id}`}>View Profile</NavLink>
          </PageCard>
        ))}
      </div>
    </AppShell>
  )
}

export function PublicProfilePage() {
  const { username } = useParams()
  const person = platformRepository.getProfile(username)
  const [saved, setSaved] = useState(false)
  if (!person) return <StateView type="not-found" title="Profile not found" description="This profile does not exist or is no longer available." action="Browse profiles" actionTo="/explore" />
  return (
    <AppShell title="Public Profile">
      <PageCard className="public-profile-card">
        <div className="profile-cover" />
        <div className="public-profile-header">
          <Avatar person={person} size="xl" />
          <div><h2>{person.name}</h2><p>{person.username} · {person.title}</p></div>
          <div className="profile-actions"><button type="button" className="platform-secondary" onClick={() => { setSaved((value) => !value); notifySuccess(saved ? 'Profile removed from saved profiles.' : 'Profile saved locally.') }}><Bookmark size={16} /> {saved ? 'Saved' : 'Save'}</button><NavLink className="platform-primary" to={`/requests/new/${person.id}`}><Send size={16} /> Send Request</NavLink></div>
        </div>
        <div className="profile-content-grid">
          <div><h3>About Me</h3><p>{person.bio}</p></div>
          <div><h3>Availability & Mode</h3><p><MapPin size={16} /> {person.location} · {person.mode}</p><p><Clock3 size={16} /> {person.availability}</p></div>
          <div><h3>Skills {person.name.split(' ')[0]} Can Teach</h3><div className="chip-row">{person.teaches.map((skill) => <b key={skill}>{skill}</b>)}</div></div>
          <div><h3>Skills {person.name.split(' ')[0]} Wants to Learn</h3><div className="chip-row">{person.learns.map((skill) => <b key={skill}>{skill}</b>)}</div></div>
        </div>
        <div className="profile-safety"><button type="button"><UserRoundX size={16} /> Block</button><button type="button"><Flag size={16} /> Report</button></div>
      </PageCard>
    </AppShell>
  )
}

export function ProfilePage() {
  return (
    <AppShell title="My Profile" actions={<NavLink className="platform-secondary" to="/profile/edit">Edit Profile</NavLink>}>
      <PageCard className="public-profile-card">
        <div className="profile-cover" />
        <div className="public-profile-header"><Avatar person={{ avatar: currentUser.avatar, name: currentUser.name }} size="xl" /><div><h2>{currentUser.name}</h2><p>{currentUser.username} · Backend Developer</p></div></div>
        <div className="profile-completeness"><div><span>Profile completeness</span><strong>82%</strong></div><span className="progress-track"><b /></span></div>
        <div className="profile-content-grid"><div><h3>About Me</h3><p>Backend developer sharing Java fundamentals and learning UI/UX design.</p></div><div><h3>Availability</h3><p>Evenings and weekends · Online</p></div><div><h3>Skills I Can Teach</h3><div className="chip-row">{currentUser.teaches.map((skill) => <b key={skill}>{skill}</b>)}</div></div><div><h3>Skills I Want to Learn</h3><div className="chip-row">{currentUser.learns.map((skill) => <b key={skill}>{skill}</b>)}</div></div></div>
      </PageCard>
    </AppShell>
  )
}

export function EditProfilePage() {
  const navigate = useNavigate()
  const handleSave = (event) => {
    event.preventDefault()
    notifySuccess('Profile updated locally.')
    navigate('/profile')
  }
  return (
    <AppShell title="Edit Profile">
      <PageCard>
        <form className="platform-form" onSubmit={handleSave}>
          <div className="platform-form-grid"><label>Full name<input defaultValue={currentUser.name} /></label><label>Username<input defaultValue="rahulsharma" /></label><label className="span-two">Bio<textarea defaultValue="Backend developer sharing Java fundamentals and learning UI/UX design." /></label><label>Location<input placeholder="City, country" /></label><label>Discoverability<select><option>Discoverable</option><option>Private</option></select></label></div>
          <div className="form-actions"><NavLink className="platform-secondary" to="/profile">Cancel</NavLink><button className="platform-primary" type="submit">Save Changes</button></div>
        </form>
      </PageCard>
    </AppShell>
  )
}

export function SkillsPage() {
  const [tab, setTab] = useState('teach')
  const [skills, setSkills] = useState({ teach: [...currentUser.teaches], learn: [...currentUser.learns] })
  const values = tab === 'teach' ? skills.teach : skills.learn
  const handleDelete = (skill) => {
    setSkills((current) => ({ ...current, [tab]: current[tab].filter((item) => item !== skill) }))
    notifySuccess('Skill deleted locally.')
  }
  const handleAdd = () => {
    const skill = tab === 'teach' ? 'React' : 'Figma'
    if (skills[tab].includes(skill)) {
      notifyWarning('This skill is already in your list.')
      return
    }
    setSkills((current) => ({ ...current, [tab]: [...current[tab], skill] }))
    notifySuccess('Skill added locally.')
  }
  const handleUpdate = () => notifySuccess('Skill updated locally.')
  return (
    <AppShell title="My Skills">
      <div className="segmented-tabs"><button type="button" className={tab === 'teach' ? 'active' : ''} onClick={() => setTab('teach')}>Skills I Teach</button><button type="button" className={tab === 'learn' ? 'active' : ''} onClick={() => setTab('learn')}>Skills I Want to Learn</button></div>
      <div className="skills-grid">{values.map((skill) => <PageCard className="skill-card" key={skill}><div className="skill-card-icon"><GraduationCap size={20} /></div><h3>{skill}</h3><p>{tab === 'teach' ? 'Intermediate · 2 years experience' : 'Target: Intermediate'}</p><button type="button" onClick={handleUpdate}>Edit</button><button type="button" className="danger-icon" aria-label={`Remove ${skill}`} onClick={() => handleDelete(skill)}><Trash2 size={16} /></button></PageCard>)}</div>
      <button className="platform-primary" type="button" onClick={handleAdd}>Add Skill</button>
    </AppShell>
  )
}

export function MatchesPage() {
  const [tab, setTab] = useState('Recommended')
  const shown = people.filter((person) => tab === 'Reciprocal' ? person.match === 'Reciprocal match' : tab === 'One-way' ? person.match === 'One-way match' : true)
  return (
    <AppShell title="My Matches">
      <div className="page-heading"><div><h2>People Worth Learning With</h2><p>Matches are explained using your teaching and learning skills.</p></div></div>
      <div className="segmented-tabs">{['Recommended', 'Reciprocal', 'One-way'].map((item) => <button type="button" className={tab === item ? 'active' : ''} onClick={() => setTab(item)} key={item}>{item}</button>)}</div>
      <div className="people-grid platform-people-grid">{shown.map((person) => <PageCard className="platform-person-card" key={person.id}><div className="person-card-top"><Avatar person={person} size="lg" /><div><h3>{person.name}</h3><span>{person.match}</span></div></div><p>They teach {person.teaches[0]}. You want to learn {person.learns[0]}.</p><div className="chip-row"><b>{person.teaches[0]}</b></div><NavLink className="platform-primary" to={`/requests/new/${person.id}`}>Send Request</NavLink></PageCard>)}</div>
    </AppShell>
  )
}

export function SavedPage() {
  return (
    <AppShell title="Saved People">
      <div className="page-heading"><div><h2>Bookmarked Learners</h2><p>People you may want to connect with later.</p></div></div>
      <div className="people-grid platform-people-grid">{people.slice(0, 2).map((person) => <PageCard className="platform-person-card" key={person.id}><div className="person-card-top"><Avatar person={person} size="lg" /><div><h3>{person.name}</h3><span>{person.teaches[0]}</span></div><Bookmark size={18} /></div><NavLink className="platform-secondary" to={`/profiles/${person.id}`}>View Profile</NavLink></PageCard>)}</div>
    </AppShell>
  )
}

export function SendRequestPage() {
  const { username } = useParams()
  const person = platformRepository.getRecipient(username)
  const handleSubmit = (event) => {
    event.preventDefault()
    notifySuccess(`Exchange request sent to ${person.name}.`)
  }
  if (!person) return <StateView type="not-found" title="Recipient not found" description="The requested learning partner does not exist." action="Browse profiles" actionTo="/explore" />
  return (
    <AppShell title="Send Exchange Request">
      <div className="form-layout">
        <PageCard className="recipient-summary"><Avatar person={person} size="lg" /><div><h2>{person.name}</h2><p>Teaches {person.teaches[0]}</p></div></PageCard>
        <PageCard>
          <h2>Send an exchange request</h2>
          <form className="platform-form" onSubmit={handleSubmit}>
            <label>Skill you want to learn<select defaultValue={person.teaches[0]}>{person.teaches.map((skill) => <option key={skill}>{skill}</option>)}</select></label>
            <label>Skill you can offer (optional)<select defaultValue=""><option value="">Learning only</option>{currentUser.teaches.map((skill) => <option key={skill}>{skill}</option>)}</select></label>
            <label>Introduction<textarea placeholder="Introduce yourself and explain why you would like to connect." /></label>
            <div className="platform-form-grid"><label>Preferred mode<select><option>Online</option><option>In person</option></select></label><label>Availability<input placeholder="e.g. Evenings" /></label></div>
            <button className="platform-primary" type="submit">Send Request</button>
          </form>
        </PageCard>
      </div>
    </AppShell>
  )
}

export function RequestDetailsPage() {
  const { requestId } = useParams()
  const request = platformRepository.getRequest(requestId || 'r1')
  const [status, setStatus] = useState(request?.status || 'Pending')
  if (!request) return <StateView type="not-found" title="Request not found" description="This exchange request does not exist." action="Back to requests" actionTo="/requests" />
  return (
    <AppShell title="Request Details">
      <div className="detail-layout">
        <PageCard>
          <NavLink className="back-link" to="/requests"><ArrowLeft size={16} /> Requests</NavLink>
          <div className="recipient-summary large"><Avatar person={request.person} size="xl" /><div><h2>{request.person.name}</h2><p>Requested {request.skill}</p></div><b className={`status ${status.toLowerCase()}`}>{status}</b></div>
          <div className="request-message"><strong>Introduction</strong><p>I would like to improve my design fundamentals and can help with Core Java in return.</p></div>
          <div className="request-details-grid"><div><span>Requested skill</span><b>{request.skill}</b></div><div><span>Offered skill</span><b>{request.offeredSkill || 'Learning only'}</b></div><div><span>Preferred mode</span><b>Online</b></div><div><span>Availability</span><b>{request.person.availability}</b></div></div>
          {status === 'Pending' && <div className="form-actions"><button className="platform-secondary danger" type="button" onClick={() => { setStatus('Rejected'); notifySuccess('Request rejected.') }}>Reject</button><button className="platform-primary" type="button" onClick={() => { setStatus('Accepted'); notifySuccess('Request accepted. Conversation is now available.') }}>Accept Request</button><button className="platform-secondary" type="button" onClick={() => { setStatus('Cancelled'); notifyInfo('Request cancelled.') }}>Cancel Request</button></div>}
          {status === 'Accepted' && <NavLink className="platform-primary" to={`/messages/${request.userId}`}>Open Conversation</NavLink>}
        </PageCard>
      </div>
    </AppShell>
  )
}

export function RequestsPage() {
  const [tab, setTab] = useState('Received')
  const shown = requests.filter((request) => tab === 'Received' ? request.direction === 'incoming' : request.direction === 'sent')
  return (
    <AppShell title="Requests">
      <div className="segmented-tabs"><button type="button" className={tab === 'Received' ? 'active' : ''} onClick={() => setTab('Received')}>Received</button><button type="button" className={tab === 'Sent' ? 'active' : ''} onClick={() => setTab('Sent')}>Sent</button></div>
      <div className="request-list">{shown.map((request) => <NavLink className="platform-card request-row" to={`/requests/${request.id}`} key={request.id}><Avatar person={request.person} /><div><h3>{request.person.name}</h3><p>{request.skill} · {request.status}</p></div><b className={`status ${request.status.toLowerCase()}`}>{request.status}</b><ChevronRight size={18} /></NavLink>)}</div>
    </AppShell>
  )
}

export function MessagesPage() {
  const [query, setQuery] = useState('')
  const filtered = conversations.filter((conversation) => conversation.person.name.toLowerCase().includes(query.toLowerCase()))
  return (
    <AppShell title="Messages">
      <div className="search-toolbar"><label><Search size={18} /><input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search conversations" /></label></div>
      <PageCard className="conversation-list">
        {filtered.map((conversation) => (
          <NavLink className="conversation-row" to={`/messages/${conversation.id}`} key={conversation.id}>
            <Avatar person={conversation.person} /><div><div className="conversation-name"><strong>{conversation.person.name}</strong>{conversation.unread > 0 && <span className="unread-dot" />}</div><p>{conversation.preview}</p></div><time>{conversation.time}</time>
          </NavLink>
        ))}
      </PageCard>
    </AppShell>
  )
}

export function ConversationPage() {
  const { conversationId } = useParams()
  const conversation = platformRepository.getConversation(conversationId)
  const [message, setMessage] = useState('')
  const [sentMessages, setSentMessages] = useState([])
  if (!conversation) return <StateView type="not-found" title="Conversation not found" description="This conversation does not exist or you do not have access." action="Back to messages" actionTo="/messages" />

  const handleSend = (event) => {
    event.preventDefault()
    const text = message.trim()
    if (!text) {
      notifyWarning('Enter a message before sending.')
      return
    }
    try {
      setSentMessages((items) => [...items, { id: `sent-${items.length}`, senderId: 'rahul', text, time: 'Now' }])
      setMessage('')
      notifySuccess('Message submitted locally.')
    } catch {
      notifyError('Message could not be submitted.')
    }
  }

  return (
    <AppShell title="Conversation" actions={<NavLink className="platform-secondary" to={`/sessions/new/${conversation.userId}`}><CalendarDays size={16} /> Schedule</NavLink>}>
      <PageCard className="conversation-page">
        <header className="conversation-header"><Avatar person={conversation.person} /><div><strong>{conversation.person.name}</strong><span>{conversation.person.teaches[0]} · Learning connection</span></div><button type="button"><Shield size={17} /></button></header>
        <div className="chat-thread">
          {conversation.messages.map((item) => (
            <div className={`chat-message ${item.senderId === 'rahul' ? 'sent' : 'received'}`} key={item.id}><p>{item.text}</p><time>{item.time}</time></div>
          ))}
          {sentMessages.map((item) => (
            <div className="chat-message sent" key={item.id}><p>{item.text}</p><time>{item.time}</time></div>
          ))}
        </div>
        <form className="chat-composer" onSubmit={handleSend}><input value={message} onChange={(event) => setMessage(event.target.value)} placeholder="Write a message" /><button type="submit" aria-label="Send message"><Send size={18} /></button></form>
      </PageCard>
    </AppShell>
  )
}

export function SessionsPage() {
  const [tab, setTab] = useState('Upcoming')
  const shown = sessions.filter((session) => tab === 'Upcoming' ? session.status !== 'Completed' : tab === 'Completed' ? session.status === 'Completed' : session.status === 'Cancelled')
  return (
    <AppShell title="Sessions" actions={<NavLink className="platform-primary" to="/sessions/new/priya"><CalendarDays size={16} /> Schedule Session</NavLink>}>
      <div className="segmented-tabs"><button type="button" className={tab === 'Upcoming' ? 'active' : ''} onClick={() => setTab('Upcoming')}>Upcoming</button><button type="button" className={tab === 'Completed' ? 'active' : ''} onClick={() => setTab('Completed')}>Completed</button><button type="button" className={tab === 'Cancelled' ? 'active' : ''} onClick={() => setTab('Cancelled')}>Cancelled</button></div>
      <div className="session-list">{shown.map((session) => <NavLink className="platform-card session-row" to={`/sessions/${session.id}`} key={session.id}><div className="session-date"><b>{session.date.split(',')[0]}</b><span>{session.date.split(',')[1] || ''}</span></div><Avatar person={session.person} /><div><h3>{session.skill}</h3><p>with {session.person.name} · {session.time}</p></div><b className={`status ${session.status.toLowerCase()}`}>{session.status}</b><ChevronRight size={18} /></NavLink>)}</div>
    </AppShell>
  )
}

export function SchedulePage() {
  const { connectionId } = useParams()
  const person = platformRepository.getRecipient(connectionId)
  const handleSubmit = (event) => {
    event.preventDefault()
    notifySuccess('Session scheduled locally. Waiting for partner confirmation.')
  }
  if (!person) return <StateView type="not-found" title="Learning partner not found" description="This session recipient does not exist." action="Back to sessions" actionTo="/sessions" />
  return (
    <AppShell title="Schedule Session">
      <PageCard className="schedule-card">
        <h2>Propose a learning session</h2>
        <form className="platform-form" onSubmit={handleSubmit}>
          <label>Learning partner<select defaultValue={person.name}><option>{person.name}</option></select></label>
          <label>Skill<select defaultValue={person.teaches[0]}>{person.teaches.map((skill) => <option key={skill}>{skill}</option>)}</select></label>
          <div className="platform-form-grid"><label>Date<input type="date" /></label><label>Start time<input type="time" /></label><label>End time<input type="time" /></label><label>Mode<select><option>Online</option><option>In person</option></select></label></div>
          <label>Description<textarea placeholder="What would you like to cover?" /></label>
          <div className="form-actions"><NavLink className="platform-secondary" to="/sessions">Cancel</NavLink><button className="platform-primary" type="submit">Send Proposal</button></div>
        </form>
      </PageCard>
    </AppShell>
  )
}

export function SessionDetailsPage() {
  const { sessionId } = useParams()
  const session = platformRepository.getSession(sessionId)
  const [status, setStatus] = useState(session?.status || 'Proposed')
  if (!session) return <StateView type="not-found" title="Session not found" description="This learning session does not exist or is no longer available." action="Back to sessions" actionTo="/sessions" />
  return (
    <AppShell title="Session Details">
      <PageCard className="session-details-card">
        <div className="session-details-heading"><div><span className="eyebrow">{session.skill}</span><h2>Session with {session.person.name}</h2></div><b className={`status ${status.toLowerCase()}`}>{status}</b></div>
        <div className="session-participants"><Avatar person={session.person} /><Avatar person={{ name: currentUser.name, avatar: currentUser.avatar }} /></div>
        <div className="request-details-grid"><div><span>Date</span><b>{session.date}</b></div><div><span>Time</span><b>{session.time}</b></div><div><span>Mode</span><b>{session.mode}</b></div><div><span>Time zone</span><b>Asia/Kolkata</b></div></div>
        <p className="session-description">{session.description}</p>
        <div className="form-actions"><button type="button" className="platform-secondary danger" onClick={() => { setStatus('Cancelled'); notifySuccess('Session cancelled locally.') }}>Cancel Session</button>{status === 'Proposed' ? <button type="button" className="platform-primary" onClick={() => { setStatus('Confirmed'); notifySuccess('Session confirmed locally.') }}>Confirm Session</button> : <button type="button" className="platform-primary" onClick={() => notifyInfo('Session reschedule proposal created locally.')}>Reschedule</button>}</div>
      </PageCard>
    </AppShell>
  )
}

export function SessionFeedbackPage() {
  const [rating, setRating] = useState(0)
  const submitFeedback = () => {
    if (!rating) {
      notifyWarning('Select a rating before submitting feedback.')
      return
    }
    notifySuccess('Session feedback submitted locally.')
  }
  return (
    <AppShell title="Session Feedback">
      <PageCard className="feedback-card"><div className="success-icon"><Check size={28} /></div><h2>How was your session with Aman Singh?</h2><p>Share feedback to help improve future learning exchanges.</p><div className="rating-row">{[1, 2, 3, 4, 5].map((value) => <button type="button" key={value} onClick={() => setRating(value)}><Star size={28} fill={value <= rating ? 'currentColor' : 'none'} /></button>)}</div><textarea placeholder="What went well or what could improve?" /><button className="platform-primary" type="button" onClick={submitFeedback}>Submit Feedback</button></PageCard>
    </AppShell>
  )
}

export function NotificationsPage() {
  const items = platformRepository.getNotifications()
  return (
    <AppShell title="Notifications">
      <PageCard className="notification-center"><div className="notification-empty-icon"><Bell size={24} /></div><h2>You&apos;re all caught up</h2><p>No unread notifications right now.</p><NavLink className="platform-secondary" to="/dashboard">Return to Dashboard</NavLink></PageCard>
      <div className="notification-list">{items.map((item) => <NavLink className="platform-card" to={item.target} key={item.id}><span>{item.type === 'request' ? <Send size={18} /> : <MessageIcon />}</span><div><strong>{item.title}</strong><p>{item.detail}</p></div></NavLink>)}</div>
    </AppShell>
  )
}

function MessageIcon() {
  return <Mail size={18} />
}

export function SettingsPage() {
  return (
    <AppShell title="Account Settings">
      <div className="settings-layout">
        <nav className="settings-nav"><a className="active" href="#account">Account Details</a><a href="#privacy">Privacy & Visibility</a><a href="#notifications">Notifications</a><a href="#security">Password & Security</a><a href="#danger">Account Management</a></nav>
        <div className="settings-content">
          <PageCard id="account"><h2>Account Details</h2><div className="platform-form-grid"><label>Full name<input defaultValue={currentUser.name} /></label><label>Email<input defaultValue="rahul@example.com" /></label></div></PageCard>
          <PageCard id="privacy"><h2>Privacy & Visibility</h2><label className="toggle-row"><span><strong>Discoverable profile</strong><small>Allow matching and discovery results</small></span><input type="checkbox" defaultChecked /></label></PageCard>
          <PageCard id="notifications"><h2>Notification Preferences</h2><label className="toggle-row"><span><strong>Exchange requests</strong><small>Requests and status updates</small></span><input type="checkbox" defaultChecked /></label><label className="toggle-row"><span><strong>Messages</strong><small>New conversation activity</small></span><input type="checkbox" defaultChecked /></label></PageCard>
          <PageCard id="security"><h2>Password & Security</h2><button type="button" className="platform-secondary"><LockKeyhole size={16} /> Change Password</button></PageCard>
          <PageCard id="danger" className="danger-zone"><h2>Account Management</h2><p>Deactivating or deleting your account is permanent.</p><button type="button" className="platform-secondary danger">Deactivate Account</button></PageCard>
          <PageCard><h2>Save Changes</h2><button type="button" className="platform-primary" onClick={() => notifySuccess('Settings updated locally.')}>Update Settings</button></PageCard>
        </div>
      </div>
    </AppShell>
  )
}

export function HelpPage() {
  const handleSupportSubmit = (event) => {
    event.preventDefault()
    notifySuccess('Support request submitted locally.')
  }
  return (
    <AppShell title="Help & Support">
      <div className="help-grid"><PageCard><Shield size={22} /><h2>Community Guidelines</h2><p>Learn how to build respectful, safe learning exchanges.</p></PageCard><PageCard><Shield size={22} /><h2>Safety Guidelines</h2><p>Review practical guidance for safe connections and sessions.</p></PageCard><PageCard><Flag size={22} /><h2>Report a Problem</h2><p>Submit a report for an account or conversation.</p></PageCard></div>
      <PageCard className="faq-card"><h2>Frequently Asked Questions</h2>{['What is Peeruno?', 'Is reciprocity required?', 'How do learning sessions work?', 'How do I report inappropriate behavior?'].map((question) => <details key={question}><summary>{question}<ChevronRight size={16} /></summary><p>Peeruno helps people teach and learn through transparent, respectful skill exchanges.</p></details>)}</PageCard>
      <PageCard><h2>Contact Support</h2><form className="platform-form" onSubmit={handleSupportSubmit}><label>Email<input type="email" placeholder="you@example.com" /></label><label>Message<textarea placeholder="Describe the issue" /></label><button className="platform-primary" type="submit">Send Message</button></form></PageCard>
    </AppShell>
  )
}
