import React from 'react'
import Header from './Header'
import Footer from './Footer'
import Body from './Body'

export default function LejhroHome() {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50 text-gray-900">
      {/* Header / Navbar */}
      <header className="w-full">
        <Header />
      </header>

      {/* Main content */}
      <main className="flex-1 w-full">
        <Body />
      </main>

      {/* Footer */}
      <footer className="w-full mt-auto">
        <Footer />
      </footer>
    </div>
  )
}

