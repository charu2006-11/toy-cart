// ============================================
// CART CONTEXT  — manages all cart state
// ============================================

import React, { createContext, useContext, useReducer } from 'react'

// 1. Create the context
const CartContext = createContext()

// 2. Reducer — handles all cart actions
function cartReducer(state, action) {
  switch (action.type) {

    case 'ADD_ITEM': {
      const alreadyInCart = state.find((item) => item.id === action.payload.id)
      if (alreadyInCart) {
        // Item exists → increase quantity by 1
        return state.map((item) =>
          item.id === action.payload.id
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }
      // New item → add with quantity 1
      return [...state, { ...action.payload, quantity: 1 }]
    }

    case 'REMOVE_ITEM':
      return state.filter((item) => item.id !== action.payload)

    case 'INCREMENT':
      return state.map((item) =>
        item.id === action.payload
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )

    case 'DECREMENT':
      return state
        .map((item) =>
          item.id === action.payload
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
        .filter((item) => item.quantity > 0) // auto-remove when quantity hits 0

    case 'CLEAR_CART':
      return []

    default:
      return state
  }
}

// 3. Provider — wraps the whole app
export function CartProvider({ children }) {
  const [cart, dispatch] = useReducer(cartReducer, [])

  const addItem    = (product) => dispatch({ type: 'ADD_ITEM',    payload: product })
  const removeItem = (id)      => dispatch({ type: 'REMOVE_ITEM', payload: id })
  const increment  = (id)      => dispatch({ type: 'INCREMENT',   payload: id })
  const decrement  = (id)      => dispatch({ type: 'DECREMENT',   payload: id })
  const clearCart  = ()        => dispatch({ type: 'CLEAR_CART' })

  const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0)
  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0)

  return (
    <CartContext.Provider
      value={{ cart, addItem, removeItem, increment, decrement, clearCart, totalItems, totalPrice }}
    >
      {children}
    </CartContext.Provider>
  )
}

// 4. Custom hook — easy access in any component
export function useCart() {
  return useContext(CartContext)
}
