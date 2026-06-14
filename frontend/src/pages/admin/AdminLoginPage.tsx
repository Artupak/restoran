import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '../../components/ui/Button'
import { Input } from '../../components/ui/Input'
import { Card } from '../../components/ui/Card'

export function AdminLoginPage() {
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  
  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()
    // UI only - no actual auth
    navigate('/admin/dashboard')
  }
  
  return (
    <div className="min-h-screen bg-bg flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <div className="space-y-6">
          <div className="text-center">
            <div className="w-16 h-16 bg-primary rounded-lg flex items-center justify-center text-white font-bold text-2xl mx-auto mb-4">
              R
            </div>
            <h1 className="text-2xl font-bold text-text">Admin Girişi</h1>
            <p className="text-muted mt-2">Yönetim paneline erişim</p>
          </div>
          
          <form onSubmit={handleLogin} className="space-y-4">
            <Input
              label="E-posta"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@restoran.com"
              required
            />
            <Input
              label="Şifre"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              required
            />
            <Button type="submit" className="w-full" size="lg">
              Giriş Yap
            </Button>
          </form>
          
          <div className="p-3 bg-warning/10 border border-warning/20 rounded-lg">
            <p className="text-sm text-warning text-center">
              ⚠️ Demo ekranı — doğrulama backend ile yapılır.
            </p>
          </div>
        </div>
      </Card>
    </div>
  )
}

