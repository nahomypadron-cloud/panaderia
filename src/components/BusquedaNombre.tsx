type Props = {
  valor: string
  onCambiar: (texto: string) => void
}

export function BusquedaNombre({ valor, onCambiar }: Props) {
  return (
    <section style={{ marginTop: '15px' }}>
      <h2 style={{ fontSize: '18px', color: '#4a2c0a', marginBottom: '8px' }}>
        Buscar por nombre
      </h2>
      <input
        type="text"
        value={valor}
        onChange={(e) => onCambiar(e.target.value)}
        placeholder="Escribe el nombre del producto..."
        style={{ width: '100%', padding: '8px', boxSizing: 'border-box' }}
      />
    </section>
  )
}
