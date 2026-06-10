import { Link, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

const initialLoans = [
  { id: 1, title: 'Le Petit Prince', due: '12/06/2025', status: 'En cours' },
  { id: 2, title: 'Introduction à React', due: '18/06/2025', status: 'En cours' },
  { id: 3, title: 'Design Patterns', due: '24/06/2025', status: 'En retard' },
]

const initialHistory = [
  { id: 1, title: 'La Peste', returned: '10/05/2025' },
  { id: 2, title: '1984', returned: '28/04/2025' },
  { id: 3, title: 'Sapiens', returned: '05/04/2025' },
]

const catalogueData = [
  { id: 1, title: 'Les Misérables', author: 'Victor Hugo' },
  { id: 2, title: 'React avancé', author: 'Alex Martin' },
  { id: 3, title: 'CSS moderne', author: 'Emma Leroy' },
  { id: 4, title: 'Algorithmes', author: 'Simon Durand' },
  { id: 5, title: 'UX Design', author: 'Claire Dubois' },
]

function parseDueDate(value) {
  const [day, month, year] = value.split('/')
  return new Date(`${year}-${month}-${day}`)
}

function Dashboard() {
  const navigate = useNavigate()
  const { user, logout } = useAuth()

  return (
    <section className="dashboard-page">
      <div className="dashboard-header">
        <div>
          <span>Tableau de bord</span>
          <h1>Bienvenue, {user?.name || 'étudiant'}</h1>
        </div>
        <button onClick={() => { logout(); navigate('/auth'); }}>Déconnecter</button>
      </div>
      <p>Dashboard fonctionne !</p>
    </section>
  )
}

export default Dashboard
