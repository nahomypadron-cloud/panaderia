import type { Categoria } from '../types/Producto'
import { CATEGORIAS } from '../types/Producto'

type Props = {
  categoriaActiva: Categoria | 'todos'
  onCambiar: (categoria: Categoria | 'todos') => void
}

export function FiltrosCategoria({ categoriaActiva, onCambiar }: Props) {
  const botonEstilo = (activo: boolean) => ({
    padding: '6px 12px',
    marginRight: '6px',
    marginBottom: '6px',
    border: '1px solid #8b5a2b',
    backgroundColor: activo ? '#8b5a2b' : '#fff',
    color: activo ? '#fff' : '#4a2c0a',
    cursor: 'pointer',
  })

  return (
    <section style={{ marginTop: '20px' }}>
      <h2 style={{ fontSize: '18px', color: '#4a2c0a', marginBottom: '10px' }}>
        Filtrar por categoría
      </h2>
      <div>
        <button
          type="button"
          onClick={() => onCambiar('todos')}
          style={botonEstilo(categoriaActiva === 'todos')}
        >
          Todos
        </button>
        {CATEGORIAS.map((cat) => (
          <button
            key={cat.valor}
            type="button"
            onClick={() => onCambiar(cat.valor)}
            style={botonEstilo(categoriaActiva === cat.valor)}
          >
            {cat.etiqueta}
          </button>
        ))}
      </div>
    </section>
  )
}
