/**
 * Backend entegrasyonu için TypeScript kontratları
 * Bu dosya sadece tip tanımlamaları içerir, mock API içermez.
 * Backend ekibi bu tiplere göre API response'larını şekillendirebilir.
 */

export interface Product {
  id: string
  name: string
  description: string
  price: number
  imageUrl?: string
  category: string
  tags: string[]
  available: boolean
  stock?: number
}

export interface CartItem {
  productId: string
  product: Product
  quantity: number
  notes?: string
}

export interface Order {
  id: string
  items: CartItem[]
  status: 'received' | 'preparing' | 'ready' | 'completed'
  createdAt: string
  estimatedTime?: number
  total: number
  subtotal: number
  serviceFee: number
  notes?: string
}

export interface Recommendation {
  id: string
  productId: string
  product: Product
  reason: string
  score?: number
}

export interface Category {
  id: string
  name: string
  icon?: string
}

export interface InventoryItem {
  id: string
  name: string
  currentStock: number
  minStock: number
  unit: string
  category: string
}

export interface DashboardStats {
  todayOrders: number
  avgPrepTime: number
  lowStockAlerts: number
  revenue: number
}

export interface OrderFilter {
  status?: Order['status']
  dateFrom?: string
  dateTo?: string
}

export interface ReportData {
  period: string
  sales: number
  topProducts: Array<{ productId: string; name: string; count: number }>
  waste: number
}

