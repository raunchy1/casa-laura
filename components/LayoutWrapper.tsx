'use client'
import { LanguageProvider } from '@/contexts/LanguageContext'
import Navbar from './Navbar'
import Footer from './Footer'
import { ReactNode } from 'react'

export default function LayoutWrapper({ children }: { children: ReactNode }) {
  return (
    <LanguageProvider>
      <Navbar />
      <main>{children}</main>
      <Footer />
    </LanguageProvider>
  )
}
