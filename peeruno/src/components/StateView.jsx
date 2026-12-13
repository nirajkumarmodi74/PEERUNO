import { ArrowLeft, Inbox, LoaderCircle, TriangleAlert } from 'lucide-react'
import { NavLink } from 'react-router-dom'

export default function StateView({ type = 'not-found', title, description, action, actionTo = '/' }) {
  const Icon = type === 'loading' ? LoaderCircle : type === 'empty' ? Inbox : TriangleAlert
  return (
    <main className="state-view">
      <div className="state-view-card" role={type === 'error' || type === 'unauthorized' ? 'alert' : 'status'}>
        <Icon className={type === 'loading' ? 'state-loading' : ''} size={28} />
        <h1>{title}</h1>
        {description && <p>{description}</p>}
        {action && <NavLink className="platform-primary" to={actionTo}><ArrowLeft size={16} /> {action}</NavLink>}
      </div>
    </main>
  )
}
