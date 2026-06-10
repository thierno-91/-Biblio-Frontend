import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'

const AuthContext = createContext(null)

function loadUsers() {
  try {
    return JSON.parse(localStorage.getItem('biblio-users')) || []
  } catch {
    return []
  }
}

function saveUsers(users) {
  localStorage.setItem('biblio-users', JSON.stringify(users))
}

function loadCurrentUser() {
  try {
    return JSON.parse(localStorage.getItem('biblio-user'))
  } catch {
    return null
  }
}

function saveCurrentUser(user) {
  if (user) {
    localStorage.setItem('biblio-user', JSON.stringify(user))
  } else {
    localStorage.removeItem('biblio-user')
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(loadCurrentUser)
  const [users, setUsers] = useState(loadUsers)

  useEffect(() => {
    saveUsers(users)
  }, [users])

  useEffect(() => {
    saveCurrentUser(user)
  }, [user])

  const login = useCallback((email, password) => {
    const match = users.find((item) => item.email === email.toLowerCase())
    if (!match) {
      return { success: false, message: 'Aucun compte trouvé pour cette adresse.' }
    }
    if (match.password !== password) {
      return { success: false, message: 'Mot de passe incorrect.' }
    }
    setUser({ name: match.name, email: match.email })
    return { success: true }
  }, [users])

  const signup = useCallback((name, email, password) => {
    const normalizedEmail = email.toLowerCase()
    if (users.some((item) => item.email === normalizedEmail)) {
      return { success: false, message: 'Un compte existe déjà avec cette adresse e-mail.' }
    }
    const newUser = { name, email: normalizedEmail, password }
    setUsers((current) => [...current, newUser])
    setUser({ name, email: normalizedEmail })
    return { success: true }
  }, [users])

  const resetPassword = useCallback((email) => {
    const normalizedEmail = email.toLowerCase()
    if (!users.some((item) => item.email === normalizedEmail)) {
      return { success: false, message: 'Adresse e-mail inconnue.' }
    }
    return {
      success: true,
      message: 'Un e-mail de réinitialisation a été envoyé (simulation).',
    }
  }, [users])

  const logout = useCallback(() => {
    setUser(null)
  }, [])

  const value = useMemo(
    () => ({ user, login, signup, resetPassword, logout }),
    [user, login, signup, resetPassword, logout],
  )

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used inside AuthProvider')
  }
  return context
}
