import { Link } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext'

export default function Navbar(){
  const { user, logout } = useAuth()
  return (
    <div className="nav container">
      <div><Link className="link" to="/">✅ Todo</Link></div>
      <div>
        {user ? (
          <>
            <span style={{marginRight:8}}>Hola, {user.name}</span>
            <button className="button" onClick={logout}>Salir</button>
          </>
        ) : (
          <>
            <Link className="link" to="/login">Entrar</Link>{' '}
            <Link className="link" to="/register">Crear cuenta</Link>
          </>
        )}
      </div>
    </div>
  )
}
