import './globals.css'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import { ViewState } from '@/components/ViewState'

export const metadata = {
  title: { default: 'Empower Health · Clemson University', template: '%s · Empower Health' },
  description:
    'Explore the Clemson University research initiative studying home energy, community resilience and health in Tennessee and South Carolina.',
  icons: { icon: '/images/identity/mark.webp' },
}
export const viewport = { themeColor: '#0b5fa5' }

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body id="top">
        <ViewState>
          <a className="skip" href="#content">
            Skip to content
          </a>
          <Header />
          <main tabIndex={-1} id="content">
            {children}
          </main>
          <Footer />
        </ViewState>
      </body>
    </html>
  )
}
