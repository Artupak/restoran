import { useState, useEffect, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import { CustomerLayout } from '../../components/layout/CustomerLayout'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { Badge } from '../../components/ui/Badge'
import { Input } from '../../components/ui/Input'
import { Modal } from '../../components/ui/Modal'
import { EmptyState } from '../../components/ui/EmptyState'
import { useToast } from '../../components/ui/Toast'
import { useCart } from '../../context/CartContext'
import { getYemekler, getKategoriler, ApiYemek, ApiKategori } from '../../lib/api'
import { formatPrice } from '../../lib/utils'

export function MenuPage() {
  const navigate = useNavigate()
  const { ekle, toplamAdet } = useCart()
  const { toasts, showToast, removeToast, ToastContainer } = useToast()
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('Tümü')
  const [selectedProduct, setSelectedProduct] = useState<ApiYemek | null>(null)
  const [quantity, setQuantity] = useState(1)

  const [yemekler, setYemekler] = useState<ApiYemek[]>([])
  const [kategoriler, setKategoriler] = useState<ApiKategori[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([getYemekler(), getKategoriler()])
      .then(([yRes, kRes]) => {
        setYemekler(yRes.data.results)
        setKategoriler(kRes.data.results)
      })
      .catch(() => showToast('Veriler yuklenemedi', 'error'))
      .finally(() => setLoading(false))
  }, [])

  const categoryNames = useMemo(() => {
    return ['Tümü', ...kategoriler.map(k => k.ad)]
  }, [kategoriler])

  const filteredProducts = useMemo(() => {
    return yemekler.filter((y) => {
      const matchesCategory = selectedCategory === 'Tümü' || y.kategori_ad === selectedCategory
      const matchesSearch = y.ad.toLowerCase().includes(searchQuery.toLowerCase())
      return matchesCategory && matchesSearch && y.aktif
    })
  }, [selectedCategory, searchQuery, yemekler])

  const handleAddToCart = () => {
    if (selectedProduct) {
      ekle(selectedProduct, quantity)
      showToast(`${quantity} adet ${selectedProduct.ad} sepete eklendi`, 'success')
      setSelectedProduct(null)
      setQuantity(1)
    }
  }

  if (loading) {
    return (
      <CustomerLayout>
        <div className="container-standard py-20 text-center">
          <p className="text-slate-500 text-lg">Menu yukleniyor...</p>
        </div>
      </CustomerLayout>
    )
  }

  return (
    <CustomerLayout>
      <div className="container-standard space-y-8 py-6">
        <Card className="bg-gradient-to-r from-primary/5 to-accent/5 border-primary/20">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-4xl font-bold text-slate-900 mb-2">Menu</h1>
              <p className="text-slate-600">Lezzetli yemeklerimizi kesfedin</p>
            </div>
            <div className="flex gap-2 flex-wrap items-center">
              <Badge variant="info">{yemekler.length} urun</Badge>
              {toplamAdet > 0 && (
                <Button size="sm" onClick={() => navigate('/cart')}>
                  Sepet ({toplamAdet})
                </Button>
              )}
            </div>
          </div>
        </Card>

        <Input
          placeholder="Yemek ara..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          icon={
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          }
        />

        <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
          {categoryNames.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`
                px-6 py-2.5 rounded-full whitespace-nowrap transition-all duration-200 font-medium
                ${selectedCategory === category
                  ? 'bg-primary text-white shadow-md shadow-primary/30'
                  : 'bg-white text-slate-600 hover:bg-slate-50 border border-slate-200'
                }
              `}
            >
              {category}
            </button>
          ))}
        </div>

        {filteredProducts.length === 0 ? (
          <EmptyState
            title="Urun bulunamadi"
            description="Arama kriterlerinizi degistirerek tekrar deneyin"
          />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((yemek) => (
              <Card
                key={yemek.id}
                onClick={() => setSelectedProduct(yemek)}
                className="overflow-hidden hover-lift group relative"
              >
                <div className="relative h-48 bg-gradient-to-br from-blue-500/20 via-primary/20 to-green-500/20 flex items-center justify-center overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
                  <div className="absolute bottom-4 left-4 z-10">
                    <span className="text-xs bg-white/80 backdrop-blur-sm px-2 py-1 rounded-full text-slate-700">
                      {yemek.kategori_ad}
                    </span>
                  </div>
                  <div className="absolute bottom-4 right-4 z-10">
                    <span className="text-xs bg-white/80 backdrop-blur-sm px-2 py-1 rounded-full text-slate-500">
                      {yemek.kalori} kcal | {yemek.sure} dk
                    </span>
                  </div>
                </div>
                <div className="p-6 space-y-4">
                  <div className="space-y-2">
                    <h3 className="font-bold text-xl text-slate-900">{yemek.ad}</h3>
                    {yemek.alerjenler.length > 0 && (
                      <div className="flex gap-1 flex-wrap">
                        {yemek.alerjenler.map(a => (
                          <Badge key={a.id} variant="warning">{a.ad}</Badge>
                        ))}
                      </div>
                    )}
                  </div>
                  <div className="flex items-center justify-between pt-2 border-t border-slate-100">
                    <span className="text-2xl font-bold text-primary">
                      {formatPrice(parseFloat(yemek.fiyat))}
                    </span>
                    <Button
                      size="sm"
                      onClick={(e) => {
                        e.stopPropagation()
                        ekle(yemek)
                        showToast(`${yemek.ad} sepete eklendi`, 'success')
                      }}
                    >
                      Sepete Ekle
                    </Button>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>

      <Modal
        isOpen={selectedProduct !== null}
        onClose={() => {
          setSelectedProduct(null)
          setQuantity(1)
        }}
        title={selectedProduct?.ad}
        size="md"
        footer={
          <>
            <Button variant="outline" onClick={() => setSelectedProduct(null)}>
              Iptal
            </Button>
            <Button onClick={handleAddToCart}>
              Sepete Ekle
            </Button>
          </>
        }
      >
        {selectedProduct && (
          <div className="space-y-6">
            <div className="relative h-64 bg-gradient-to-br from-blue-500/20 via-primary/20 to-green-500/20 rounded-2xl flex items-center justify-center overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-t from-black/10 to-transparent" />
              <div className="absolute bottom-4 left-4 z-10 flex gap-2">
                <span className="bg-white/90 px-3 py-1 rounded-full text-sm">{selectedProduct.kategori_ad}</span>
                <span className="bg-white/90 px-3 py-1 rounded-full text-sm">{selectedProduct.kalori} kcal</span>
                <span className="bg-white/90 px-3 py-1 rounded-full text-sm">{selectedProduct.sure} dk</span>
              </div>
            </div>
            <div className="space-y-4">
              {selectedProduct.alerjenler.length > 0 && (
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-sm text-slate-500">Alerjenler:</span>
                  {selectedProduct.alerjenler.map((a) => (
                    <Badge key={a.id} variant="warning">{a.ad}</Badge>
                  ))}
                </div>
              )}
              <Card className="bg-gradient-to-br from-slate-50 to-white">
                <div className="flex items-center justify-between">
                  <div className="space-y-3">
                    <label className="text-sm font-semibold text-slate-900">Adet</label>
                    <div className="flex items-center gap-4">
                      <button
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        className="w-10 h-10 rounded-xl border-2 border-slate-200 flex items-center justify-center hover:bg-slate-50 hover:border-primary transition-colors font-semibold text-slate-700"
                      >
                        -
                      </button>
                      <span className="text-2xl font-bold text-slate-900 w-12 text-center">{quantity}</span>
                      <button
                        onClick={() => setQuantity(quantity + 1)}
                        className="w-10 h-10 rounded-xl border-2 border-slate-200 flex items-center justify-center hover:bg-slate-50 hover:border-primary transition-colors font-semibold text-slate-700"
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-slate-500 mb-1">Toplam</p>
                    <p className="text-3xl font-bold text-primary">
                      {formatPrice(parseFloat(selectedProduct.fiyat) * quantity)}
                    </p>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        )}
      </Modal>

      <ToastContainer toasts={toasts} onRemove={removeToast} />
    </CustomerLayout>
  )
}
