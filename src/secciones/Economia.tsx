import { useState } from 'react'

interface GastoFijo {
  id: number
  nombre: string
  cantidad: number
  tipo: 'domiciliacion' | 'transferencia' | 'efectivo'
  categoria: string
  activo: boolean
}

interface GastoVariable {
  id: number
  nombre: string
  cantidad: number
  categoria: string
  metodo: 'efectivo' | 'tarjeta' | 'bizum'
}

interface Props {
  onVolver: () => void
}

const CATEGORIAS_FIJOS = ['Vivienda', 'Suministros', 'Suscripciones', 'Educación', 'Seguros', 'Otros']
const CATEGORIAS_VARIABLES = ['Alimentación', 'Transporte', 'Ocio', 'Ropa', 'Salud', 'Otros']

function Economia({ onVolver }: Props) {
  const [vista, setVista] = useState<'menu' | 'fijos' | 'variables'>('menu')

  const [gastosFijos, setGastosFijos] = useState<GastoFijo[]>([
    { id: 1, nombre: 'Hipoteca', cantidad: 800, tipo: 'domiciliacion', categoria: 'Vivienda', activo: true },
    { id: 2, nombre: 'Netflix', cantidad: 18, tipo: 'domiciliacion', categoria: 'Suscripciones', activo: true },
  ])

  const [gastosVariables, setGastosVariables] = useState<GastoVariable[]>([
    { id: 1, nombre: 'Mercadona', cantidad: 95, categoria: 'Alimentación', metodo: 'tarjeta' },
    { id: 2, nombre: 'Gasolina', cantidad: 60, categoria: 'Transporte', metodo: 'tarjeta' },
  ])

  const [nuevoFijo, setNuevoFijo] = useState({ nombre: '', cantidad: '', tipo: 'domiciliacion', categoria: 'Vivienda' })
  const [nuevoVariable, setNuevoVariable] = useState({ nombre: '', cantidad: '', categoria: 'Alimentación', metodo: 'tarjeta' })

  const totalFijos = gastosFijos.filter(g => g.activo).reduce((sum, g) => sum + g.cantidad, 0)
  const totalVariables = gastosVariables.reduce((sum, g) => sum + g.cantidad, 0)

  function añadirFijo() {
    if (!nuevoFijo.nombre || !nuevoFijo.cantidad) return
    setGastosFijos([...gastosFijos, {
      id: Date.now(),
      nombre: nuevoFijo.nombre,
      cantidad: parseFloat(nuevoFijo.cantidad),
      tipo: nuevoFijo.tipo as GastoFijo['tipo'],
      categoria: nuevoFijo.categoria,
      activo: true
    }])
    setNuevoFijo({ nombre: '', cantidad: '', tipo: 'domiciliacion', categoria: 'Vivienda' })
  }

  function añadirVariable() {
    if (!nuevoVariable.nombre || !nuevoVariable.cantidad) return
    setGastosVariables([...gastosVariables, {
      id: Date.now(),
      nombre: nuevoVariable.nombre,
      cantidad: parseFloat(nuevoVariable.cantidad),
      categoria: nuevoVariable.categoria,
      metodo: nuevoVariable.metodo as GastoVariable['metodo']
    }])
    setNuevoVariable({ nombre: '', cantidad: '', categoria: 'Alimentación', metodo: 'tarjeta' })
  }

  function toggleFijo(id: number) {
    setGastosFijos(gastosFijos.map(g => g.id === id ? { ...g, activo: !g.activo } : g))
  }

  function eliminarFijo(id: number) {
    setGastosFijos(gastosFijos.filter(g => g.id !== id))
  }

  function eliminarVariable(id: number) {
    setGastosVariables(gastosVariables.filter(g => g.id !== id))
  }

  if (vista === 'menu') {
    return (
      <div className="seccion-container">
        <button className="btn-volver" onClick={onVolver}>← Volver</button>
        <div>
          <h2 className="seccion-titulo">Economía</h2>
          <p className="seccion-subtitulo">Gestión económica familiar</p>
        </div>

        <div className="eco-total-general">
          <span className="eco-total-label">Total mensual estimado</span>
          <span className="eco-total-cantidad">{(totalFijos + totalVariables).toFixed(2)} €</span>
        </div>

        <div className="eco-menu">
          <button className="eco-menu-btn" onClick={() => setVista('fijos')}>
            <span className="eco-menu-titulo">Gastos Fijos</span>
            <span className="eco-menu-total">{totalFijos.toFixed(2)} €/mes</span>
            <span className="eco-menu-sub">{gastosFijos.filter(g => g.activo).length} activos</span>
          </button>
          <button className="eco-menu-btn" onClick={() => setVista('variables')}>
            <span className="eco-menu-titulo">Gastos Variables</span>
            <span className="eco-menu-total">{totalVariables.toFixed(2)} €</span>
            <span className="eco-menu-sub">{gastosVariables.length} este mes</span>
          </button>
        </div>
      </div>
    )
  }

  if (vista === 'fijos') {
    return (
      <div className="seccion-container">
        <button className="btn-volver" onClick={() => setVista('menu')}>← Volver</button>
        <div>
          <h2 className="seccion-titulo">Gastos Fijos</h2>
          <p className="seccion-subtitulo">Total activo: {totalFijos.toFixed(2)} €/mes</p>
        </div>

        <div className="eco-form">
          <input className="input-tarea" placeholder="Nombre" value={nuevoFijo.nombre}
            onChange={e => setNuevoFijo({ ...nuevoFijo, nombre: e.target.value })} />
          <input className="input-tarea" placeholder="Cantidad €" type="number" value={nuevoFijo.cantidad}
            onChange={e => setNuevoFijo({ ...nuevoFijo, cantidad: e.target.value })} />
          <select className="input-tarea" value={nuevoFijo.tipo}
            onChange={e => setNuevoFijo({ ...nuevoFijo, tipo: e.target.value })}>
            <option value="domiciliacion">Domiciliación</option>
            <option value="transferencia">Transferencia</option>
            <option value="efectivo">Efectivo</option>
          </select>
          <select className="input-tarea" value={nuevoFijo.categoria}
            onChange={e => setNuevoFijo({ ...nuevoFijo, categoria: e.target.value })}>
            {CATEGORIAS_FIJOS.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
          <button className="btn-añadir" onClick={añadirFijo}>+</button>
        </div>

        <ul className="lista-tareas">
          {gastosFijos.map(g => (
            <li key={g.id} className={`tarea-item ${!g.activo ? 'tarea-hecha' : ''}`}>
              <button className="btn-check" onClick={() => toggleFijo(g.id)}>
                {g.activo ? '○' : '✓'}
              </button>
              <div className="eco-gasto-info">
                <span className="tarea-texto">{g.nombre}</span>
                <span className="eco-gasto-meta">{g.categoria} · {g.tipo}</span>
              </div>
              <span className="eco-cantidad">{g.cantidad.toFixed(2)} €</span>
              <button className="btn-eliminar" onClick={() => eliminarFijo(g.id)}>✕</button>
            </li>
          ))}
        </ul>
      </div>
    )
  }

  return (
    <div className="seccion-container">
      <button className="btn-volver" onClick={() => setVista('menu')}>← Volver</button>
      <div>
        <h2 className="seccion-titulo">Gastos Variables</h2>
        <p className="seccion-subtitulo">Total: {totalVariables.toFixed(2)} €</p>
      </div>

      <div className="eco-form">
        <input className="input-tarea" placeholder="Nombre" value={nuevoVariable.nombre}
          onChange={e => setNuevoVariable({ ...nuevoVariable, nombre: e.target.value })} />
        <input className="input-tarea" placeholder="Cantidad €" type="number" value={nuevoVariable.cantidad}
          onChange={e => setNuevoVariable({ ...nuevoVariable, cantidad: e.target.value })} />
        <select className="input-tarea" value={nuevoVariable.categoria}
          onChange={e => setNuevoVariable({ ...nuevoVariable, categoria: e.target.value })}>
          {CATEGORIAS_VARIABLES.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
        <select className="input-tarea" value={nuevoVariable.metodo}
          onChange={e => setNuevoVariable({ ...nuevoVariable, metodo: e.target.value })}>
          <option value="efectivo">Efectivo</option>
          <option value="tarjeta">Tarjeta</option>
          <option value="bizum">Bizum</option>
        </select>
        <button className="btn-añadir" onClick={añadirVariable}>+</button>
      </div>

      <ul className="lista-tareas">
        {gastosVariables.map(g => (
          <li key={g.id} className="tarea-item">
            <div className="eco-gasto-info">
              <span className="tarea-texto">{g.nombre}</span>
              <span className="eco-gasto-meta">{g.categoria} · {g.metodo}</span>
            </div>
            <span className="eco-cantidad">{g.cantidad.toFixed(2)} €</span>
            <button className="btn-eliminar" onClick={() => eliminarVariable(g.id)}>✕</button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Economia