import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { CustomerLayout } from '../../components/layout/CustomerLayout'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { EmptyState } from '../../components/ui/EmptyState'
import { useToast } from '../../components/ui/Toast'
import { useCart } from '../../context/CartContext'
import { formatPrice } from '../../lib/utils'
import { siparisOlustur } from '../../lib/api'

export function CartPage() {
  const navigate = useNavigate()
  const { toasts, showToast, removeToast, ToastContainer } = useToast()
  const { items, cikar, adetGuncelle, toplamTutar, toplamAdet, temizle } = useCart()
  const [notes, setNotes] = useState('')
  const [isSubmitting, setIsSubmitting] = useState(false)
  
  const SERVICE_FEE = 5
  const total = toplamTutar + SERVICE_FEE
  
  const updateQuantity = (yemekId: number, delta: number) => {
    const item = items.find(i => i.yemek.id === yemekId)
    if (item) {
      adetGuncelle(yemekId, item.adet + delta)
    }
  }
  
  const removeItem = (yemekId: number) => {
    cikar(yemekId)
    showToast('Ürün sepetten çıkarıldı', 'info')
  }
  
  const handleCheckout = async () => {
    if (items.length === 0) {
      showToast('Sepetiniz boş', 'error')
      return
    }
    
    setIsSubmitting(true)
    try {
      // Simdilik masa_no 1 olarak sabitliyoruz. Kiosk uygulamasinda degisebilir.
      const response = await siparisOlustur({
        masa_no: 1,
        notlar: notes,
        kalemler: items.map(item => ({
          yemek_id: item.yemek.id,
          adet: item.adet,
          notlar: item.notlar
        }))
      })
      
      showToast('Siparişiniz başarıyla alındı!', 'success')
      temizle()
      // Siparis ID ile Order sayfasina gidelim
      navigate(`/order?id=${response.data.id}`)
    } catch (error) {
      showToast('Sipariş oluşturulurken bir hata oluştu', 'error')
    } finally {
      setIsSubmitting(false)
    }
  }
  
  if (items.length === 0) {
    return (
      <CustomerLayout cartCount={0}>
        <EmptyState
          title="Sepetiniz boş"
          description="Menüden ürün ekleyerek sipariş vermeye başlayın"
          action={{ label: 'Menüyü Gör', onClick: () => navigate('/menu') }}
        />
      </CustomerLayout>
    )
  }
  
  return (
    <CustomerLayout cartCount={toplamAdet}>
      <div className="container-standard max-w-4xl space-y-8 py-6">
        <div>
          <h1 className="text-4xl font-bold text-slate-900 mb-2">Sepetim</h1>
          <p className="text-slate-600">Siparişinizi gözden geçirin</p>
        </div>
        
        {/* Cart Items */}
        <div className="space-y-4">
          {items.map((item) => (
            <Card key={item.yemek.id} className="hover-lift">
              <div className="flex items-start gap-6">
                <div className="w-24 h-24 bg-gradient-to-br from-blue-500/20 via-primary/20 to-green-500/20 rounded-xl flex items-center justify-center flex-shrink-0 overflow-hidden">
                  <span className="text-4xl">🍽️</span>
                </div>
                <div className="flex-1">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1">
                      <h3 className="font-bold text-xl text-slate-900 mb-1">{item.yemek.ad}</h3>
                      <p className="text-sm text-slate-600">{item.yemek.kategori_ad}</p>
                    </div>
                    <button
                      onClick={() => removeItem(item.yemek.id)}
                      className="w-8 h-8 rounded-lg flex items-center justify-center text-slate-400 hover:text-red-600 hover:bg-red-50 transition-colors flex-shrink-0"
                      aria-label="Kaldır"
                    >
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  </div>
                  <div className="flex items-center justify-between pt-3 border-t border-slate-100">
                    <div className="flex items-center gap-4">
                      <button
                        onClick={() => updateQuantity(item.yemek.id, -1)}
                        className="w-10 h-10 rounded-xl border-2 border-slate-200 flex items-center justify-center hover:bg-slate-50 hover:border-primary transition-colors font-semibold text-slate-700"
                      >
                        −
                      </button>
                      <span className="text-xl font-bold text-slate-900 w-12 text-center">
                        {item.adet}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.yemek.id, 1)}
                        className="w-10 h-10 rounded-xl border-2 border-slate-200 flex items-center justify-center hover:bg-slate-50 hover:border-primary transition-colors font-semibold text-slate-700"
                      >
                        +
                      </button>
                    </div>
                    <span className="text-2xl font-bold text-primary">
                      {formatPrice(parseFloat(item.yemek.fiyat) * item.adet)}
                    </span>
                  </div>
                </div>
              </div>
            </Card>
          ))}
        </div>
        
        {/* Notes */}
        <Card>
          <label className="text-sm font-semibold text-slate-900 mb-3 block">
            Genel Sipariş Notu (Opsiyonel)
          </label>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="Örn: Az acılı olsun, yanında ekstra salata..."
            className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-white text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-primary resize-none transition-all"
            rows={3}
          />
        </Card>
        
        {/* Summary - Sticky */}
        <div className="sticky bottom-0 bg-white border-t-2 border-slate-200 p-6 rounded-t-2xl shadow-2xl backdrop-blur-sm">
          <Card className="border-0 shadow-none bg-gradient-to-br from-slate-50 to-white">
            <div className="space-y-4">
              <div className="flex justify-between text-slate-600">
                <span>Ara Toplam</span>
                <span className="font-medium">{formatPrice(toplamTutar)}</span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>Servis Ücreti</span>
                <span className="font-medium">{formatPrice(SERVICE_FEE)}</span>
              </div>
              <div className="border-t-2 border-slate-200 pt-4 flex justify-between">
                <span className="text-xl font-bold text-slate-900">Toplam</span>
                <span className="text-2xl font-bold text-primary">{formatPrice(total)}</span>
              </div>
              <Button 
                size="lg" 
                className="w-full mt-2" 
                onClick={handleCheckout}
                disabled={isSubmitting}
              >
                {isSubmitting ? 'Onaylanıyor...' : 'Siparişi Onayla'}
              </Button>
            </div>
          </Card>
        </div>
      </div>
      
      <ToastContainer toasts={toasts} onRemove={removeToast} />
    </CustomerLayout>
  )
}
