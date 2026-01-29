import React from "react"
import type { Metadata } from 'next'
import { Inter, Rajdhani } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const inter = Inter({ subsets: ["latin", "latin-ext"], variable: "--font-inter" });
const rajdhani = Rajdhani({ 
  subsets: ["latin", "latin-ext"], 
  weight: ["400", "500", "600", "700"],
  variable: "--font-rajdhani"
});

export const metadata: Metadata = {
  title: 'Red City Roleplay | Slovenski FiveM RP Server',
  description: 'Pridruži se najboljšemu slovenskemu FiveM Roleplay strežniku. Realistična izkušnja, aktivna skupnost in profesionalni admini.',
  keywords: ['FiveM', 'Roleplay', 'Slovenija', 'GTA', 'RP', 'Gaming', 'Red City'],
  openGraph: {
    title: 'Red City Roleplay | Slovenski FiveM RP Server',
    description: 'Pridruži se najboljšemu slovenskemu FiveM Roleplay strežniku.',
    type: 'website',
    locale: 'sl_SI',
  },
    generator: 'v0.app'
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="sl" className="dark">
      <body className={`${inter.variable} ${rajdhani.variable} font-sans antialiased`}>
        {children}
        <Analytics />
      </body>
    </html>
  )
}
