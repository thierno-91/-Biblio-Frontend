import { useEffect, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext.jsx'

const initialForm = {
  name: '',
  email: '',
  password: '',
}

function AuthPage() {
  const navigate = useNavigate()
  const location = useLocation()
  const { user, login, signup, resetPassword } = useAuth()
  const [mode, setMode] = useState('login')
  const [form, setForm] = useState(initialForm)
  const [message, setMessage] = useState(null)
  const [status, setStatus] = useState('')

  const from = location.state?.from?.pathname || '/dashboard'

  useEffect(() => {
    if (user) {
      navigate(from, { replace: true })
    }
  }, [user, navigate, from])

  const handleChange = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  const resetForm = () => {
    setForm(initialForm)
    setMessage(null)
    setStatus('')
  }

  const handleModeChange = (newMode) => {
    setMode(newMode)
    resetForm()
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    setMessage(null)
    if (mode === 'login') {
      const result = login(form.email, form.password)
      if (!result.success) {
        setStatus('error')
        setMessage(result.message)
        return
      }
    }
    if (mode === 'signup') {
      if (!form.name.trim() || !form.email.trim() || !form.password.trim()) {
        setStatus('error')
        setMessage('Tous les champs sont requis.')
        return
      }
      const result = signup(form.name, form.email, form.password)
      if (!result.success) {
        setStatus('error')
        setMessage(result.message)
        return
      }
    }
    if (mode === 'reset') {
      const result = resetPassword(form.email)
      setStatus(result.success ? 'success' : 'error')
      setMessage(result.message)
      return
    }
    if (mode !== 'reset') {
      navigate(from, { replace: true })
    }
  }

  return (
    <section className="auth-page">
      <div className="auth-card">
        {location.state?.from && (
          <div className="alert warning">
            Connectez-vous pour accéder à la page <strong>{location.state.from.pathname}</strong>.
          </div>
        )}
        <div className="auth-tabs">
          <button
            type="button"
            className={mode === 'login' ? 'active' : ''}
            onClick={() => handleModeChange('login')}
          >
            Connexion
          </button>
          <button
            type="button"
            className={mode === 'signup' ? 'active' : ''}
            onClick={() => handleModeChange('signup')}
          >
            Inscription
          </button>
          <button
            type="button"
            className={mode === 'reset' ? 'active' : ''}
            onClick={() => handleModeChange('reset')}
          >
            Reset
          </button>
        </div>

        <div className="auth-home-link">
          <Link to="/" className="button secondary">
            Retour à l'accueil
          </Link>
        </div>

        <form className="auth-form" onSubmit={handleSubmit}>
          {mode === 'login' && (
            <>
              <h2>Connexion</h2>
              <label>
                Adresse e-mail
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="etu@universite.fr"
                />
              </label>
              <label>
                Mot de passe
                <input
                  type="password"
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                />
              </label>
              <button type="submit" className="button primary">
                Se connecter
              </button>
            </>
          )}

          {mode === 'signup' && (
            <>
              <h2>Inscription</h2>
              <label>
                Nom complet
                <input
                  type="text"
                  name="name"
                  value={form.name}
                  onChange={handleChange}
                  placeholder="Prénom Nom"
                />
              </label>
              <label>
                Adresse e-mail
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="etu@universite.fr"
                />
              </label>
              <label>
                Mot de passe
                <input
                  type="password"
                  name="password"
                  value={form.password}
                  onChange={handleChange}
                  placeholder="••••••••"
                />
              </label>
              <button type="submit" className="button primary">
                Créer mon compte
              </button>
            </>
          )}

          {mode === 'reset' && (
            <>
              <h2>Réinitialisation</h2>
              <p className="hint">
                Entrez votre adresse e-mail pour recevoir un lien de réinitialisation
                fictif.
              </p>
              <label>
                Adresse e-mail
                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="etu@universite.fr"
                />
              </label>
              <button type="submit" className="button primary">
                Envoyer le lien
              </button>
            </>
          )}

          {message && (
            <div className={`alert ${status === 'error' ? 'error' : 'success'}`}>
              {message}
            </div>
          )}
        </form>
      </div>
    </section>
  )
}

export default AuthPage
