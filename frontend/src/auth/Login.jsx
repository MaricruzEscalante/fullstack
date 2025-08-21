import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from './AuthContext'

export default function Login(){
  const [email,setEmail] = useState('')
  const [password,setPassword] = useState('')
  const [error,setError] = useState('')
  const nav = useNavigate();
  const { login } = useAuth();

  const submit = async e => {
    e.preventDefault(); setError('')
    try { await login(email,password); nav('/') } catch(err){ setError('Credenciales inválidas') }
  }

  return (
    <div className="container">
      <div className="card">
        <h2>Iniciar sesión</h2>
        <form onSubmit={submit}>
          <input className="input" placeholder="correo" value={email} onChange={e=>setEmail(e.target.value)} />
          <br/><br/>
          <input className="input" placeholder="contraseña" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
          <br/><br/>
          <button className="button" type="submit">Entrar</button>
          {error && <p style={{color:'#fda4af'}}>{error}</p>}
        </form>
        <p>¿No tienes cuenta? <Link className="link" to="/register">Regístrate</Link></p>
      </div>
    </div>
  )
}
