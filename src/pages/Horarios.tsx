import { useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import styled from 'styled-components'
import { 
  FaShip, 
  FaClock, 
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
  }
`

const TableContainer = styled.div`
  max-width: 1000px;
  margin: 0 auto 3rem;
  overflow-x: auto;
`

const ScheduleTable = styled.table`
  width: 100%;
  background: rgba(255, 255, 255, 0.15);
  backdrop-filter: blur(20px);
  border-radius: 16px;
  border-collapse: collapse;
  overflow: hidden;
  box-shadow: 0 10px 30px rgba(0,0,0,0.3);
  
  th, td {
    padding: 1.2rem 1rem;
    text-align: left;
    border-bottom: 1px solid rgba(255,255,255,0.1);
  }
  
  th {
    background: rgba(96, 165, 250, 0.3);
    color: #60a5fa;
    font-size: 1.1rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.5px;
  }
  
  td {
    color: white;
    font-size: 1.1rem;
    font-weight: 500;
  }
  
  tr:hover {
    background: rgba(96, 165, 250, 0.1);
  }
  
  .weekend {
    background: rgba(16, 185, 129, 0.1);
  }
  
  .time {
    font-size: 1.3rem;
    font-weight: 700;
    color: #60a5fa;
  }
`

const InfoBox = styled.div`
  background: rgba(15, 23, 42, 0.9);
  border: 2px solid #60a5fa;
  border-radius: 12px;
  padding: 2rem;
  margin-bottom: 2rem;
  max-width: 800px;
  margin-left: auto;
  margin-right: auto;
`

const InfoTitle = styled.h3`
  color: #60a5fa;
  font-size: 1.4rem;
  margin-bottom: 1rem;
  display: flex;
  align-items: center;
  gap: 0.5rem;
`

const InfoList = styled.ul`
  list-style: none;
  padding: 0;
  
  li {
    padding: 0.8rem 0;
    color: white;
    font-size: 1.1rem;
    display: flex;
    align-items: flex-start;
    gap: 0.75rem;
    
    &:before {
      content: '✓';
      color: #10b981;
      font-weight: bold;
      font-size: 1.2rem;
      margin-top: 0.2rem;
    }
  }
`

const BackButton = styled(motion.button)`
  background: linear-gradient(135deg, #60a5fa, #3b82f6);
  color: white;
  border: none;
  padding: 1rem 2rem;
  font-size: 1.1rem;
  font-weight: 600;
  border-radius: 12px;
  cursor: pointer;
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin: 0 auto;
  box-shadow: 0 8px 25px rgba(96, 165, 250, 0.4);
`

export default function Horarios() {
  const navigate = useNavigate()

  return (
    <Container>
      <Header>
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <FaShip size={40} />
          HORÁRIOS DO FERRY
        </motion.h1>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Inhambane ↔ Maxixe (45 minutos)
        </motion.p>
      </Header>

      <TableContainer>
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <ScheduleTable>
            <thead>
              <tr>
                <th>DIA</th>
                <th>INHAMBANE → MAXIXE</th>
                <th>MAXIXE → INHAMBANE</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Segunda a Sexta</strong></td>
                <td className="time">06:00</td>
                <td className="time">06:45</td>
              </tr>
              <tr>
                <td><strong>Segunda a Sexta</strong></td>
                <td className="time">07:00</td>
                <td className="time">07:45</td>
              </tr>
              <tr>
                <td><strong>Segunda a Sexta</strong></td>
                <td className="time">08:00</td>
                <td className="time">08:45</td>
              </tr>
              <tr>
                <td><strong>Segunda a Sexta</strong></td>
                <td className="time">12:00</td>
                <td className="time">12:45</td>
              </tr>
              <tr>
                <td><strong>Segunda a Sexta</strong></td>
                <td className="time">17:00</td>
                <td className="time">17:45</td>
              </tr>
              <tr className="weekend">
                <td><strong>Sábado e Domingo</strong></td>
                <td className="time">07:00</td>
                <td className="time">07:45</td>
              </tr>
              <tr className="weekend">
                <td><strong>Sábado e Domingo</strong></td>
                <td className="time">09:00</td>
                <td className="time">09:45</td>
              </tr>
              <tr className="weekend">
                <td><strong>Sábado e Domingo</strong></td>
                <td className="time">15:00</td>
                <td className="time">15:45</td>
              </tr>
            </tbody>
          </ScheduleTable>
        </motion.div>
      </TableContainer>

      <InfoBox>
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
        >
          <InfoTitle>
            <FaClock size={24} />
            IMPORTANTE LER:
          </InfoTitle>
          <InfoList>
            <li>Chegue 30 minutos antes</li>
            <li>Leve documento de identificação</li>
            <li>Bagagem máxima: 20kg por pessoa</li>
            <li>Animais com focinheira</li>
            <li>Horários podem mudar com mau tempo</li>
          </InfoList>
        </motion.div>
      </InfoBox>

      <motion.div 
        style={{ textAlign: 'center' }}
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.4 }}
        viewport={{ once: true }}
      >
        <BackButton
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => navigate('/')}
        >
          <FaArrowLeft />
          VOLTAR
        </BackButton>
      </motion.div>
    </Container>
  )
}