import { useState } from 'react'

interface Tarea {
  id: number
  texto: string
  hecha: boolean
}

interface Props {
  onVolver: () => void
}

function Hogar({ onVolver }: Props) {
  const [tareas, setTareas] = useState<Tarea[]>([
    { id: 1, texto: 'Limpiar el baño', hecha: false },
    { id: 2, texto: 'Pasar la aspiradora', hecha: false },
  ])
  const [nuevaTarea, setNuevaTarea] = useState('')

  function añadirTarea() {
    if (nuevaTarea.trim() === '') return
    setTareas([...tareas, {
      id: Date.now(),
      texto: nuevaTarea,
      hecha: false
    }])
    setNuevaTarea('')
  }

  function toggleTarea(id: number) {
    setTareas(tareas.map(t =>
      t.id === id ? { ...t, hecha: !t.hecha } : t
    ))
  }

  function eliminarTarea(id: number) {
    setTareas(tareas.filter(t => t.id !== id))
  }

  return (
    <div className="seccion-container">

      <button className="btn-volver" onClick={onVolver}>
        ← Volver
      </button>

      <div>
        <h2 className="seccion-titulo">Tareas</h2>
        <p className="seccion-subtitulo">Hogar familiar</p>
      </div>

      <div className="input-row">
        <input
          className="input-tarea"
          value={nuevaTarea}
          onChange={(e) => setNuevaTarea(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && añadirTarea()}
          placeholder="Nueva tarea..."
        />
        <button className="btn-añadir" onClick={añadirTarea}>+</button>
      </div>

      <ul className="lista-tareas">
        {tareas.map((tarea) => (
          <li key={tarea.id} className={`tarea-item ${tarea.hecha ? 'tarea-hecha' : ''}`}>
            <button className="btn-check" onClick={() => toggleTarea(tarea.id)}>
              {tarea.hecha ? '✓' : '○'}
            </button>
            <span className="tarea-texto">{tarea.texto}</span>
            <button className="btn-eliminar" onClick={() => eliminarTarea(tarea.id)}>✕</button>
          </li>
        ))}
      </ul>

    </div>
  )
}

export default Hogar