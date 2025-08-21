import { useState } from 'react'

export default function TaskForm({ onCreate }){
  const [title,setTitle] = useState('')
  const submit = e => { e.preventDefault(); if(!title.trim()) return; onCreate(title.trim()); setTitle('') }
  return (
    <form onSubmit={submit} style={{display:'flex', gap:8}}>
      <input className="input" placeholder="Nueva tarea" value={title} onChange={e=>setTitle(e.target.value)} />
      <button className="button">Agregar</button>
    </form>
  )
}
