import { NavLink } from 'react-router-dom'
import { useNavigate } from 'react-router-dom'
import {
  Bell,
  Bookmark,
  CalendarDays,
  LayoutDashboard,
  Menu,
  MessageCircle,
  Search,
  Settings,
  UserRound,
  UsersRound,
  ArrowLeftRight,
  Inbox,
  GraduationCap,
  X,
} from 'lucide-react'
import { useState } from 'react'
import { currentUser } from '../data/platformData'
import { useAuth } from '../context/useAuth'
import { notifySuccess } from '../utils/notifications'

const navItems = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/explore', label: 'Explore Skills', icon: Search },
  { to: '/matches', label: 'My Matches', icon: UsersRound },
  { to: '/skills', label: 'My Skills', icon: GraduationCap },
  { to: '/requests', label: 'Requests', icon: Inbox, count: 3 },
  { to: '/messages', label: 'Messages', icon: MessageCircle, count: 2 },
  { to: '/sessions', label: 'Sessions', icon: CalendarDays },
  { to: '/saved', label: 'Saved People', icon: Bookmark },
  { to: '/profile', label: 'Profile', icon: UserRound },
  { to: '/settings', label: 'Settings', icon: Settings },
]

const mobileItems = [
  { to: '/dashboard', label: 'Home', icon: LayoutDashboard },
  { to: '/explore', label: 'Explore', icon: Search },
  { to: '/requests', label: 'Requests', icon: Inbox },
  { to: '/messages', label: 'Messages', icon: MessageCircle },
  { to: '/profile', label: 'Profile', icon: UserRound },
]

export default function AppShell({ title, children, actions }) {
  const [notificationsOpen, setNotificationsOpen] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const { logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = async () => {
    await logout()
    notifySuccess('Logged out successfully.')
    navigate('/login', { replace: true })
  }

  return (
    <div className="workspace-shell">
      <aside className="workspace-sidebar">
        <NavLink className="workspace-brand" to="/">
          <span className="workspace-brand-mark"><ArrowLeftRight size={18} /></span>
          <span>Peeruno</span>
        </NavLink>
        <nav className="workspace-nav" aria-label="Workspace navigation">
          {navItems.map((item) => {
            const Icon = item.icon
            return (
              <NavLink key={item.to} to={item.to} className={({ isActive }) => `workspace-nav-link ${isActive ? 'active' : ''}`}>
                <Icon size={20} />
                <span>{item.label}</span>
                {item.count && <b>{item.count}</b>}
              </NavLink>
            )
          })}
        </nav>
        <div className="workspace-user">
          <img src={currentUser.avatar} alt="" />
          <div>
            <strong>{currentUser.name}</strong>
            <span>{currentUser.username}</span>
          </div>
          <button type="button" className="workspace-logout" onClick={handleLogout} aria-label="Log out">Logout</button>
        </div>
      </aside>

      <div className="workspace-main">
        <header className="workspace-header">
          <button className="workspace-mobile-brand" type="button" onClick={() => setMobileMenuOpen((open) => !open)} aria-label="Toggle workspace navigation">
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
          <h1>{title}</h1>
          <div className="workspace-header-actions">
            {actions}
            <button className="notification-button" type="button" aria-label="Notifications" onClick={() => setNotificationsOpen((open) => !open)}>
              <Bell size={20} />
              <span />
            </button>
            <NavLink className="header-avatar" to="/profile">
              <img src={currentUser.avatar} alt="Rahul Sharma" />
            </NavLink>
          </div>
          {notificationsOpen && (
            <div className="notification-popover">
              <div>
                <strong>Notifications</strong>
                <NavLink to="/notifications">View all</NavLink>
              </div>
              <p>Priya accepted your exchange request.</p>
              <p>Aman proposed a learning session.</p>
            </div>
          )}
        </header>

        {mobileMenuOpen && (
          <nav className="workspace-mobile-menu" aria-label="Workspace menu">
            {navItems.map((item) => {
              const Icon = item.icon
              return (
                <NavLink key={item.to} to={item.to} onClick={() => setMobileMenuOpen(false)}>
                  <Icon size={18} /> {item.label}
                </NavLink>
              )
            })}
          </nav>
        )}

        <main className="workspace-content">{children}</main>
      </div>

      <nav className="workspace-bottom-nav" aria-label="Mobile workspace navigation">
        {mobileItems.map((item) => {
          const Icon = item.icon
          return (
            <NavLink key={item.to} to={item.to} className={({ isActive }) => (isActive ? 'active' : '')}>
              <Icon size={20} />
              <span>{item.label}</span>
            </NavLink>
          )
        })}
      </nav>
    </div>
  )
}
