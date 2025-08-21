export default function TaskItem({ task, onToggle, onDelete }){
  return (
    <div className={`task ${task.completed ? 'completed' : ''}`}>
      <input type="checkbox" checked={task.completed} onChange={onToggle} />
      <div style={{flex:1}}>{task.title}</div>
      <button className="button" onClick={onDelete}>Eliminar</button>
    </div>
  )
}
