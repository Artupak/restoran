import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { CustomerLayout } from '../../components/layout/CustomerLayout'
import { Button } from '../../components/ui/Button'
import { Card } from '../../components/ui/Card'
import { Input } from '../../components/ui/Input'
import { useToast } from '../../components/ui/Toast'
import { Product } from '../../contracts/types'
import { formatPrice } from '../../lib/utils'

// DEMO DATA
const DEMO_COMMANDS = [
  'iki tane tavuk şiş',
  'bir adet lahmacun',
  'sepete git',
  'menüye git',
  'sipariş ver',
]

const DEMO_VOICE_RESULTS: Product[] = [
  {
    id: 'p1',
    name: 'Tavuk Şiş',
    description: 'Özel baharatlarla marine edilmiş tavuk şiş',
    price: 85,
    category: 'Ana Yemek',
    tags: ['Popüler'],
    available: true,
  },
  {
    id: 'p2',
    name: 'Lahmacun',
    description: 'İnce hamur üzerine özel karışım',
    price: 25,
    category: 'Fast Food',
    tags: ['Hızlı'],
    available: true,
  },
]

type VoiceState = 'idle' | 'listening' | 'processing'

export function VoicePage() {
  const navigate = useNavigate()
  const { toasts, showToast, removeToast, ToastContainer } = useToast()
  const [voiceState, setVoiceState] = useState<VoiceState>('idle')
  const [transcript, setTranscript] = useState('')
  const [demoInput, setDemoInput] = useState('')
  const [results, setResults] = useState<Product[]>([])
  
  const handleStartListening = () => {
    setVoiceState('listening')
    setTranscript('Dinleniyor...')
    
    // Simulate listening
    setTimeout(() => {
      setVoiceState('processing')
      setTranscript('İşleniyor...')
      
      // Simulate processing
      setTimeout(() => {
        const sampleText = 'iki tane tavuk şiş'
        setTranscript(sampleText)
        setResults(DEMO_VOICE_RESULTS)
        setVoiceState('idle')
        showToast('Sipariş anlaşıldı!', 'success')
      }, 1500)
    }, 2000)
  }
  
  const handleDemoCommand = () => {
    if (!demoInput.trim()) return
    
    setTranscript(demoInput)
    setVoiceState('processing')
    
    setTimeout(() => {
      setResults(DEMO_VOICE_RESULTS)
      setVoiceState('idle')
      showToast('Sipariş anlaşıldı!', 'success')
    }, 1000)
  }
  
  const handleAddToCart = (product: Product) => {
    showToast(`${product.name} sepete eklendi`, 'success')
    // Navigate to cart after a delay
    setTimeout(() => navigate('/cart'), 500)
  }
  
  const getMicButtonColor = () => {
    switch (voiceState) {
      case 'listening':
        return 'bg-accent animate-pulse'
      case 'processing':
        return 'bg-warning'
      default:
        return 'bg-primary'
    }
  }
  
  return (
    <CustomerLayout>
      <div className="max-w-2xl mx-auto space-y-8">
        <div className="text-center space-y-4">
          <h1 className="text-3xl font-bold text-text">Sesli Sipariş</h1>
          <p className="text-muted">
            Mikrofon butonuna basarak siparişinizi söyleyin veya aşağıdaki alana yazın
          </p>
        </div>
        
        {/* Mic Button */}
        <div className="flex justify-center">
          <button
            onClick={handleStartListening}
            disabled={voiceState !== 'idle'}
            className={`
              w-32 h-32 rounded-full flex items-center justify-center text-white text-4xl
              transition-all duration-300
              ${getMicButtonColor()}
              ${voiceState === 'idle' ? 'hover:scale-110 cursor-pointer' : 'cursor-not-allowed'}
              focus:outline-none focus:ring-4 focus:ring-primary/50
            `}
            aria-label="Mikrofon"
          >
            {voiceState === 'listening' ? '🎤' : voiceState === 'processing' ? '⏳' : '🎙️'}
          </button>
        </div>
        
        {/* Transcript */}
        <Card>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium text-text mb-2 block">
                Tanınan Metin
              </label>
              <div className="p-4 bg-bg rounded-lg min-h-[100px] border border-border">
                {transcript || (
                  <span className="text-muted italic">Henüz ses kaydı yok...</span>
                )}
              </div>
            </div>
            
            {/* Demo Input */}
            <div>
              <label className="text-sm font-medium text-text mb-2 block">
                Demo: Komut Girin
              </label>
              <div className="flex gap-2">
                <Input
                  placeholder="Örn: iki tane tavuk şiş"
                  value={demoInput}
                  onChange={(e) => setDemoInput(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleDemoCommand()}
                />
                <Button onClick={handleDemoCommand}>Gönder</Button>
              </div>
            </div>
            
            {/* Command Examples */}
            <div>
              <p className="text-sm font-medium text-text mb-2">Örnek Komutlar:</p>
              <div className="flex flex-wrap gap-2">
                {DEMO_COMMANDS.map((cmd) => (
                  <button
                    key={cmd}
                    onClick={() => {
                      setDemoInput(cmd)
                      handleDemoCommand()
                    }}
                    className="px-3 py-1.5 text-sm bg-bg hover:bg-surface rounded-lg border border-border transition-colors"
                  >
                    "{cmd}"
                  </button>
                ))}
              </div>
            </div>
          </div>
        </Card>
        
        {/* Results */}
        {results.length > 0 && (
          <div className="space-y-4">
            <h2 className="text-xl font-semibold text-text">Anlaşılan Siparişler</h2>
            <div className="space-y-3">
              {results.map((product) => (
                <Card key={product.id}>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 bg-gradient-to-br from-primary/20 to-accent/20 rounded-lg flex items-center justify-center">
                        <span className="text-2xl">🍽️</span>
                      </div>
                      <div>
                        <h3 className="font-semibold text-text">{product.name}</h3>
                        <p className="text-sm text-muted">{product.description}</p>
                        <p className="text-lg font-bold text-primary mt-1">
                          {formatPrice(product.price)}
                        </p>
                      </div>
                    </div>
                    <Button onClick={() => handleAddToCart(product)}>
                      Sepete Ekle
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
            <div className="flex gap-2">
              <Button variant="outline" onClick={() => navigate('/menu')} className="flex-1">
                Menüye Git
              </Button>
              <Button onClick={() => navigate('/cart')} className="flex-1">
                Sepete Git
              </Button>
            </div>
          </div>
        )}
      </div>
      
      <ToastContainer toasts={toasts} onRemove={removeToast} />
    </CustomerLayout>
  )
}

