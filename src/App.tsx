import { Routes, Route } from 'react-router-dom'
import Intro from './pages/Intro'
import SelectTrip from './pages/SelectTrip'
import Payment from './pages/Payment'
import TicketPage from './pages/TicketPage'
import Horarios from './pages/Horarios'
import Layout from './layout/Layout'

export default function App() {
  return (
    <Layout>
    <Routes>
      <Route path="/" element={<Intro />} />
      <Route path="/trips" element={<SelectTrip />} />
      <Route path="/payment" element={<Payment />} />
      <Route path="/ticket" element={<TicketPage />} />
      <Route path="/horarios" element={<Horarios />} />
    </Routes>
    </Layout>
  )
}
