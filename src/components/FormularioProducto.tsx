import { useState } from 'react'
import type { Categoria, ProductoNuevo } from '../types/Producto'
import { CATEGORIAS } from '../types/Producto'

type Props = {
  onAgregar: (producto: ProductoNuevo) => Promise<void>
  guardando: boolean
}

export function FormularioProducto({ onAgregar, guardando }: Props) {
  const [nombre, setNombre] = useState('')
  const [descripcion, setDescripcion] = useState('')
  const [precio, setPrecio] = useState('')
  const [categoria, setCategoria] = useState<Categoria>('pan')

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()

    await onAgregar({
      nombre,
      descripcion: descripcion.trim() === '' ? null : descripcion,
      precio: Number(precio),
      categoria,
    })

    setNombre('')
    setDescripcion('')
    setPrecio('')
    setCategoria('pan')
  }

  return (
    <section
      style={{
        marginTop: '20px',
        padding: '15px',
        border: '1px solid #ccc',
        backgroundColor: '#fff',
      }}
    >
      <h2 style={{ fontSize: '20px', color: '#4a2c0a', marginTop: 0 }}>
        Agregar producto
      </h2>

      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '10px' }}>
          <label style={{ display: 'block', marginBottom: '4px' }}>Nombre *</label>
          <input
            type="text"
            value={nombre}
            onChange={(e) => setNombre(e.target.value)}
            required
            style={{ width: '100%', padding: '6px', boxSizing: 'border-box' }}
          />
        </div>

        <div style={{ marginBottom: '10px' }}>
          <label style={{ display: 'block', marginBottom: '4px' }}>
            Descripción (opcional)
          </label>
          <textarea
            value={descripcion}
            onChange={(e) => setDescripcion(e.target.value)}
            rows={2}
            style={{ width: '100%', padding: '6px', boxSizing: 'border-box' }}
          />
        </div>

        <div style={{ marginBottom: '10px' }}>
          <label style={{ display: 'block', marginBottom: '4px' }}>Precio *</label>
          <input
            type="number"
            value={precio}
            onChange={(e) => setPrecio(e.target.value)}
            required
            min="0.01"
            step="0.01"
            style={{ width: '100%', padding: '6px', boxSizing: 'border-box' }}
          />
        </div>

        <div style={{ marginBottom: '10px' }}>
          <label style={{ display: 'block', marginBottom: '4px' }}>Categoría *</label>
          <select
            value={categoria}
            onChange={(e) => setCategoria(e.target.value as Categoria)}
            style={{ width: '100%', padding: '6px', boxSizing: 'border-box' }}
          >
            {CATEGORIAS.map((cat) => (
              <option key={cat.valor} value={cat.valor}>
                {cat.etiqueta}
              </option>
            ))}
          </select>
        </div>

        <button
          type="submit"
          disabled={guardando}
          style={{
            padding: '8px 16px',
            backgroundColor: '#8b5a2b',
            color: 'white',
            border: 'none',
            cursor: guardando ? 'wait' : 'pointer',
          }}
        >
          {guardando ? 'Guardando...' : 'Guardar producto'}
        </button>
      </form>
    </section>
  )
}
