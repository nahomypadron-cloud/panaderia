import type { Producto } from '../types/Producto'
import { CATEGORIAS } from '../types/Producto'

type Props = {
  producto: Producto
}

export function ProductoCard({ producto }: Props) {
  const etiqueta =
    CATEGORIAS.find((c) => c.valor === producto.categoria)?.etiqueta ??
    producto.categoria

  return (
    <div
      style={{
        border: '1px solid #ccc',
        padding: '12px',
        marginBottom: '10px',
        backgroundColor: '#fff8f0',
      }}
    >
      <h3 style={{ margin: '0 0 6px', fontSize: '18px', color: '#333' }}>
        {producto.nombre}
      </h3>
      <p style={{ margin: '0 0 6px', fontSize: '13px', color: '#8b5a2b' }}>
        Categoría: {etiqueta}
      </p>
      {producto.descripcion && (
        <p style={{ margin: '0 0 6px', fontSize: '14px', color: '#555' }}>
          {producto.descripcion}
        </p>
      )}
      <p style={{ margin: 0, fontWeight: 'bold', color: '#8b4513' }}>
        ${producto.precio} MXN
      </p>
    </div>
  )
}
