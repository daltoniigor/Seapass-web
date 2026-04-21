import { useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { motion, type Variants } from 'framer-motion'
import styled from 'styled-components'
import { FaShip, FaClock, FaTicketAlt } from 'react-icons/fa'


const IntroContainer = styled.div`
  min-height: 100vh;
  position: relative;
  overflow: hidden;
  font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
`

const HeroBackground = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background-image: 
    /* ✅ SUA FOTO fotoBarco.jpg */
    linear-gradient(rgba(15, 23, 42, 0.75), rgba(30, 41, 59, 0.9)),
    url('/fotoBarco.jpg');
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  z-index: 1;
`


const BackgroundAnimation = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  overflow: hidden;
  z-index: 2;
`

const Wave = styled.div`
  position: absolute;
  bottom: 0;
  width: 200%;
  height: 120px;
  background: linear-gradient(45deg, rgba(59, 130, 246, 0.4), rgba(16, 185, 129, 0.3));
  animation: wave 10s linear infinite;
  
  &:nth-child(2) {
    opacity: 0.7;
    animation-duration: 15s;
    animation-delay: -2s;
  }
  
  &:nth-child(3) {
    opacity: 0.4;
    animation-duration: 20s;
    animation-delay: -4s;
  }
`

const Container = styled.div`
  position: relative;
  z-index: 3;
  max-width: 1000px;
  margin: 0 auto;
  padding: 2rem 1rem;
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
`

const Content = styled.div`
  text-align: center;
  max-width: 700px;
  color: white;
  backdrop-filter: blur(20px);
  background: rgba(15, 23, 42, 0.6);
  padding: 3rem 2rem;
  border-radius: 24px;
  border: 1px solid rgba(255, 255, 255, 0.1);
  box-shadow: 0 25px 50px rgba(0, 0, 0, 0.5);
`

const Logo = styled.div`
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 90px;
  height: 90px;
  background: rgba(255, 255, 255, 0.15);
  border-radius: 20px;
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  margin-bottom: 2rem;
  box-shadow: 0 15px 35px rgba(0, 0, 0, 0.4);
`

const LogoIcon = styled(FaShip)`
  font-size: 2.2rem;
  color: #60a5fa;
`

const LogoGlow = styled.div`
  position: absolute;
  inset: -6px;
  background: radial-gradient(circle, rgba(96, 165, 250, 0.5), transparent 70%);
  border-radius: 24px;
  z-index: -1;
  animation: pulse 2.5s ease-in-out infinite;
`

const Title = styled.h1`
  font-size: clamp(2.8rem, 6vw, 4.5rem);
  font-weight: 800;
  margin-bottom: 1rem;
  background: linear-gradient(135deg, #ffffff 0%, #e2e8f0 70%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  line-height: 1.1;
`

const Subtitle = styled.p`
  font-size: 1.3rem;
  margin-bottom: 2.5rem;
  opacity: 0.98;
  font-weight: 400;
  line-height: 1.7;
`

const ButtonsContainer = styled.div`
  display: flex;
  gap: 1.5rem;
  justify-content: center;
  flex-wrap: wrap;
  margin-bottom: 2rem;
`

const PrimaryButton = styled(motion.button)`
  background: linear-gradient(135deg, #3b82f6 0%, #1d4ed8 100%);
  color: white;
  border: none;
  padding: 1.2rem 2.5rem;
  font-size: 1.1rem;
  font-weight: 600;
  border-radius: 16px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
  box-shadow: 0 12px 32px rgba(59, 130, 246, 0.4);
  backdrop-filter: blur(10px);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  overflow: hidden;
  font-family: inherit;
  min-width: 220px;
  justify-content: center;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 20px 40px rgba(59, 130, 246, 0.6);
  }

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: -100%;
    width: 100%;
    height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent);
    transition: left 0.6s;
  }

  &:hover::before {
    left: 100%;
  }
`

const SecondaryButton = styled(motion.button)`
  background: rgba(255, 255, 255, 0.15);
  color: white;
  border: 2px solid rgba(255, 255, 255, 0.3);
  padding: 1rem 2rem;
  font-size: 1rem;
  font-weight: 500;
  border-radius: 16px;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
  backdrop-filter: blur(20px);
  transition: all 0.3s ease;
  font-family: inherit;
  min-width: 200px;
  justify-content: center;

  &:hover {
    background: rgba(255, 255, 255, 0.25);
    border-color: rgba(255, 255, 255, 0.5);
    transform: translateY(-1px);
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.3);
  }
`

const ScrollIndicator = styled(motion.div)`
  margin-top: 2rem;
`

const ScrollDot = styled.div`
  width: 3px;
  height: 24px;
  background: linear-gradient(to bottom, rgba(255, 255, 255, 0.9), rgba(255, 255, 255, 0.4));
  border-radius: 2px;
  margin: 0 auto;
`

// Variants tipados corretamente
const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.4
    }
  }
}

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 40 },
  visible: { 
    opacity: 1, 
    y: 0,
    transition: {
      duration: 0.7,
      ease: "easeOut"
    }
  }
}

export default function Intro() {
  const navigate = useNavigate()

  const handleBuyTicket = () => {
    navigate('/trips')
  }

  const handleInfo = () => {
    window.open('https://wa.me/5511999999999?text=Olá!%20Quero%20mais%20informações', '_blank')
  }

  return (
    <IntroContainer>
      {/* ✅ FOTO DE FUNDO MARÍTIMA */}
      <HeroBackground />
      
      {/* Ondas decorativas sobre a foto */}
      <BackgroundAnimation>
        <Wave />
        <Wave />
        <Wave />
      </BackgroundAnimation>

      <Container>
        <motion.div 
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
            {/* <motion.div variants={itemVariants}>
                <Logo>
                <LogoIcon />
                <LogoGlow />
                </Logo>
            </motion.div> */}

          <motion.div variants={itemVariants}>
            <Title>Bilhetes Marítimos</Title>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Subtitle>
              Reserve sua próxima viagem com segurança e praticidade
            </Subtitle>
          </motion.div>

          <motion.div variants={itemVariants}>
            <ButtonsContainer>
              <PrimaryButton
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleBuyTicket}
              >
                <FaTicketAlt />
                Comprar Bilhetes
              </PrimaryButton>
              
              <SecondaryButton
  whileHover={{ scale: 1.02 }}
  whileTap={{ scale: 0.98 }}
  onClick={() => navigate('/horarios')} // ✅ Nova rota
>
  <FaClock /> 
  Horários
</SecondaryButton>
            </ButtonsContainer>
          </motion.div>

          {/* <ScrollIndicator
            animate={{ y: [0, 12, 0] }}
            transition={{ 
              duration: 1.8, 
              repeat: Infinity,
              repeatType: "reverse" as const,
              ease: "easeInOut"
            }}
          >
            <ScrollDot />
          </ScrollIndicator> */}
        </motion.div>
      </Container>

      <style>{`
        @keyframes wave {
          0% { transform: translateX(0) translateZ(0) scaleY(1); }
          50% { transform: translateX(-25%) translateZ(0) scaleY(0.55); }
          100% { transform: translateX(-50%) translateZ(0) scaleY(1); }
        }
        
        @keyframes pulse {
          0%, 100% { opacity: 0.4; transform: scale(1); }
          50% { opacity: 0.7; transform: scale(1.05); }
        }

        @media (max-width: 768px) {
          ${Content} {
            padding: 2rem 1.5rem;
            margin: 1rem;
          }
          
          ${ButtonsContainer} {
            flex-direction: column;
            align-items: center;
          }
          
          ${PrimaryButton}, ${SecondaryButton} {
            width: 100%;
            max-width: 280px;
          }
          
          ${HeroBackground} {
            background-attachment: scroll;
          }
        }
      `}</style>
    </IntroContainer>
  )
}