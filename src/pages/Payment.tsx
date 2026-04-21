import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'
import styled from 'styled-components'
import { 
  FaCreditCard, 
  FaLock, 
  FaMobileAlt, 
  FaCheckCircle, 
  FaSpinner, 
  FaArrowLeft,
  FaReceipt,
  FaMapMarkerAlt,
  FaShip,
  FaClock,
  FaUsers
} from 'react-icons/fa'

// ✅ TIPAGEM CORRETA
interface Trip {
  id: string;
  origin: string;
  destination: string;
  price: number;
  totalSeats: number;
  availableSeats: number;
  duration: string;
  isExpress: boolean;
}

interface FormData {
  emolaNumber: string;
  mpesaNumber: string;
  name: string;
}

interface FormErrors {
  emolaNumber?: string;
  mpesaNumber?: string;
  name?: string;
}

const PaymentContainer = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #0f172a 0%, #1e293b 70%, #334155 100%);
  padding: 6rem 1rem;
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
  position: relative;
  overflow-x: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 1px;
    background: linear-gradient(90deg, transparent, #60a5fa, transparent);
  }
`

const PaymentHeader = styled.div`
  max-width: 1200px;
  margin: 0 auto 3rem;
  text-align: center;
  color: white;
  position: relative;
`

const BackButton = styled(motion.button)`
  position: absolute;
  left: 0;
  top: 50%;
  transform: translateY(-50%);
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  color: white;
  padding: 0.8rem;
  border-radius: 50%;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 1.2rem;
  transition: all 0.3s ease;

  &:hover {
    background: rgba(96, 165, 250, 0.2);
    border-color: #60a5fa;
    transform: translateY(-50%) translateX(-2px);
  }
`

const PaymentTitle = styled.h1`
  font-size: clamp(2.2rem, 5vw, 3.2rem);
  font-weight: 800;
  background: linear-gradient(135deg, #60a5fa, #3b82f6, #1d4ed8);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  margin: 0;
`

const PaymentContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 1fr 400px;
  gap: 4rem;
  align-items: start;

  @media (max-width: 1024px) {
    grid-template-columns: 1fr;
    gap: 3rem;
  }
`

const TripSummary = styled(motion.div)`
  background: rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(25px);
  border: 1px solid rgba(255, 255, 255, 0.15);
  border-radius: 24px;
  padding: 2.5rem;
  color: white;
`

const SummaryHeader = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  margin-bottom: 2rem;
  padding-bottom: 1.5rem;
  border-bottom: 1px solid rgba(255, 255, 255, 0.1);
`

const PaymentForm = styled(motion.div)`
  background: rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(25px);
  border: 1px solid rgba(255, 255, 255, 0.15);
  border-radius: 24px;
  padding: 2.5rem;
  color: white;
`

const FormSection = styled.div`
  margin-bottom: 2rem;

  &:last-child {
    margin-bottom: 0;
  }

  h3 {
    font-size: 1.3rem;
    font-weight: 700;
    margin-bottom: 1.5rem;
    display: flex;
    align-items: center;
    gap: 0.8rem;
    color: #60a5fa;
  }
`

const InputGroup = styled.div`
  margin-bottom: 1.5rem;

  label {
    display: block;
    margin-bottom: 0.5rem;
    font-weight: 600;
    font-size: 0.95rem;
    color: rgba(255, 255, 255, 0.9);
  }

  input {
    width: 100%;
    padding: 1rem 1.2rem;
    background: rgba(255, 255, 255, 0.1);
    border: 1px solid rgba(255, 255, 255, 0.2);
    border-radius: 12px;
    color: white;
    font-size: 1rem;
    transition: all 0.3s ease;

    &::placeholder {
      color: rgba(255, 255, 255, 0.6);
    }

    &:focus {
      outline: none;
      border-color: #60a5fa;
      box-shadow: 0 0 0 3px rgba(96, 165, 250, 0.1);
      background: rgba(255, 255, 255, 0.15);
    }
  }
`

const ErrorMessage = styled.span`
  color: #ef4444;
  font-size: 0.85rem;
  margin-top: 0.3rem;
  display: block;
`

const PaymentMethodToggle = styled.div`
  display: flex;
  gap: 1rem;
  margin-bottom: 1.5rem;
`

const PaymentMethodButton = styled(motion.button)<{ active: boolean }>`
  flex: 1;
  padding: 1rem 1.5rem;
  background: ${({ active }) => active ? 'rgba(96, 165, 250, 0.2)' : 'rgba(255, 255, 255, 0.08)'};
  border: 2px solid ${({ active }) => active ? '#60a5fa' : 'rgba(255, 255, 255, 0.2)'};
  border-radius: 16px;
  color: ${({ active }) => active ? '#60a5fa' : 'white'};
  font-weight: 600;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 0.8rem;

  &:hover {
    border-color: #60a5fa;
    background: rgba(96, 165, 250, 0.15);
  }
`

const PayButton = styled(motion.button)<{ loading: boolean }>`
  width: 100%;
  background: linear-gradient(135deg, #10b981, #059669);
  color: white;
  border: none;
  padding: 1.5rem;
  font-size: 1.3rem;
  font-weight: 800;
  border-radius: 20px;
  cursor: ${({ loading }) => loading ? 'not-allowed' : 'pointer'};
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 1rem;
  box-shadow: 0 20px 45px rgba(16, 185, 129, 0.4);
  transition: all 0.3s ease;
  margin-top: 1rem;

  &:hover:not(:disabled) {
    transform: translateY(-3px);
    box-shadow: 0 30px 60px rgba(16, 185, 129, 0.6);
  }

  &:disabled {
    background: #6b7280;
    box-shadow: 0 10px 25px rgba(107, 114, 128, 0.3);
  }
`

const TotalPrice = styled.div`
  background: linear-gradient(135deg, rgba(16, 185, 129, 0.2), rgba(5, 150, 105, 0.2));
  backdrop-filter: blur(20px);
  border: 1px solid rgba(16, 185, 129, 0.3);
  border-radius: 20px;
  padding: 2rem;
  text-align: center;
  margin-top: 2rem;

  .amount {
    font-size: 3.5rem;
    font-weight: 900;
    background: linear-gradient(135deg, #10b981, #059669);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    margin-bottom: 0.5rem;
  }

  .label {
    font-size: 1.1rem;
    opacity: 0.95;
    font-weight: 600;
  }
`

const SuccessMessage = styled(motion.div)`
  background: linear-gradient(135deg, rgba(16, 185, 129, 0.2), rgba(5, 150, 105, 0.2));
  border: 2px solid #10b981;
  border-radius: 20px;
  padding: 2.5rem;
  text-align: center;
  color: #10b981;
  margin-top: 2rem;
`

export default function Payment() {
  const navigate = useNavigate()
  const [trip, setTrip] = useState<Trip | null>(null)
  const [formData, setFormData] = useState<FormData>({
    emolaNumber: '',
    mpesaNumber: '',
    name: ''
  })
  const [paymentMethod, setPaymentMethod] = useState<'EMOLA' | 'MPESA'>('EMOLA')
  const [isProcessing, setIsProcessing] = useState(false)
  const [isSuccess, setIsSuccess] = useState(false)
  const [errors, setErrors] = useState<FormErrors>({})

  useEffect(() => {
    const selectedTrip = localStorage.getItem('selectedTrip')
    if (selectedTrip) {
      setTrip(JSON.parse(selectedTrip))
    } else {
      navigate('/select-trip')
    }
  }, [navigate])

  // ✅ SEM VALIDAÇÕES REAIS - APENAS DEMO
  const validateForm = (): boolean => {
    const newErrors: FormErrors = {}
    
    if (!formData.name.trim()) {
      newErrors.name = 'Nome é obrigatório'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const pay = async () => {
    if (!validateForm() || !trip) return

    setIsProcessing(true)
    
    // Simulação de processamento
    await new Promise(resolve => setTimeout(resolve, 2500))

    const ticket = {
      id: Date.now().toString(),
      trip,
      status: 'PAID',
      qrCode: Math.random().toString(36).substring(2, 15),
      timestamp: new Date().toISOString(),
      paymentMethod
    }

    localStorage.setItem('ticket', JSON.stringify(ticket))
    setIsSuccess(true)
    setIsProcessing(false)
    
    // Redireciona após 2s
    setTimeout(() => navigate('/ticket'), 2000)
  }

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    
    // Remove erro quando usuário digita
    const currentErrors = { ...errors }
    delete currentErrors[name as keyof FormErrors]
    setErrors(currentErrors)
  }

  if (!trip) {
    return (
      <PaymentContainer>
        <div style={{ textAlign: 'center', color: 'white', padding: '4rem' }}>
          Carregando viagem...
        </div>
      </PaymentContainer>
    )
  }

  return (
    <PaymentContainer>
      <PaymentHeader>
        <BackButton
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate('/select-trip')}
          title="Voltar para viagens"
        >
          <FaArrowLeft />
        </BackButton>
        <PaymentTitle>Pagamento</PaymentTitle>
      </PaymentHeader>

      <PaymentContent>
        <TripSummary
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
        >
          <SummaryHeader>
            <FaReceipt />
            <div>
              <h3>Resumo da Viagem</h3>
              <div style={{ fontSize: '0.9rem', opacity: 0.8 }}>
                {trip.isExpress ? '🚀 Ferry Expresso' : '🛥️ Ferry Normal'}
              </div>
            </div>
          </SummaryHeader>

          <div style={{ display: 'grid', gap: '1.5rem', fontSize: '1.1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <FaMapMarkerAlt style={{ color: '#60a5fa' }} />
              <span>{trip.origin} → {trip.destination}</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <FaShip style={{ color: '#10b981' }} />
              <span>{trip.duration} • {trip.availableSeats}/{trip.totalSeats} lugares</span>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <FaClock style={{ color: '#f59e0b' }} />
              <span>Bilhete flexível - 30 dias</span>
            </div>
          </div>

          <TotalPrice>
            <div className="amount">{trip.price.toLocaleString()} MZN</div>
            <div className="label">Total a pagar</div>
          </TotalPrice>
        </TripSummary>

        <PaymentForm
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <FormSection>
            <h3><FaMobileAlt /> Método de Pagamento</h3>
            <PaymentMethodToggle>
              <PaymentMethodButton
                active={paymentMethod === 'EMOLA'}
                onClick={() => setPaymentMethod('EMOLA')}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <FaCreditCard />
                Emola
              </PaymentMethodButton>
              <PaymentMethodButton
                active={paymentMethod === 'MPESA'}
                onClick={() => setPaymentMethod('MPESA')}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <FaMobileAlt />
                M-Pesa
              </PaymentMethodButton>
            </PaymentMethodToggle>
          </FormSection>

          <AnimatePresence mode="wait">
            {paymentMethod === 'EMOLA' ? (
              <motion.div
                key="emola"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
              >
                <FormSection>
                  <h3><FaCreditCard /> Emola</h3>
                  <InputGroup>
                    <label>Número Emola</label>
                    <input
                      name="emolaNumber"
                      value={formData.emolaNumber}
                      onChange={handleInputChange}
                      placeholder="84 123 4567"
                    />
                  </InputGroup>
                </FormSection>
              </motion.div>
            ) : (
              <motion.div
                key="mpesa"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.3 }}
              >
                <FormSection>
                  <h3><FaMobileAlt /> M-Pesa</h3>
                  <InputGroup>
                    <label>Número M-Pesa</label>
                    <input
                      name="mpesaNumber"
                      value={formData.mpesaNumber}
                      onChange={handleInputChange}
                      placeholder="84 123 4567"
                    />
                  </InputGroup>
                </FormSection>
              </motion.div>
            )}
          </AnimatePresence>

          <FormSection>
            <h3><FaLock /> Segurança</h3>
            <p style={{ opacity: 0.8, fontSize: '0.95rem', lineHeight: 1.5 }}>
              🔒 Pagamento 100% seguro com criptografia SSL
              <br />
              🛡️ Verificado por Emola & M-Pesa Secure
            </p>
          </FormSection>

          <FormSection>
            <h3><FaUsers /> Titular</h3>
            <InputGroup>
              <label>Nome Completo</label>
              <input
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="João Silva"
              />
              {errors.name && <ErrorMessage>{errors.name}</ErrorMessage>}
            </InputGroup>
          </FormSection>

          <PayButton
            onClick={pay}
            disabled={isProcessing}
            whileHover={!isProcessing ? { scale: 1.02 } : {}}
            whileTap={!isProcessing ? { scale: 0.98 } : {}}
            loading={isProcessing}
          >
            {isProcessing ? (
              <>
                <FaSpinner className="spin" />
                Processando pagamento...
              </>
            ) : (
              <>
                <FaCheckCircle />
                Confirmar Pagamento {trip.price.toLocaleString()} MZN
              </>
            )}
          </PayButton>

          <AnimatePresence>
            {isSuccess && (
              <SuccessMessage
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5 }}
              >
                <FaCheckCircle style={{ fontSize: '4rem', marginBottom: '1rem' }} />
                <h3 style={{ color: 'white', marginBottom: '1rem' }}>✅ Pagamento Confirmado!</h3>
                <p style={{ color: 'white', fontSize: '1.1rem' }}>
                  Redirecionando para o seu bilhete em 2 segundos...
                </p>
              </SuccessMessage>
            )}
          </AnimatePresence>
        </PaymentForm>
      </PaymentContent>

      <style>{`
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        
        .spin {
          animation: spin 1s linear infinite;
        }
      `}</style>
    </PaymentContainer>
  )
}