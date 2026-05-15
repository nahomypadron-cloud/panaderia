type Props = {
  total: number
  precioPromedio: number
}

export function Estadisticas({ total, precioPromedio }: Props) {
  return (
    <section
      style={{
        marginTop: '20px',
        padding: '12px',
        backgroundColor: '#e8d5b7',
        border: '1px solid #8b5a2b',
      }}
    >
      <h2 style={{ fontSize: '18px', color: '#4a2c0a', marginTop: 0 }}>
        Estadísticas del catálogo
      </h2>
      <p style={{ margin: '5px 0', fontSize: '15px' }}>
        Total de productos: <strong>{total}</strong>
      </p>
      <p style={{ margin: '5px 0', fontSize: '15px' }}>
        Precio promedio: <strong>${precioPromedio.toFixed(2)} MXN</strong>
      </p>
    </section>
  )
}
