import { useState, useEffect } from 'react'
import { supabase } from './utils/supabase'

// 1. Esta es la estructura exacta que ya tiene tu tabla Panaderia
interface Producto {
  id: number;
  nombre: string;
  descripcion?: string; // Opcional
  precio: number;
  categoria: 'pan' | 'pastel' | 'galletas' | 'bebida'; // Tu Tipo Enum
}

export default function App() {
  const [productos, setProductos] = useState<Producto[]>([])

  useEffect(() => {
    async function getProductos() {
      // 2. Conectamos directo con tu tabla 'Panaderia'
      const { data, error } = await supabase
        .from('Panaderia')
        .select('*')

      if (error) {
        console.error('Error al conectar con Supabase:', error.message)
      } else if (data) {
        setProductos(data as Producto[])
      }
    }

    getProductos()
  }, [])

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif' }}>
      <h1>Menú de la Panadería</h1>
      
      <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
        {productos.map((producto) => (
          <div 
            key={producto.id} 
            style={{ 
              border: '1px solid #ccc', 
              borderRadius: '8px', 
              padding: '15px', 
              width: '200px',
              boxShadow: '2px 2px 5px rgba(0,0,0,0.1)'
            }}
          >
            <h3>{producto.nombre}</h3>
            <p style={{ color: '#666', fontSize: '14px' }}>
              {producto.descripcion || 'Sin descripción'}
            </p>
            <p><strong>Precio:</strong> ${producto.precio}</p>
            <span style={{ 
              backgroundColor: '#e0e0e0', 
              padding: '4px 8px', 
              borderRadius: '4px', 
              fontSize: '12px',
              textTransform: 'capitalize'
            }}>
              {producto.categoria}
            </span>
          </div>
        ))}
      </div>
      
      {productos.length === 0 && (
        <p>No hay productos registrados en tu tabla Panaderia todavía.</p>
      )}
    </div>
  )
}