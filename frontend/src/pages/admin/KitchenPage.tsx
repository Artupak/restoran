import { useState, useEffect } from 'react'
import { KitchenLayout } from '../../components/layout/KitchenLayout'
import { Card } from '../../components/ui/Card'
import { Badge } from '../../components/ui/Badge'
import { Button } from '../../components/ui/Button'
import { getSiparisler, siparisDurumGuncelle, ApiSiparis } from '../../lib/api'

export function KitchenPage() {
  const [orders, setOrders] = useState<ApiSiparis[]>([])
  
  useEffect(() => {
    // Backend'de alindi ve hazirlaniyor olanlari ayiklamak icin
    const fetchOrders = () => {
      getSiparisler()
        .then(res => {
          // Normalde backend'e ?durum=alindi seklinde filtre yollanabilir
          // Biz burada client'ta sadece mutfakta olmasi gerekenleri (alindi, hazirlaniyor, hazir) gosterelim
          const activeOrders = res.data.results.filter(
            o => ['alindi', 'hazirlaniyor', 'hazir'].includes(o.durum)
          )
          setOrders(activeOrders)
        })
        .catch(console.error)
    }
    
    fetchOrders()
    const interval = setInterval(fetchOrders, 10000) // 10 second polling
    return () => clearInterval(interval)
  }, [])
  
  const updateStatus = async (orderId: number, newStatus: string) => {
    try {
      await siparisDurumGuncelle(orderId, newStatus)
      // Local optimistic update
      setOrders((prev) =>
        prev.map((order) =>
          order.id === orderId ? { ...order, durum: newStatus } : order
        )
      )
    } catch (e) {
      console.error(e)
      alert("Durum güncellenirken hata oluştu.")
    }
  }
  
  const getOrdersByStatus = (status: string) => {
    return orders.filter((order) => order.durum === status)
  }
  
  const OrderCard = ({ order }: { order: ApiSiparis }) => {
    const timeDiffMinutes = Math.floor((new Date().getTime() - new Date(order.olusturma_tarihi).getTime()) / 60000)
    
    return (
      <Card className="bg-dark-surface border-dark-border">
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-dark-text text-lg">#{order.id}</h3>
              <p className="text-sm text-muted">Masa {order.masa_no || '?'}</p>
            </div>
            <Badge
              variant={order.durum === 'hazir' ? 'success' : order.durum === 'hazirlaniyor' ? 'warning' : 'info'}
            >
              {order.durum === 'alindi' ? 'Yeni' : order.durum === 'hazirlaniyor' ? 'Hazırlanıyor' : 'Hazır'}
            </Badge>
          </div>
          
          <div className="space-y-1 border-t border-dark-border pt-2">
            {order.kalemler?.map((item) => (
              <div key={item.id} className="flex justify-between text-sm">
                <span className="text-dark-text">{item.yemek_ad}</span>
                <span className="text-muted">x{item.adet}</span>
              </div>
            ))}
            {!order.kalemler && <p className="text-muted text-sm text-center">Detay yükleniyor...</p>}
          </div>
          
          <div className="flex items-center justify-between pt-2 border-t border-dark-border">
            <span className="text-sm text-muted">{timeDiffMinutes} dk önce</span>
          </div>
          
          <div className="flex gap-2 pt-2">
            {order.durum === 'alindi' && (
              <Button
                size="sm"
                className="flex-1"
                onClick={() => updateStatus(order.id, 'hazirlaniyor')}
              >
                Başlat
              </Button>
            )}
            {order.durum === 'hazirlaniyor' && (
              <Button
                size="sm"
                variant="secondary"
                className="flex-1"
                onClick={() => updateStatus(order.id, 'hazir')}
              >
                Hazır
              </Button>
            )}
            {order.durum === 'hazir' && (
              <Button
                size="sm"
                variant="outline"
                className="flex-1 text-slate-300 pointer-events-none"
              >
                Bekliyor...
              </Button>
            )}
          </div>
        </div>
      </Card>
    )
  }
  
  return (
    <KitchenLayout>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* New Orders */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-dark-text">Yeni Siparişler</h2>
            <Badge variant="info">{getOrdersByStatus('alindi').length}</Badge>
          </div>
          <div className="space-y-3">
            {getOrdersByStatus('alindi').map((order) => (
              <OrderCard key={order.id} order={order} />
            ))}
            {getOrdersByStatus('alindi').length === 0 && (
              <div className="p-8 text-center text-muted border border-dark-border rounded-lg">
                Yeni sipariş yok
              </div>
            )}
          </div>
        </div>
        
        {/* Preparing */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-dark-text">Hazırlanıyor</h2>
            <Badge variant="warning">{getOrdersByStatus('hazirlaniyor').length}</Badge>
          </div>
          <div className="space-y-3">
            {getOrdersByStatus('hazirlaniyor').map((order) => (
              <OrderCard key={order.id} order={order} />
            ))}
            {getOrdersByStatus('hazirlaniyor').length === 0 && (
              <div className="p-8 text-center text-muted border border-dark-border rounded-lg">
                Hazırlanan sipariş yok
              </div>
            )}
          </div>
        </div>
        
        {/* Ready */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-dark-text">Hazır</h2>
            <Badge variant="success">{getOrdersByStatus('hazir').length}</Badge>
          </div>
          <div className="space-y-3">
            {getOrdersByStatus('hazir').map((order) => (
              <OrderCard key={order.id} order={order} />
            ))}
            {getOrdersByStatus('hazir').length === 0 && (
              <div className="p-8 text-center text-muted border border-dark-border rounded-lg">
                Hazır sipariş yok
              </div>
            )}
          </div>
        </div>
      </div>
    </KitchenLayout>
  )
}
