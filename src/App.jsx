// ============================================
// APP  — root component, wires everything together
// ============================================

import React, { useState } from 'react'
import { CartProvider } from './context/CartContext'
import Header      from './components/Header/Header'
import Hero        from './components/Hero/Hero'
import ProductList from './components/ProductList/ProductList'
import Cart        from './components/Cart/Cart'
import Footer      from './components/Footer/Footer'

function App() {
  // Controls whether the cart drawer is open or closed
  const [cartOpen, setCartOpen] = useState(false)

  return (
    <CartProvider>
      {/* Top navigation bar */}
      <Header onCartOpen={() => setCartOpen(true)} />

      {/* Page content */}
      <main>
        <Hero />
        <ProductList />
      </main>

      {/* Footer */}
      <Footer />

      {/* Cart slide-in drawer */}
      <Cart isOpen={cartOpen} onClose={() => setCartOpen(false)} />
    </CartProvider>
  )
}

export default App
