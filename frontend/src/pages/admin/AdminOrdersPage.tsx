import { useState, useEffect } from 'react'
import { AdminLayout } from '../../components/layout/AdminLayout'
import { Card } from '../../components/ui/Card'
import { Badge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { Table, TableHeader, TableRow, TableCell } from '../../components/ui/Table'
import { Drawer } from '../../components/ui/Drawer'
import { formatPrice, formatDate } from '../../lib/utils'
import { getSiparisler, getSiparis, ApiSiparis } from '../../lib/api'

export function AdminOrdersPage() {
  const [orders, setOrders] = useState<ApiSiparis[]>([])
  const [selectedStatus, setSelectedStatus] = useState<string>('all')
  const [selectedOrder, setSelectedOrder] = useState<ApiSiparis | null>(null)
  
  useEffect(() => {
    const fetchData = () => getSiparisler().then(res => setOrders(res.data.results)).catch(console.error)
    fetchData()
    // Poll orders
    const interval = setInterval(fetchData, 15000)
    return () => clearInterval(interval)
  }, [])
  
  const filteredOrders = orders.filter(
    (order) => selectedStatus === 'all' || order.durum === selectedStatus
  )
  
  const handleViewDetail = async (id: number) => {
    try {
      const res = await getSiparis(id);
      setSelectedOrder(res.data);
    } catch (e) {
      console.error(e)
    }
  }

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'hazir':
        return <Badge variant="success">Hazır</Badge>
      case 'hazirlaniyor':
        return <Badge variant="warning">Hazırlanıyor</Badge>
      case 'iptal':
        return <Badge variant="danger">İptal</Badge>
      case 'teslim_edildi':
        return <Badge variant="info">Teslim Edildi</Badge>
      default:
        return <Badge variant="info">Alındı</Badge>
    }
  }
  
  return (
    <AdminLayout>
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Siparişler</h1>
            <p className="text-slate-600">Tüm siparişleri görüntüleyin ve yönetin</p>
          </div>
        </div>
        
        {/* Filters */}
        <Card>
          <div className="flex gap-2 flex-wrap">
            {(['all', 'alindi', 'hazirlaniyor', 'hazir', 'teslim_edildi', 'iptal']).map((status) => (
              <button
                key={status}
                onClick={() => setSelectedStatus(status)}
                className={`
                  px-4 py-2 rounded-lg transition-colors cursor-pointer border
                  ${selectedStatus === status
                    ? 'bg-primary text-white border-primary'
                    : 'bg-white text-slate-600 hover:bg-slate-50 border-slate-200'
                  }
                `}
              >
                {status === 'all' ? 'Tümü' : 
                 status === 'alindi' ? 'Alındı' : 
                 status === 'hazirlaniyor' ? 'Hazırlanıyor' : 
                 status === 'hazir' ? 'Hazır' : 
                 status === 'teslim_edildi' ? 'Teslim Edildi' : 'İptal'}
              </button>
            ))}
          </div>
        </Card>
        
        {/* Orders Table */}
        <Card>
          <Table>
            <TableHeader>
              <TableRow>
                <TableCell header>Sipariş No</TableCell>
                <TableCell header>Masa / Müşteri</TableCell>
                <TableCell header>Kalem Sayısı</TableCell>
                <TableCell header>Toplam</TableCell>
                <TableCell header>Durum</TableCell>
                <TableCell header>Tarih</TableCell>
                <TableCell header>İşlem</TableCell>
              </TableRow>
            </TableHeader>
            <tbody>
              {filteredOrders.map((order) => (
                <TableRow key={order.id}>
                  <TableCell>#{order.id}</TableCell>
                  <TableCell>Masa {order.masa_no || '?'}</TableCell>
                  <TableCell>{order.kalem_sayisi || 0} Adet</TableCell>
                  <TableCell>{formatPrice(parseFloat(order.toplam_tutar))}</TableCell>
                  <TableCell>{getStatusBadge(order.durum)}</TableCell>
                  <TableCell>{formatDate(new Date(order.olusturma_tarihi))}</TableCell>
                  <TableCell>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => handleViewDetail(order.id)}
                    >
                      Detay
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </tbody>
          </Table>
        </Card>
      </div>
      
      {/* Order Detail Drawer */}
      <Drawer
        isOpen={selectedOrder !== null}
        onClose={() => setSelectedOrder(null)}
        title={`Sipariş #${selectedOrder?.id}`}
        position="right"
      >
        {selectedOrder && (
          <div className="p-4 space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-slate-500">Masa:</span>
                <span className="font-semibold text-slate-900">{selectedOrder.masa_no || '?'}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Durum:</span>
                {getStatusBadge(selectedOrder.durum)}
              </div>
              <div className="flex justify-between">
                <span className="text-slate-500">Tarih:</span>
                <span className="text-slate-900">{formatDate(new Date(selectedOrder.olusturma_tarihi))}</span>
              </div>
            </div>
            
            <div className="border-t border-slate-200 pt-4">
              <h3 className="font-semibold mb-3 text-slate-900">Ürünler</h3>
              <div className="space-y-2">
                {selectedOrder.kalemler?.map((item) => (
                  <div key={item.id} className="flex justify-between p-2 bg-slate-50 rounded">
                    <span className="text-slate-800">{item.yemek_ad || 'Ürün'}</span>
                    <span className="font-semibold text-slate-900">x{item.adet}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="border-t border-slate-200 pt-4">
              <div className="flex justify-between text-lg font-bold">
                <span className="text-slate-900">Toplam:</span>
                <span className="text-primary">{formatPrice(parseFloat(selectedOrder.toplam_tutar))}</span>
              </div>
            </div>
          </div>
        )}
      </Drawer>
    </AdminLayout>
  )
}
