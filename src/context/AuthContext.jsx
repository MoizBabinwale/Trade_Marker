import { createContext, useState } from 'react'
import { users } from '../data/mockData'

const AuthContext = createContext(null)

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem('tmdesk-user') || 'null'))

  const login = (email, password) => {
    const match = users.find((item) => item.email === email && item.password === password)
    if (!match) throw new Error('Those credentials did not match a demo account.')
    const safeUser = { id: match.id, name: match.name, email: match.email, role: match.role, title: match.title }
    setUser(safeUser)
    localStorage.setItem('tmdesk-user', JSON.stringify(safeUser))
    return safeUser
  }
  const logout = () => { setUser(null); localStorage.removeItem('tmdesk-user') }
  return <AuthContext.Provider value={{ user, login, logout }}>{children}</AuthContext.Provider>
}

export { AuthContext }
