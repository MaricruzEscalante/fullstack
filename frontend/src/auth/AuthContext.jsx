import { createContext, useContext, useEffect, useState } from 'react'
import { AuthApi } from '../api'

const Ctx = createContext()
export function AuthProvider({ children }){
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => { AuthApi.me().then(setUser).catch(()=>{}).finally(()=>setLoading(false)) }, [])

  const login = async (email, password) => { await AuthApi.login(email, password); const me = await AuthApi.me(); setUser(me) }
  const register = async (name, email, password) => { await AuthApi.register(name, email, password); const me = await AuthApi.me(); setUser(me) }
  const logout = async () => { await AuthApi.logout(); setUser(null) }

  return <Ctx.Provider value={{ user, loading, login, register, logout }}>{children}</Ctx.Provider>
}
export const useAuth = () => useContext(Ctx)
