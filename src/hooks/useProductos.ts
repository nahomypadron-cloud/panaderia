import { useEffect, useState } from 'react'
import type { Producto, ProductoNuevo } from '../types/Producto'
import { supabase } from '../utils/supabase'
import {
  agregarProductoLocal,
  cargarProductosLocal,
} from '../utils/storageLocal'

export function useProductos() {
  const [productos, setProductos] = useState<Producto[]>([])
  const [cargando, setCargando] = useState(true)
  const [guardando, setGuardando] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [modoLocal, setModoLocal] = useState(false)

  async function cargarProductos() {
    setCargando(true)
    setError(null)

    // 1. Corregido: Quitamos 'supabaseConfigurado' que no existía. Solo validamos el cliente de supabase
    if (!supabase) {
      setModoLocal(true)
      setProductos(cargarProductosLocal())
      setCargando(false)
      return
    }

    setModoLocal(false)

    // 2. Corregido: Cambiamos 'productos' por tu tabla real 'Panaderia'
    const { data, error: errorSupabase } = await supabase
      .from('Panaderia')
      .select('*')
      .order('id', { ascending: true })

    if (errorSupabase) {
      setModoLocal(true)
      setProductos(cargarProductosLocal())
      setError(
        `Supabase: ${errorSupabase.message}. Usando datos de prueba en este navegador.`,
      )
    } else {
      setProductos(data ?? [])
    }

    setCargando(false)
  }

  async function agregarProducto(nuevo: ProductoNuevo) {
    setGuardando(true)
    setError(null)

    if (modoLocal || !supabase) {
      const producto = agregarProductoLocal(nuevo)
      setProductos((lista) => [...lista, producto])
      setGuardando(false)
      return
    }

    // 3. Corregido: Cambiamos también aquí a tu tabla 'Panaderia'
    const { data, error: errorSupabase } = await supabase
      .from('Panaderia')
      .insert([nuevo])
      .select()
      .single()

    if (errorSupabase) {
      setError(errorSupabase.message)
    } else if (data) {
      setProductos((lista) => [...lista, data])
    }

    setGuardando(false)
  }

  useEffect(() => {
    const inicializar = async () => {
      await cargarProductos()
    }
    inicializar()
  }, [])

  return {
    productos,
    cargando,
    guardando,
    error,
    modoLocal,
    agregarProducto,
  }
}