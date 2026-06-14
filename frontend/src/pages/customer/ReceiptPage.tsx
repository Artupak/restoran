import { useNavigate } from 'react-router-dom'
import { CustomerLayout } from '../../components/layout/CustomerLayout'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { formatPrice, formatDate } from '../../lib/utils'

// DEMO DATA
const DEMO_ORDER = {
  id: '12345',
  items: [
    { name: 'Tavuk Şiş', quantity: 2, price: 85 },
    { name: 'Lahmacun', quantity: 1, price: 25 },
  ],
  subtotal: 195,
  serviceFee: 5,
  total: 200,
  createdAt: new Date(),
}

export function ReceiptPage() {
  const navigate = useNavigate()
  
  return (
    <CustomerLayout>
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="text-center space-y-2">
          <h1 className="text-3xl font-bold text-text">Fiş</h1>
          <p className="text-muted">Sipariş özetiniz</p>
        </div>
        
        <Card>
          <div className="space-y-6">
            {/* Header */}
            <div className="text-center border-b border-border pb-4">
              <div className="w-16 h-16 bg-primary rounded-lg flex items-center justify-center text-white font-bold text-2xl mx-auto mb-3">
                R
              </div>
              <h2 className="text-xl font-bold text-text">RestoranAI</h2>
              <p className="text-sm text-muted mt-1">AI Destekli Restoran Otomasyonu</p>
            </div>
            
            {/* Order Info */}
            <div className="space-y-2 border-b border-border pb-4">
              <div className="flex justify-between text-sm">
                <span className="text-muted">Sipariş No:</span>
                <span className="font-semibold text-text">#{DEMO_ORDER.id}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted">Tarih:</span>
                <span className="text-text">{formatDate(DEMO_ORDER.createdAt)}</span>
              </div>
            </div>
            
            {/* Items */}
            <div className="space-y-3 border-b border-border pb-4">
              {DEMO_ORDER.items.map((item, index) => (
                <div key={index} className="flex justify-between">
                  <div>
                    <span className="font-medium text-text">{item.name}</span>
                    <span className="text-muted ml-2">x{item.quantity}</span>
                  </div>
                  <span className="text-text">{formatPrice(item.price * item.quantity)}</span>
                </div>
              ))}
            </div>
            
            {/* Totals */}
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-muted">Ara Toplam</span>
                <span className="text-text">{formatPrice(DEMO_ORDER.subtotal)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted">Servis Ücreti</span>
                <span className="text-text">{formatPrice(DEMO_ORDER.serviceFee)}</span>
              </div>
              <div className="flex justify-between text-lg font-bold pt-2 border-t border-border">
                <span className="text-text">Toplam</span>
                <span className="text-primary">{formatPrice(DEMO_ORDER.total)}</span>
              </div>
            </div>
            
            {/* KVKK Notice */}
            <div className="pt-4 border-t border-border">
              <p className="text-xs text-muted text-center">
                Bu fiş, 6698 sayılı KVKK kapsamında saklanmaktadır.
              </p>
            </div>
          </div>
        </Card>
        
        {/* Actions */}
        <div className="flex gap-4">
          <Button
            variant="outline"
            disabled
            className="flex-1"
            title="Backend entegrasyonu ile aktif olacak"
          >
            PDF İndir
          </Button>
          <Button
            variant="outline"
            onClick={() => {
              // Voice readout - UI only
              alert('Sesli okuma özelliği backend entegrasyonu ile aktif olacak.')
            }}
            className="flex-1"
          >
            Sesli Okut
          </Button>
        </div>
        
        <div className="text-center">
          <Button variant="ghost" onClick={() => navigate('/kiosk')}>
            Ana Sayfaya Dön
          </Button>
        </div>
      </div>
    </CustomerLayout>
  )
}

