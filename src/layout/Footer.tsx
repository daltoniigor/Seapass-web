import { Link } from 'react-router-dom'
import { FaShip, FaPhone, FaEnvelope, FaMapMarkerAlt, FaClock } from 'react-icons/fa'
import styled from 'styled-components'
import { motion } from 'framer-motion'

const FooterContainer = styled(motion.footer)`
  background: rgba(15, 23, 42, 0.98);
  backdrop-filter: blur(20px);
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  color: rgba(255, 255, 255, 0.9);
  padding: 4rem 2rem 2rem;
  margin-top: auto;

  @media (max-width: 768px) {
    padding: 3rem 1rem 1.5rem;
  }
`

const FooterContent = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  display: grid;
  grid-template-columns: 2fr 1fr 1fr 2fr;
  gap: 3rem;

  @media (max-width: 1024px) {
    grid-template-columns: 1fr 1fr;
    gap: 2rem;
  }

  @media (max-width: 768px) {
    grid-template-columns: 1fr;
    gap: 2rem;
    text-align: center;
  }
`

const LogoSection = styled.div`
  h3 {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    font-size: 1.5rem;
    font-weight: 800;
    margin-bottom: 1rem;
    background: linear-gradient(135deg, #60a5fa, #3b82f6);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    background-clip: text;
  }

  p {
    opacity: 0.8;
    line-height: 1.6;
    margin-bottom: 1.5rem;
  }
`

const ContactItem = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  margin-bottom: 1rem;
  opacity: 0.9;
  transition: all 0.3s ease;

  &:hover {
    color: #60a5fa;
    transform: translateX(4px);
  }

  svg {
    font-size: 1.2rem;
    width: 20px;
    color: #60a5fa;
  }
`

const NavSection = styled.div`
  h4 {
    font-size: 1.1rem;
    font-weight: 700;
    margin-bottom: 1.5rem;
    color: white;
  }

  ul {
    list-style: none;
    padding: 0;
    margin: 0;

    a {
      color: rgba(255, 255, 255, 0.8);
      text-decoration: none;
      display: block;
      padding: 0.5rem 0;
      transition: all 0.3s ease;

      &:hover {
        color: #60a5fa;
        padding-left: 0.5rem;
      }
    }
  }
`

const SocialSection = styled.div`
  h4 {
    font-size: 1.1rem;
    font-weight: 700;
    margin-bottom: 1.5rem;
    color: white;
  }

  .social-links {
    display: flex;
    gap: 1rem;
  }
`

const FooterBottom = styled.div`
  margin-top: 3rem;
  padding-top: 2rem;
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  text-align: center;
  opacity: 0.7;
  font-size: 0.9rem;

  @media (max-width: 768px) {
    margin-top: 2rem;
    padding-top: 1.5rem;
  }
`

const footerVariants = {
  hidden: { 
    opacity: 0,
    y: 50 
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: "easeOut"
    }
  }
}

export default function Footer() {
  return (
    <FooterContainer
      variants={footerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
    >
      <FooterContent>
        {/* Logo & Descrição */}
        <LogoSection>
          <h3>
            <FaShip />
            Ticket Ferry
          </h3>
          <p>
            Conectando Inhambane e Maxixe com segurança e conforto. 
            Sua viagem marítima começa aqui.
          </p>
          
          {/* Contatos */}
          <div>
            <ContactItem>
              <FaMapMarkerAlt />
              <span>Inhambane ↔ Maxixe</span>
            </ContactItem>
            <ContactItem>
              <FaPhone />
              <span>+258 84 123 4567</span>
            </ContactItem>
            <ContactItem>
              <FaEnvelope />
              <span>info@ticketferry.co.mz</span>
            </ContactItem>
          </div>
        </LogoSection>

        {/* Navegação */}
        <NavSection>
          <h4>Links Rápidos</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/trips">Viagens</Link></li>
            <li><Link to="/ticket">Comprar Bilhete</Link></li>
          </ul>
        </NavSection>

        {/* Horários */}
        <NavSection>
          <h4>Horários</h4>
          <ul>
            <li><FaClock style={{ marginRight: '0.5rem', color: '#60a5fa' }} />Seg-Sex: 06h-20h</li>
            <li><FaClock style={{ marginRight: '0.5rem', color: '#60a5fa' }} />Sáb-Dom: 07h-19h</li>
            <li><FaClock style={{ marginRight: '0.5rem', color: '#60a5fa' }} />Trajeto: 30min</li>
          </ul>
        </NavSection>

        {/* Redes Sociais */}
        <SocialSection>
          <h4>Siga-nos</h4>
          <div className="social-links">
            <a href="https://wa.me/258841234567" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
              <FaPhone style={{ fontSize: '1.4rem', color: '#25D366' }} />
            </a>
            <a href="https://facebook.com/ticketferry" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
              <FaShip style={{ fontSize: '1.4rem', color: '#3b5998' }} />
            </a>
            <a href="mailto:info@ticketferry.co.mz" aria-label="Email">
              <FaEnvelope style={{ fontSize: '1.4rem', color: '#60a5fa' }} />
            </a>
          </div>
        </SocialSection>
      </FooterContent>

      <FooterBottom>
        <p>© 2026 Nhiketa Logistics. Todos os direitos reservados.</p>
      </FooterBottom>
    </FooterContainer>
  )
}