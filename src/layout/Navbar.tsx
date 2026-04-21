import { Link, useLocation } from 'react-router-dom'
import { motion, type Variants, AnimatePresence } from 'framer-motion'
import styled from 'styled-components'
import { FaShip, FaBars, FaHome, FaTicketAlt, FaCompass, FaTimes } from 'react-icons/fa'
import { useState, useEffect, useRef } from 'react'

const NavbarContainer = styled(motion.nav)`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  z-index: 9999; 
  backdrop-filter: blur(20px);
  background: rgba(15, 23, 42, 0.98);
  border-bottom: 2px solid rgba(96, 165, 250, 0.3);
  padding: 1rem 2rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 70px;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.1);

  @media (max-width: 768px) {
    padding: 1rem;
    height: 60px;
  }
`

const Logo = styled.div`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  cursor: pointer;
  font-size: 1.5rem;
  font-weight: 800;
  background: linear-gradient(135deg, #60a5fa, #3b82f6);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
  user-select: none;
  transition: all 0.3s ease;

  &:hover {
    transform: scale(1.05);
  }

  svg {
    font-size: 1.8rem;
    color: #60a5fa;
  }
`

const NavLinks = styled.div`
  display: flex;
  align-items: center;
  gap: 2rem;

  a {
    color: rgba(255, 255, 255, 0.9);
    text-decoration: none;
    font-weight: 500;
    font-size: 1rem;
    padding: 0.75rem 1.25rem;
    border-radius: 12px;
    transition: all 0.3s ease;
    position: relative;
    display: flex;
    align-items: center;
    gap: 0.5rem;

    &:hover {
      color: #60a5fa;
      background: rgba(96, 165, 250, 0.15);
      transform: translateY(-2px);
    }

    &.active {
      color: #60a5fa;
      background: rgba(96, 165, 250, 0.25);
      box-shadow: 0 4px 15px rgba(96, 165, 250, 0.3);
    }
  }

  @media (max-width: 768px) {
    display: none;
  }
`

const MobileMenuButton = styled(motion.button)`
  display: none;
  background: none;
  border: none;
  color: rgba(255, 255, 255, 0.9);
  font-size: 1.5rem;
  cursor: pointer;
  padding: 0.75rem;
  border-radius: 12px;
  transition: all 0.3s ease;

  &:hover {
    background: rgba(255, 255, 255, 0.1);
    color: #60a5fa;
    transform: scale(1.1);
  }

  @media (max-width: 768px) {
    display: block;
  }
`

const MobileMenu = styled(motion.div)`
  position: fixed;
  top: 70px;
  left: 0;
  right: 0;
    z-index: 10000;
  background: rgba(15, 23, 42, 0.98);
  backdrop-filter: blur(25px);
  border-top: 1px solid rgba(255, 255, 255, 0.1);
  padding: 2rem 1.5rem;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);

  a {
    color: rgba(255, 255, 255, 0.95);
    text-decoration: none;
    font-weight: 600;
    font-size: 1.15rem;
    padding: 1.25rem 1.75rem;
    border-radius: 16px;
    transition: all 0.3s ease;
    text-align: left;
    display: flex;
    align-items: center;
    gap: 1rem;
    border: 1px solid transparent;

    &:hover {
      color: #60a5fa;
      background: rgba(96, 165, 250, 0.15);
      transform: translateX(12px);
      border-color: rgba(96, 165, 250, 0.3);
    }

    &.active {
      color: #60a5fa;
      background: rgba(96, 165, 250, 0.25);
      border-color: #60a5fa;
    }
  }
`

const navbarVariants: Variants = {
  hidden: { 
    y: -100,
    opacity: 0 
  },
  visible: { 
    y: 0, 
    opacity: 1,
    transition: {
      type: "spring",
      stiffness: 300,
      damping: 30
    }
  }
}

const mobileMenuVariants: Variants = {
  hidden: { 
    opacity: 0,
    height: 0,
    scaleY: 0.8,
    transition: {
      duration: 0.2
    }
  },
  visible: { 
    opacity: 1,
    height: "auto",
    scaleY: 1,
    transition: {
      duration: 0.3,
      ease: "easeOut"
    }
  }
}

export default function Navbar() {
  const location = useLocation()
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)

  const isActive = (path: string) => location.pathname === path

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen)
  }

  // Fecha menu ao clicar fora
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsMobileMenuOpen(false)
      }
    }

    if (isMobileMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside)
    }

    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [isMobileMenuOpen])

  // Fecha menu ao redimensionar para desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768) {
        setIsMobileMenuOpen(false)
      }
    }

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  // Fecha menu ao navegar
  const handleNavClick = () => {
    setIsMobileMenuOpen(false)
  }

  return (
    <>
      <NavbarContainer variants={navbarVariants} initial="hidden" animate="visible">
        <Logo onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <FaShip />
          Ticket Ferry
        </Logo>

        <NavLinks>
          <Link to="/" className={isActive('/') ? 'active' : ''}>
            <FaHome /> Home
          </Link>
          <Link to="/trips" className={isActive('/trips') ? 'active' : ''}>
            <FaCompass /> Viagens
          </Link>
          <Link to="/ticket" className={isActive('/ticket') ? 'active' : ''}>
            <FaTicketAlt /> Bilhete
          </Link>
        </NavLinks>

        <MobileMenuButton
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          onClick={toggleMobileMenu}
        >
          {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
        </MobileMenuButton>
      </NavbarContainer>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <MobileMenu
            ref={menuRef}
            variants={mobileMenuVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            style={{ originY: 0 }}
          >
            <Link 
              to="/" 
              className={isActive('/') ? 'active' : ''} 
              onClick={handleNavClick}
            >
              <FaHome /> Home
            </Link>
            <Link 
              to="/trips" 
              className={isActive('/trips') ? 'active' : ''} 
              onClick={handleNavClick}
            >
              <FaCompass /> Viagens
            </Link>
            <Link 
              to="/ticket" 
              className={isActive('/ticket') ? 'active' : ''} 
              onClick={handleNavClick}
            >
              <FaTicketAlt /> Bilhete
            </Link>
          </MobileMenu>
        )}
      </AnimatePresence>
    </>
  )
}