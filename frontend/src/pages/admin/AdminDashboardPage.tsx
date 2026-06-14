import { useState, useEffect } from 'react'
import { AdminLayout } from '../../components/layout/AdminLayout'
import { Card } from '../../components/ui/Card'
import { Badge } from '../../components/ui/Badge'
import { Table, TableHeader, TableRow, TableCell } from '../../components/ui/Table'
import { formatPrice } from '../../lib/utils'
import { getDashboard, getSiparisler, ApiDashboard, ApiSiparis } from '../../lib/api'

export function AdminDashboardPage() {
  const [stats, setStats] = useState<ApiDashboard | null>(null)
  const [recentOrders, setRecentOrders] = useState<ApiSiparis[]>([])
  
  useEffect(() => {
    // Polling every 30 seconds for dashboard
    const fetchData = () => {
      getDashboard().then(res => setStats(res.data)).catch(console.error)
      getSiparisler().then(res => setRecentOrders(res.data.results.slice(0, 5))).catch(console.error)
    }
    
    fetchData()
    const interval = setInterval(fetchData, 30000)
    return () => clearInterval(interval)
  }, [])
  
  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'hazir':
        return <Badge variant="success">Hazır</Badge>
      case 'hazirlaniyor':
        return <Badge variant="warning">Hazırlanıyor</Badge>
      case 'teslim_edildi':
        return <Badge variant="info">Teslim Edildi</Badge>
      case 'iptal':
        return <Badge variant="danger">İptal</Badge>
      default:
        return <Badge variant="info">Alındı</Badge>
    }
  }

  const formatTimeAgo = (dateStr: string) => {
    const diff = Math.floor((new Date().getTime() - new Date(dateStr).getTime()) / 60000)
    if (diff === 0) return 'Az önce'
    return `${diff} dk önce`
  }
  
  return (
    <AdminLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold text-slate-900 mb-2">Dashboard</h1>
          <p className="text-slate-600">Genel bakış ve metrikler</p>
        </div>
        
        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          <Card className="hover-lift">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-slate-600">Bugünkü Sipariş</p>
                <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center">
                  <span className="text-xl">📦</span>
                </div>
              </div>
              <p className="text-4xl font-bold text-slate-900">{stats?.bugun_siparis || 0}</p>
            </div>
          </Card>
          
          <Card className="hover-lift">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-slate-600">Ortalama Hazırlık Süresi</p>
                <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center">
                  <span className="text-xl">⏱️</span>
                </div>
              </div>
              <p className="text-4xl font-bold text-slate-900">
                {stats?.ortalama_hazirlama_suresi ? stats.ortalama_hazirlama_suresi.toFixed(1) : 0} <span className="text-xl">dk</span>
              </p>
            </div>
          </Card>
          
          <Card className={`hover-lift ${(stats?.dusuk_stok_uyari || 0) > 0 ? 'border-red-200 bg-red-50/50' : ''}`}>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <p className={`text-sm font-medium ${(stats?.dusuk_stok_uyari || 0) > 0 ? 'text-red-700' : 'text-slate-600'}`}>Düşük Stok Uyarısı</p>
                <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${(stats?.dusuk_stok_uyari || 0) > 0 ? 'bg-red-100' : 'bg-slate-100'}`}>
                  <span className="text-xl">⚠️</span>
                </div>
              </div>
              <p className={`text-4xl font-bold ${(stats?.dusuk_stok_uyari || 0) > 0 ? 'text-red-600' : 'text-slate-900'}`}>{stats?.dusuk_stok_uyari || 0}</p>
            </div>
          </Card>
          
          <Card className="hover-lift">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-slate-600">Bugünkü Gelir</p>
                <div className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center">
                  <span className="text-xl">💰</span>
                </div>
              </div>
              <p className="text-4xl font-bold text-primary">{formatPrice(parseFloat(stats?.bugun_gelir || '0'))}</p>
            </div>
          </Card>
        </div>
        
        {/* Recent Orders */}
        <Card>
          <div className="mb-6">
            <h2 className="text-xl font-bold text-slate-900">En Son Siparişler</h2>
            <p className="text-sm text-slate-600 mt-1">Sistemdeki son 5 sipariş</p>
          </div>
          <Table>
            <TableHeader>
              <TableRow>
                <TableCell header>Sipariş No</TableCell>
                <TableCell header>Müşteri</TableCell>
                <TableCell header>Toplam</TableCell>
                <TableCell header>Durum</TableCell>
                <TableCell header>Zaman</TableCell>
              </TableRow>
            </TableHeader>
            <tbody>
              {recentOrders.map((order) => (
                <TableRow key={order.id}>
                  <TableCell>#{order.id}</TableCell>
                  <TableCell>Masa {order.masa_no || '?'}</TableCell>
                  <TableCell>{formatPrice(parseFloat(order.toplam_tutar))}</TableCell>
                  <TableCell>{getStatusBadge(order.durum)}</TableCell>
                  <TableCell>{formatTimeAgo(order.olusturma_tarihi)}</TableCell>
                </TableRow>
              ))}
              {recentOrders.length === 0 && (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-4 text-slate-500">
                    Henüz sipariş yok
                  </TableCell>
                </TableRow>
              )}
            </tbody>
          </Table>
        </Card>
      </div>
    </AdminLayout>
  )
}
