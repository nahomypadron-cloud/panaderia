import type { Producto, ProductoNuevo } from '../types/Producto'

const CLAVE = 'panaderia_productos'

const productosIniciales: Producto[] = [
  {
    id: 1,
    nombre: 'Bolillo',
    descripcion: 'Pan crujiente para tortas',
    precio: 8,
    categoria: 'pan',
  },
  {
    id: 2,
    nombre: 'Concha de vainilla',
    descripcion: null,
    precio: 14,
    categoria: 'pastel',
  },
  {
    id: 3,
    nombre: 'Galletas de avena',
    descripcion: 'Paquete de 6 piezas',
    precio: 25,
    categoria: 'galletas',
  },
  {
    id: 4,
    nombre: 'Chocolate caliente',
    descripcion: 'Taza grande',
    precio: 35,
    categoria: 'bebida',
  },
]

export function cargarProductosLocal(): Producto[] {
  const datos = localStorage.getItem(CLAVE)
  if (!datos) {
    localStorage.setItem(CLAVE, JSON.stringify(productosIniciales))
    return productosIniciales
  }
  return JSON.parse(datos) as Producto[]
}

export function agregarProductoLocal(nuevo: ProductoNuevo): Producto {
  const lista = cargarProductosLocal()
  const nuevoId =
    lista.length > 0 ? Math.max(...lista.map((p) => p.id)) + 1 : 1
  const producto: Producto = { ...nuevo, id: nuevoId }
  const actualizada = [...lista, producto]
  localStorage.setItem(CLAVE, JSON.stringify(actualizada))
  return producto
}
