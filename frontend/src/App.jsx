import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider, useAuth } from './auth/AuthContext'
import Navbar from './components/Navbar'
import Login from './auth/Login'
import Register from './auth/Register'
import TaskList from './tasks/TaskList'
import './styles.css'

function PrivateRoute({ children }){
  const { user, loading } = useAuth()
  if (loading) return <div className="container">Cargando...</div>
  return user ? children : <Navigate to="/login" />
}

export default function App(){
  return (
    <AuthProvider>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path="/" element={<PrivateRoute><TaskList/></PrivateRoute>} />
          <Route path="/login" element={<Login/>} />
          <Route path="/register" element={<Register/>} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  )
}
