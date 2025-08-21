import { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useAuth } from './AuthContext'

export default function Register(){
  const [name,setName] = useState('')
  const [email,setEmail] = useState('')
  const [password,setPassword] = useState('')
  const [error,setError] = useState('')
  const nav = useNavigate();
  const { register } = useAuth();

  const submit = async e => {
    e.preventDefault(); setError('')
    try { await register(name,email,password); nav('/') } catch(err){ setError('No se pudo registrar') }
  }

  return (
    <div className="container">
      <div className="card">
        <h2>Crear cuenta</h2>
        <form onSubmit={submit}>
          <input className="input" placeholder="nombre" value={name} onChange={e=>setName(e.target.value)} />
          <br/><br/>
          <input className="input" placeholder="correo" value={email} onChange={e=>setEmail(e.target.value)} />
          <br/><br/>
          <input className="input" placeholder="contraseña" type="password" value={password} onChange={e=>setPassword(e.target.value)} />
          <br/><br/>
          <button className="button" type="submit">Registrarme</button>
          {error && <p style={{color:'#fda4af'}}>{error}</p>}
        </form>
        <p>¿Ya tienes cuenta? <Link className="link" to="/login">Entrar</Link></p>
      </div>
    </div>
  )
}
