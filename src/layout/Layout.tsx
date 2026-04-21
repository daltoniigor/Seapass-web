import type { ReactNode } from 'react'
import Navbar from './Navbar'
import Footer from './Footer'

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="app">
      <Navbar />
      <main className="content">{children}</main>
      <Footer />
    </div>
  )
}
