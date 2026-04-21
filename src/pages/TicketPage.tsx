import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useState, useEffect } from 'react'
import styled from 'styled-components'
import { QRCodeCanvas } from "qrcode.react"
import { 
  FaTicketAlt, 
  FaMapMarkerAlt, 
  FaShip, 
  FaClock, 
  FaCheckCircle, 
  FaCalendarAlt, 
  FaUsers, 
  FaDownload, 
  FaPrint, 
  FaShareAlt,
  FaArrowLeft
} from 'react-icons/fa'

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

interface Ticket {
  id: string;
  trip: Trip;
  status: string;
  qrCode: string;
  timestamp: string;
  paymentMethod: string;
}

const TicketContainer = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #0f172a 0%, #1e293b 70%, #334155 100%);
  padding: 6rem 1rem;
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
  position: relative;
  overflow-x: hidden;
`

const TicketHeader = styled.div`
  max-width: 800px;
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

const TicketTitle = styled.h1`
  font-size: clamp(2.5rem, 6vw, 4rem);
  font-weight: 900;
  background: linear-gradient(135deg, #10b981, #059669, #047857);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  margin: 0;
`

const TicketCard = styled(motion.div)`
  max-width: 800px;
  margin: 0 auto;
  background: rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(30px);
  border: 1px solid rgba(255, 255, 255, 0.15);
  border-radius: 32px;
  padding: 3.5rem;
  color: white;
  box-shadow: 0 40px 80px rgba(0, 0, 0, 0.3);
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 4px;
    background: linear-gradient(90deg, #10b981, #60a5fa, #10b981);
  }
`

const StatusBadge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  background: linear-gradient(135deg, rgba(16, 185, 129, 0.2), rgba(5, 150, 105, 0.2));
  border: 2px solid #10b981;
  color: #10b981;
  padding: 0.8rem 1.5rem;
  border-radius: 50px;
  font-weight: 700;
  font-size: 1.1rem;
  margin-bottom: 2rem;
`

const TicketInfoGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 2rem;
  margin-bottom: 3rem;
`

const InfoCard = styled.div`
  background: rgba(255, 255, 255, 0.05);
  border: 1px solid rgba(255, 255, 255, 0.1);
  border-radius: 20px;
  padding: 2rem;
  text-align: center;
  transition: all 0.3s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.1);
    transform: translateY(-5px);
  }

  .icon {
    font-size: 2.5rem;
    margin-bottom: 1rem;
  }

  h3 {
    font-size: 1.3rem;
    font-weight: 700;
    margin-bottom: 0.5rem;
    color: #60a5fa;
  }

  p {
    margin: 0;
    opacity: 0.9;
    font-size: 1.1rem;
  }
`

const QRSection = styled.div`
  background: rgba(0, 0, 0, 0.3);
  backdrop-filter: blur(20px);
  border: 2px solid rgba(16, 185, 129, 0.4);
  border-radius: 24px;
  padding: 2.5rem;
  text-align: center;
  margin: 3rem 0;
`

const QRCodeContainer = styled.div`
  width: 200px;
  height: 200px;
  margin: 0 auto 1.5rem;
  background: white;
  border-radius: 16px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 1rem;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
`

const QRCodetext = styled.div`
  background: linear-gradient(135deg, #10b981, #059669);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  font-weight: 800;
  font-size: 1.5rem;
  margin-bottom: 1rem;
`

const ActionButtons = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
  gap: 1.5rem;
  margin-top: 3rem;
`

const ActionButton = styled(motion.button)`
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(15px);
  border: 2px solid rgba(255, 255, 255, 0.2);
  color: white;
  padding: 1.2rem 2rem;
  border-radius: 20px;
  font-weight: 700;
  font-size: 1rem;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  gap: 0.8rem;
  justify-content: center;

  &:hover {
    background: rgba(96, 165, 250, 0.2);
    border-color: #60a5fa;
    transform: translateY(-3px);
    box-shadow: 0 20px 40px rgba(96, 165, 250, 0.3);
  }
`

export default function TicketPage() {
  const navigate = useNavigate()
  const [ticket, setTicket] = useState<Ticket | null>(null)

  useEffect(() => {
    try {
      const ticketData = localStorage.getItem('ticket')
      if (ticketData) {
        setTicket(JSON.parse(ticketData))
      }
    } catch (error) {
      console.error('Erro ao carregar bilhete:', error)
    }
  }, [])

  if (!ticket?.trip) {
    return (
      <TicketContainer>
        <div style={{ 
          textAlign: 'center', 
          color: 'white', 
          padding: '6rem 2rem',
          maxWidth: '500px',
          margin: '0 auto'
        }}>
          <FaTicketAlt style={{ fontSize: '4rem', color: '#60a5fa', marginBottom: '2rem' }} />
          <h2 style={{ fontSize: '2rem', marginBottom: '1rem' }}>Nenhum bilhete encontrado</h2>
          <p style={{ opacity: 0.8, fontSize: '1.1rem' }}>
            Faça uma compra para gerar seu bilhete digital
          </p>
          <motion.button
            onClick={() => navigate('/select-trip')}
            style={{
              background: 'linear-gradient(135deg, #60a5fa, #3b82f6)',
              color: 'white',
              border: 'none',
              padding: '1rem 2rem',
              borderRadius: '20px',
              fontSize: '1.1rem',
              fontWeight: '700',
              cursor: 'pointer',
              marginTop: '2rem'
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Buscar Viagens
          </motion.button>
        </div>
      </TicketContainer>
    )
  }

  const formatDate = (timestamp: string) => {
    return new Date(timestamp).toLocaleString('pt-PT', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: `Bilhete Ferry - ${ticket!.trip.origin} → ${ticket!.trip.destination}`,
        text: `Bilhete digital válido!`,
        url: window.location.href
      })
    } else {
      navigator.clipboard.writeText(ticket!.qrCode)
      alert('Código copiado para área de transferência!')
    }
  }

  return (
    <TicketContainer>
      <TicketHeader>
        <BackButton
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate('/')}
          title="Voltar ao início"
        >
          <FaArrowLeft />
        </BackButton>
        <TicketTitle>Seu Bilhete</TicketTitle>
      </TicketHeader>

      <TicketCard
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: 'easeOut' }}
      >
        <StatusBadge>
          <FaCheckCircle />
          CONFIRMADO E PAGO
        </StatusBadge>

        <TicketInfoGrid>
          <InfoCard>
            <FaMapMarkerAlt className="icon" style={{ color: '#60a5fa' }} />
            <h3>Rota</h3>
            <p>{ticket.trip.origin} → {ticket.trip.destination}</p>
          </InfoCard>

          <InfoCard>
            <FaShip className="icon" style={{ color: '#10b981' }} />
            <h3>Detalhes</h3>
            <p>
              {ticket.trip.duration} •{' '}
              <span style={{ color: ticket.trip.isExpress ? '#f59e0b' : '#6b7280' }}>
                {ticket.trip.isExpress ? '🚀 Expresso' : '🛥️ Normal'}
              </span>
            </p>
          </InfoCard>

          <InfoCard>
            <FaUsers className="icon" style={{ color: '#8b5cf6' }} />
            <h3>Lugares</h3>
            <p>{ticket.trip.availableSeats}/{ticket.trip.totalSeats}</p>
          </InfoCard>

          <InfoCard>
            <FaCalendarAlt className="icon" style={{ color: '#f59e0b' }} />
            <h3>Emissão</h3>
            <p>{formatDate(ticket.timestamp)}</p>
          </InfoCard>
        </TicketInfoGrid>

        <QRSection>
          <QRCodetext>QR Code Digital</QRCodetext>
          <QRCodeContainer>
            <QRCodeCanvas
              value={ticket.qrCode}
              size={180}
              bgColor="transparent"
              fgColor="#0f172a"
              level="H"
            />
          </QRCodeContainer>
          <p style={{ margin: 0, opacity: 0.9, fontSize: '1rem' }}>
            Código: <strong>{ticket.qrCode}</strong>
          </p>
          <p style={{ margin: '0.5rem 0 0 0', opacity: 0.7, fontSize: '0.9rem' }}>
            Método: {ticket.paymentMethod === 'EMOLA' ? '💳 Emola' : '📱 M-Pesa'}
          </p>
        </QRSection>

        <ActionButtons>
          <ActionButton
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleShare}
          >
            <FaShareAlt />
            Compartilhar
          </ActionButton>
          <ActionButton
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <FaDownload />
            Download PDF
          </ActionButton>
          <ActionButton
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <FaPrint />
            Imprimir
          </ActionButton>
        </ActionButtons>

        <div style={{ 
          textAlign: 'center', 
          marginTop: '3rem', 
          paddingTop: '2rem',
          borderTop: '1px solid rgba(255,255,255,0.1)',
          opacity: 0.7,
          fontSize: '0.9rem'
        }}>
          <p>✅ Bilhete digital válido por 30 dias</p>
          <p>Apresente este QR Code no embarque</p>
        </div>
      </TicketCard>
    </TicketContainer>
  )
}