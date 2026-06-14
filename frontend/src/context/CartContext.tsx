import { createContext, useContext, useState, ReactNode } from 'react'
import { ApiYemek } from '../lib/api'

export interface CartItem {
  yemek: ApiYemek
  adet: number
  notlar: string
}

interface CartContextType {
  items: CartItem[]
  ekle: (yemek: ApiYemek, adet?: number) => void
  cikar: (yemekId: number) => void
  adetGuncelle: (yemekId: number, adet: number) => void
  temizle: () => void
  toplamTutar: number
  toplamAdet: number
}

const CartContext = createContext<CartContextType | null>(null)

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([])

  const ekle = (yemek: ApiYemek, adet = 1) => {
    setItems(prev => {
      const mevcut = prev.find(i => i.yemek.id === yemek.id)
      if (mevcut) {
        return prev.map(i =>
          i.yemek.id === yemek.id ? { ...i, adet: i.adet + adet } : i
        )
      }
      return [...prev, { yemek, adet, notlar: '' }]
    })
  }

  const cikar = (yemekId: number) => {
    setItems(prev => prev.filter(i => i.yemek.id !== yemekId))
  }

  const adetGuncelle = (yemekId: number, adet: number) => {
    if (adet <= 0) {
      cikar(yemekId)
      return
    }
    setItems(prev =>
      prev.map(i => (i.yemek.id === yemekId ? { ...i, adet } : i))
    )
  }

  const temizle = () => setItems([])

  const toplamTutar = items.reduce(
    (t, i) => t + parseFloat(i.yemek.fiyat) * i.adet, 0
  )

  const toplamAdet = items.reduce((t, i) => t + i.adet, 0)

  return (
    <CartContext.Provider value={{ items, ekle, cikar, adetGuncelle, temizle, toplamTutar, toplamAdet }}>
      {children}
    </CartContext.Provider>
  )
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
