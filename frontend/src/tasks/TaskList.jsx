import { useEffect, useState } from 'react'
import { TaskApi } from '../api'
import TaskItem from './TaskItem'
import TaskForm from './TaskForm'

export default function TaskList(){
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)
  const load = () => TaskApi.list().then(setTasks).finally(()=>setLoading(false))
  useEffect(()=>{ load() },[])

  const add = async (title) => { const t = await TaskApi.create(title); setTasks(prev=>[t,...prev]) }
  const toggle = async (id) => { const t = await TaskApi.toggle(id); setTasks(prev=> prev.map(x=> x.id===id? t : x)) }
  const remove = async (id) => { await TaskApi.remove(id); setTasks(prev=> prev.filter(x=> x.id!==id)) }

  if (loading) return <div className="container">Cargando...</div>

  return (
    <div className="container">
      <div className="card">
        <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
          <h2>Mis tareas</h2>
          <button className="button" onClick={TaskApi.exportExcel}>Exportar Excel</button>
        </div>
        <TaskForm onCreate={add} />
        <div style={{marginTop:12, display:'grid', gap:8}}>
          {tasks.map(t=> <TaskItem key={t.id} task={t} onToggle={()=>toggle(t.id)} onDelete={()=>remove(t.id)} />)}
          {tasks.length===0 && <p>No hay tareas aún.</p>}
        </div>
      </div>
    </div>
  )
}
