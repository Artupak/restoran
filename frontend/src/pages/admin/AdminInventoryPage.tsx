import { useState, useEffect } from 'react'
import { AdminLayout } from '../../components/layout/AdminLayout'
import { Card } from '../../components/ui/Card'
import { Badge } from '../../components/ui/Badge'
import { Table, TableHeader, TableRow, TableCell } from '../../components/ui/Table'
import { Input } from '../../components/ui/Input'
import { getMalzemeler, stokGuncelle, ApiMalzeme } from '../../lib/api'

export function AdminInventoryPage() {
  const [inventory, setInventory] = useState<ApiMalzeme[]>([])
  const [loading, setLoading] = useState(true)
  
  useEffect(() => {
    getMalzemeler()
      .then(res => setInventory(res.data.results))
      .catch(console.error)
      .finally(() => setLoading(false))
  }, [])
  
  const updateStock = async (id: number, value: number) => {
    // Optimistic UI update.
    const newValue = Math.max(0, value)
    
    setInventory((items) =>
      items.map((item) =>
        item.id === id ? { ...item, miktar: newValue } : item
      )
    )

    try {
       await stokGuncelle(id, newValue)
    } catch(e) {
       console.error("Stok guuncellenemedi", e)
       // Revert optimistic update could be implemented here
    }
  }
  
  return (
    <AdminLayout>
      <div className="space-y-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Stok Yönetimi</h1>
          <p className="text-slate-600">Mevcut stok durumunu görüntüleyin ve güncelleyin</p>
        </div>
        
        <Card>
          <Table>
            <TableHeader>
              <TableRow>
                <TableCell header>Ürün Adı</TableCell>
                <TableCell header>Mevcut Stok</TableCell>
                <TableCell header>Min. Stok</TableCell>
                <TableCell header>Birim</TableCell>
                <TableCell header>Durum</TableCell>
              </TableRow>
            </TableHeader>
            <tbody>
              {loading ? (
                <TableRow>
                  <TableCell colSpan={5} className="text-center py-8">Yükleniyor...</TableCell>
                </TableRow>
              ) : inventory.map((item) => (
                <TableRow key={item.id}>
                  <TableCell className="font-medium">{item.ad}</TableCell>
                  <TableCell>
                    <Input
                      type="number"
                      value={item.miktar}
                      onChange={(e) => updateStock(item.id, parseFloat(e.target.value) || 0)}
                      className="w-24 border p-1 rounded"
                    />
                  </TableCell>
                  <TableCell>{item.min_stok}</TableCell>
                  <TableCell>{item.birim}</TableCell>
                  <TableCell>
                    {item.kritik_mi || item.miktar < item.min_stok ? (
                      <Badge variant="danger">Düşük Stok</Badge>
                    ) : (
                      <Badge variant="success">Yeterli</Badge>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </tbody>
          </Table>
        </Card>
      </div>
    </AdminLayout>
  )
}
