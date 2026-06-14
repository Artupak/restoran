import { useState, useEffect } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { CustomerLayout } from '../../components/layout/CustomerLayout'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { Stepper } from '../../components/ui/Stepper'
import { Badge } from '../../components/ui/Badge'
import { formatDate } from '../../lib/utils'
import { getSiparis, ApiSiparis } from '../../lib/api'

type StepStatus = 'current' | 'completed' | 'pending';

export function OrderPage() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const orderIdParam = searchParams.get('id')
  const orderId = orderIdParam ? parseInt(orderIdParam) : null
  
  const [order, setOrder] = useState<ApiSiparis | null>(null)
  
  useEffect(() => {
    if (!orderId) return;
    
    // Initial fetch
    getSiparis(orderId).then(res => setOrder(res.data)).catch(console.error)
    
    // Polling every 10 seconds
    const interval = setInterval(() => {
      getSiparis(orderId)
        .then(res => setOrder(res.data))
        .catch(console.error)
    }, 10000)
    
    return () => clearInterval(interval)
  }, [orderId])
  
  if (!orderId || !order) {
    return (
      <CustomerLayout>
        <div className="max-w-2xl mx-auto py-20 text-center">
          <p className="text-slate-500">Sipariş yükleniyor veya bulunamadı.</p>
        </div>
      </CustomerLayout>
    )
  }

  const steps = [
    { 
      label: 'Alındı', 
      status: (order.durum === 'alindi' ? 'current' : 'completed') as StepStatus
    },
    { 
      label: 'Hazırlanıyor', 
      status: (order.durum === 'hazirlaniyor' ? 'current' : order.durum === 'hazir' || order.durum === 'teslim_edildi' ? 'completed' : 'pending') as StepStatus
    },
    { 
      label: 'Hazır', 
      status: (order.durum === 'hazir' ? 'current' : order.durum === 'teslim_edildi' ? 'completed' : 'pending') as StepStatus
    },
  ]
  
  const statusMessages: Record<string, string> = {
    alindi: 'Siparişiniz alındı ve mutfağa iletildi.',
    hazirlaniyor: 'Siparişiniz mutfakta hazırlanıyor.',
    hazir: 'Siparişiniz hazır! Lütfen gelip alabilirsiniz.',
    teslim_edildi: 'Siparişiniz teslim edildi. Afiyet olsun!',
    iptal: 'Siparişiniz iptal edildi.'
  }
  
  return (
    <CustomerLayout>
      <div className="max-w-2xl mx-auto space-y-6 py-6">
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-bold text-slate-900">Sipariş Durumu</h1>
          <p className="text-slate-500">Siparişinizin güncel durumunu takip edin</p>
        </div>
        
        {/* Stepper */}
        <Card>
          <Stepper steps={steps} />
        </Card>
        
        {/* Status Card */}
        <Card>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold text-slate-900">Sipariş #{order.id}</h3>
                <p className="text-sm text-slate-500">{formatDate(new Date(order.olusturma_tarihi))}</p>
              </div>
              <Badge
                variant={
                  order.durum === 'hazir' ? 'success' : order.durum === 'hazirlaniyor' ? 'warning' : order.durum === 'iptal' ? 'danger' : 'info'
                }
              >
                {order.durum_display}
              </Badge>
            </div>
            <div className="p-4 bg-slate-50 rounded-lg">
              <p className="text-slate-800">{statusMessages[order.durum]}</p>
            </div>
          </div>
        </Card>
        
        {/* Actions */}
        <div className="flex gap-4">
          <Button onClick={() => navigate('/receipt')} className="w-full">
            Yeni Sipariş Ver
          </Button>
        </div>
      </div>
    </CustomerLayout>
  )
}
