import { useState } from 'react'
import { AdminLayout } from '../../components/layout/AdminLayout'
import { Card } from '../../components/ui/Card'
import { Badge } from '../../components/ui/Badge'
import { formatPrice } from '../../lib/utils'

// DEMO DATA
const DEMO_SALES = [
  { product: 'Tavuk Şiş', count: 45, revenue: 3825 },
  { product: 'Adana Kebap', count: 32, revenue: 3840 },
  { product: 'Lahmacun', count: 78, revenue: 1950 },
  { product: 'Mantı', count: 28, revenue: 1820 },
]

const DEMO_WASTE = [
  { item: 'Domates', amount: 2.5, unit: 'kg' },
  { item: 'Soğan', amount: 1.8, unit: 'kg' },
  { item: 'Ekmek', amount: 5, unit: 'adet' },
]

export function AdminReportsPage() {
  const [activeTab, setActiveTab] = useState<'sales' | 'preferences' | 'waste'>('sales')
  
  const maxCount = Math.max(...DEMO_SALES.map((s) => s.count))
  
  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-text">Raporlar</h1>
          <p className="text-muted">Satış, tercih ve atık analizleri</p>
        </div>
        
        {/* Tabs */}
        <div className="flex gap-2 border-b border-border">
          {[
            { id: 'sales' as const, label: 'Satışlar' },
            { id: 'preferences' as const, label: 'Tercihler' },
            { id: 'waste' as const, label: 'Atık' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`
                px-4 py-2 font-medium transition-colors border-b-2
                ${activeTab === tab.id
                  ? 'border-primary text-primary'
                  : 'border-transparent text-muted hover:text-text'
                }
              `}
            >
              {tab.label}
            </button>
          ))}
        </div>
        
        {/* Sales Tab */}
        {activeTab === 'sales' && (
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card>
                <div className="space-y-2">
                  <p className="text-sm text-muted">Toplam Satış</p>
                  <p className="text-2xl font-bold text-text">{DEMO_SALES.reduce((sum, s) => sum + s.count, 0)}</p>
                </div>
              </Card>
              <Card>
                <div className="space-y-2">
                  <p className="text-sm text-muted">Toplam Gelir</p>
                  <p className="text-2xl font-bold text-primary">
                    {formatPrice(DEMO_SALES.reduce((sum, s) => sum + s.revenue, 0))}
                  </p>
                </div>
              </Card>
              <Card>
                <div className="space-y-2">
                  <p className="text-sm text-muted">Ortalama Sipariş</p>
                  <p className="text-2xl font-bold text-text">
                    {formatPrice(DEMO_SALES.reduce((sum, s) => sum + s.revenue, 0) / DEMO_SALES.reduce((sum, s) => sum + s.count, 0))}
                  </p>
                </div>
              </Card>
            </div>
            
            <Card>
              <h3 className="text-lg font-semibold mb-4">En Çok Satan Ürünler</h3>
              <div className="space-y-3">
                {DEMO_SALES.map((sale) => (
                  <div key={sale.product} className="space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-medium text-text">{sale.product}</span>
                      <div className="flex items-center gap-4">
                        <span className="text-muted">{sale.count} adet</span>
                        <span className="font-semibold text-primary">{formatPrice(sale.revenue)}</span>
                      </div>
                    </div>
                    <div className="h-2 bg-bg rounded-full overflow-hidden">
                      <div
                        className="h-full bg-primary rounded-full transition-all"
                        style={{ width: `${(sale.count / maxCount) * 100}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        )}
        
        {/* Preferences Tab */}
        {activeTab === 'preferences' && (
          <Card>
            <h3 className="text-lg font-semibold mb-4">Müşteri Tercihleri</h3>
            <div className="space-y-4">
              <div className="p-4 bg-bg rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium">En Popüler Kategori</span>
                  <Badge variant="success">Ana Yemek</Badge>
                </div>
                <p className="text-sm text-muted">%45 tercih oranı</p>
              </div>
              <div className="p-4 bg-bg rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium">En Çok Tercih Edilen Zaman</span>
                  <Badge variant="info">12:00 - 14:00</Badge>
                </div>
                <p className="text-sm text-muted">Öğle yemeği saatleri</p>
              </div>
              <div className="p-4 bg-bg rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-medium">Ortalama Sipariş Değeri</span>
                  <Badge variant="warning">185 TL</Badge>
                </div>
                <p className="text-sm text-muted">Son 30 gün ortalaması</p>
              </div>
            </div>
          </Card>
        )}
        
        {/* Waste Tab */}
        {activeTab === 'waste' && (
          <Card>
            <h3 className="text-lg font-semibold mb-4">Atık Raporu</h3>
            <div className="space-y-3">
              {DEMO_WASTE.map((item) => (
                <div key={item.item} className="flex items-center justify-between p-3 bg-bg rounded-lg">
                  <div>
                    <span className="font-medium text-text">{item.item}</span>
                    <p className="text-sm text-muted">{item.amount} {item.unit}</p>
                  </div>
                  <Badge variant="warning">Yüksek</Badge>
                </div>
              ))}
            </div>
            <div className="mt-4 p-3 bg-danger/10 border border-danger/20 rounded-lg">
              <p className="text-sm text-danger">
                ⚠️ Atık miktarı yüksek. Stok planlaması gözden geçirilmeli.
              </p>
            </div>
          </Card>
        )}
      </div>
    </AdminLayout>
  )
}

