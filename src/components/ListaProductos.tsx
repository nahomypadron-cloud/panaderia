import type { Producto } from '../types/Producto'
import { ProductoCard } from './ProductoCard'

type Props = {
  productos: Producto[]
}

export function ListaProductos({ productos }: Props) {
  return (
    <section style={{ marginTop: '20px' }}>
      <h2 style={{ fontSize: '22px', color: '#4a2c0a', marginBottom: '15px' }}>
        Catálogo
      </h2>

      {productos.length === 0 ? (
        <p style={{ color: '#666', fontSize: '14px' }}>
          No hay productos con esos filtros.
        </p>
      ) : (
        productos.map((producto) => (
          <ProductoCard key={producto.id} producto={producto} />
        ))
      )}
    </section>
  )
}
