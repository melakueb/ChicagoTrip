import type { Metadata, Viewport } from 'next'
import './style.css'
export const metadata: Metadata = {
  title: 'Shawty and Sweet Cheeks Take Chicago',
  description: 'Shawty and Sweet Cheeks take Chicago',
  manifest: '/manifest.webmanifest',
  appleWebApp: {
    capable: true,
    title: 'Shawty and Sweet Cheeks Take Chicago',
    statusBarStyle: 'default',
  },
  icons: { apple: '/icon-192.png' },
}
export const viewport: Viewport = { themeColor: '#fff8f1' }
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  )
}
