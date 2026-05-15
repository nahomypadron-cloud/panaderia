export type Categoria = 'pan' | 'pastel' | 'galletas' | 'bebida'

export type Producto = {
  id: number
  nombre: string
  descripcion: string | null
  precio: number
  categoria: Categoria
}

export type ProductoNuevo = Omit<Producto, 'id'>

export const CATEGORIAS: { valor: Categoria; etiqueta: string }[] = [
  { valor: 'pan', etiqueta: 'Pan' },
  { valor: 'pastel', etiqueta: 'Pastel' },
  { valor: 'galletas', etiqueta: 'Galletas' },
  { valor: 'bebida', etiqueta: 'Bebida' },
]
