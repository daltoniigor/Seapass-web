import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import styled from 'styled-components'
import { 
  FaMapMarkerAlt, 
  FaShip,
  FaClock,
  FaBolt,
  FaTicketAlt,
  FaArrowLeft
} from 'react-icons/fa'

const Container = styled.div`
  min-height: 100vh;
  background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%);
  padding: 6rem 1rem;
  font-family: 'Arial', sans-serif;
`

const Header = styled.div`
  text-align: center;
  color: white;
  margin-bottom: 3rem;
  
  h1 {
    font-size: 2.5rem;
    margin-bottom: 1rem;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 1rem;
  }
  
  p {
    font-size: 1.3rem;
    opacity: 0.9;
    max-width: 700px;
    margin: 0 auto;
  }
`

const TableContainer = styled.div`
  max-width: 1100px;
  margin: 0 auto 3rem;
  overflow-x: auto;
`

const TripsTable = styled.table`
  width: 100%;
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(20px);
  border-radius: 16px;
  border-collapse: collapse;
  overflow: hidden;
  box-shadow: 0 10px 30px rgba(0,0,0,0.3);
  
  th, td {
    padding: 1.2rem 1rem;
    text-align: center;
    border-bottom: 1px solid rgba(255,255,255,0.1);
  }
  
  th {
    background: rgba(96, 165, 250, 0.3);
    color: #60a5fa;
    font-size: 1.1rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    white-space: nowrap;
  }
  
  tr:hover {
    background: rgba(96, 165, 250, 0.1);
  }
  
  .express {
    background: rgba(245, 158, 11, 0.15) !important;
  }
  
  .normal {
    background: rgba(107, 114, 128, 0.1) !important;
  }
`

const RouteCell = styled.td`
  font-size: 1.3rem;
  font-weight: 700;
  color: #60a5fa;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
  flex-wrap: wrap;
`

const PriceCell = styled.td`
  font-size: 2rem;
  font-weight: 900;
  color: #10b981;
`

const SeatsCell = styled.td<{ available: number; total: number }>`
  font-size: 1.2rem;
  font-weight: 700;
  color: ${({ available, total }) => {
    const perc = (available / total) * 100
    if (perc === 0) return '#ef4444'
    if (perc < 25) return '#f59e0b'
    return '#10b981'
  }};
`

const DurationCell = styled.td`
  font-size: 1.2rem;
  font-weight: 700;
`

const ActionCell = styled.td`
  padding: 0.8rem;
`

const ReserveButton = styled(motion.button)<{ disabled: boolean }>`
  width: 100%;
  background: ${({ disabled }) => 
    disabled 
      ? 'rgba(107, 114, 128, 0.5)' 
      : 'linear-gradient(135deg, #10b981, #059669)'};
  color: white;
  border: none;
  padding: 1rem 1.5rem;
  font-size: 1rem;
  font-weight: 700;
  border-radius: 12px;
  cursor: ${({ disabled }) => disabled ? 'not-allowed' : 'pointer'};
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 0.5rem;
`

const Legend = styled.div`
  max-width: 800px;
  margin: 0 auto 2rem;
  padding: 1.5rem;
  background: rgba(15, 23, 42, 0.9);
  border-radius: 12px;
  border: 2px solid #60a5fa;
`

const LegendTitle = styled.div`
  color: #ffff;
  font-size: 1.4rem;
  font-weight: 700;
  margin-bottom: 1rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`

const LegendItem = styled.div`
  display: flex;
  align-items: center;
  gap: 1rem;
  padding: 0.8rem 0;
  font-size: 1.1rem;
  
  span {
    width: 20px;
    height: 20px;
    border-radius: 4px;
    display: inline-block;
  }
`

const tripsData = [
  // EXPRESSO
  { origin: 'Inhambane → Maxixe', price: '250 MZN', seats: '18/60', duration: '35 min', type: 'express', available: 18 },
  { origin: 'Maxixe → Inhambane', price: '260 MZN', seats: '5/60', duration: '35 min', type: 'express', available: 5 },
  
  // NORMAL
  { origin: 'Inhambane → Maxixe', price: '150 MZN', seats: '25/100', duration: '50 min', type: 'normal', available: 25 },
  { origin: 'Maxixe → Inhambane', price: '160 MZN', seats: '0/100', duration: '50 min', type: 'normal', available: 0 },
  { origin: 'Inhambane → Maxixe', price: '140 MZN', seats: '72/90', duration: '48 min', type: 'normal', available: 72 },
  { origin: 'Maxixe → Inhambane', price: '155 MZN', seats: '12/85', duration: '52 min', type: 'normal', available: 12 },
]

export default function SelectTrip() {
  const navigate = useNavigate()

  const selectTrip = (index: number) => {
    const trip = tripsData[index]
    if (trip.available === 0) return
    
    // Salva no localStorage (simplificado)
    localStorage.setItem('selectedTrip', JSON.stringify({
      origin: trip.origin,
      price: parseInt(trip.price),
      type: trip.type
    }))
    
    navigate('/payment')
  }

  return (
    <Container>
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <Header>
          <h1>
            <FaShip size={40} />
            ESCOLHA SUA VIAGEM
          </h1>
          <p>
            <strong>🟡 EXPRESSO</strong> = 35 min (mais rápido) | 
            <strong> ⚫ NORMAL</strong> = 48-52 min (mais barato)
          </p>
        </Header>

        <TableContainer>
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <TripsTable>
              <thead>
                <tr>
                  <th>TRAJETO</th>
                  <th>PREÇO</th>
                  <th>LUGARES</th>
                  <th>TEMPO</th>
                  <th>TIPO</th>
                  <th>RESERVAR</th>
                </tr>
              </thead>
              <tbody>
                {tripsData.map((trip, index) => (
                  <tr key={index} className={trip.type}>
                    <RouteCell>
                      <FaMapMarkerAlt size={20} />
                      {trip.origin}
                    </RouteCell>
                    <PriceCell>{trip.price}</PriceCell>
                    <SeatsCell available={trip.available} total={parseInt(trip.seats.split('/')[1])}>
                      {trip.seats}
                    </SeatsCell>
                    <DurationCell>{trip.duration}</DurationCell>
                    <td>
                      {trip.type === 'express' ? (
                        <FaBolt size={24} color="#f59e0b" />
                      ) : (
                        <FaShip size={24} color="#6b7280" />
                      )}
                    </td>
                    <ActionCell>
                      <ReserveButton
                        disabled={trip.available === 0}
                        whileHover={!trip.available === 0 ? { scale: 1.05 } : {}}
                        whileTap={!trip.available === 0 ? { scale: 0.98 } : {}}
                        onClick={() => selectTrip(index)}
                      >
                        {trip.available === 0 ? (
                          <>
                            ESGOTADO
                          </>
                        ) : (
                          <>
                            <FaTicketAlt />
                            RESERVAR
                          </>
                        )}
                      </ReserveButton>
                    </ActionCell>
                  </tr>
                ))}
              </tbody>
            </TripsTable>
          </motion.div>
        </TableContainer>

        {/* <Legend>
          <LegendTitle>
            <FaClock size={24} />
            COMO LER A TABELA:
          </LegendTitle>
          <LegendItem>
            <span style={{ background: '#ffff' }}></span>
            <strong>🟡 EXPRESSO</strong> = Mais rápido (35 min)
          </LegendItem>
          <LegendItem>
            <span style={{ background: '#1f2937' }}></span>
            <strong>⚫ NORMAL</strong> = Mais barato (48-52 min)
          </LegendItem>
          <LegendItem>
            Verde = Muitos lugares | 
            Laranja = Poucos lugares | 
            Vermelho = Esgotado
          </LegendItem>
        </Legend> */}

        <div style={{ textAlign: 'center' }}>
          <motion.button
            style={{
              background: 'linear-gradient(135deg, #60a5fa, #3b82f6)',
              color: 'white',
              border: 'none',
              padding: '1rem 2rem',
              fontSize: '1.1rem',
              fontWeight: '700',
              borderRadius: '12px',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
              margin: '0 auto'
            }}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => navigate('/horarios')}
          >
            <FaArrowLeft />
            VER HORÁRIOS
          </motion.button>
        </div>
      </motion.div>
    </Container>
  )
}