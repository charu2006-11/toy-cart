// ============================================
// CART  — sky blue slide-in drawer
// ============================================

import React from 'react'
import { useCart } from '../../context/CartContext'
import { formatINR } from '../../data/products'

function Cart({ isOpen, onClose }) {
  const {
    cart, removeItem, increment, decrement,
    clearCart, totalItems, totalPrice,
  } = useCart()

  return (
    <>
      <style>{`
        /* Backdrop */
        .cart-backdrop {
          position: fixed;
          inset: 0;
          background: rgba(0,0,0,0);
          pointer-events: none;
          z-index: 199;
          transition: background 0.3s;
        }
        .cart-backdrop.open {
          background: rgba(0,30,60,0.5);
          pointer-events: all;
        }

        /* Drawer */
        .cart-drawer {
          position: fixed;
          top: 0; right: 0;
          height: 100vh;
          width: min(420px, 100vw);
          background: #fff;
          box-shadow: -8px 0 48px rgba(0,119,182,0.2);
          z-index: 200;
          display: flex;
          flex-direction: column;
          transform: translateX(100%);
          transition: transform 0.38s cubic-bezier(0.4,0,0.2,1);
        }
        .cart-drawer.open { transform: translateX(0); }

        /* Header */
        .cart-header {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 1.2rem 1.4rem;
          background: linear-gradient(135deg, #0077B6, #00BFFF);
          color: #fff;
          flex-shrink: 0;
        }
        .cart-title {
          font-family: 'Fredoka One', cursive;
          font-size: 1.4rem;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }
        .cart-count-badge {
          background: #FFD93D;
          color: #0A2540;
          font-size: 0.7rem;
          font-weight: 900;
          padding: 2px 9px;
          border-radius: 20px;
          animation: pop 0.3s ease;
        }
        @keyframes pop {
          0%   { transform: scale(0);   }
          70%  { transform: scale(1.35);}
          100% { transform: scale(1);   }
        }
        .cart-close-btn {
          background: rgba(255,255,255,0.22);
          color: #fff;
          width: 34px; height: 34px;
          border-radius: 50%;
          font-size: 1rem;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: background 0.2s, transform 0.2s;
        }
        .cart-close-btn:hover {
          background: rgba(255,255,255,0.38);
          transform: rotate(90deg);
        }

        /* Empty */
        .cart-empty {
          flex: 1;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 0.6rem;
          padding: 2rem;
          text-align: center;
          animation: fadeSlideUp 0.4s ease;
        }
        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(16px); }
          to   { opacity: 1; transform: translateY(0);    }
        }
        .cart-empty-icon {
          font-size: 4rem;
          animation: float 3s ease-in-out infinite;
        }
        @keyframes float {
          0%, 100% { transform: translateY(0);   }
          50%       { transform: translateY(-10px); }
        }
        .cart-empty p     { font-size: 1.2rem; font-weight: 700; color: #0A2540; }
        .cart-empty small { font-size: 0.9rem; color: #5A7A8A; }
        .cart-shop-btn {
          margin-top: 1rem;
          background: linear-gradient(135deg, #0077B6, #00BFFF);
          color: #fff;
          border-radius: 50px;
          padding: 0.65rem 1.8rem;
          font-size: 0.95rem;
          font-weight: 800;
          box-shadow: 0 4px 14px rgba(0,119,182,0.3);
          transition: transform 0.15s;
        }
        .cart-shop-btn:hover { transform: scale(1.05); }

        /* Items */
        .cart-items {
          flex: 1;
          overflow-y: auto;
          padding: 0.8rem 1rem;
          display: flex;
          flex-direction: column;
          gap: 0.75rem;
        }
        .cart-item {
          display: flex;
          gap: 0.8rem;
          align-items: flex-start;
          background: #F0FAFF;
          border: 1px solid #b3e5ff;
          border-radius: 14px;
          padding: 0.8rem;
          transition: box-shadow 0.2s, transform 0.2s;
          animation: fadeSlideUp 0.3s ease;
        }
        .cart-item:hover {
          box-shadow: 0 4px 16px rgba(0,119,182,0.13);
          transform: translateX(-2px);
        }
        .cart-item-emoji {
          font-size: 2.2rem;
          background: linear-gradient(135deg, #E0F7FF, #B3E5FF);
          width: 52px; height: 52px;
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        /* real image thumbnail */
        .cart-item-thumb {
          width: 60px; height: 60px;
          border-radius: 12px;
          overflow: hidden;
          flex-shrink: 0;
          background: linear-gradient(135deg, #E0F7FF, #B3E5FF);
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 2rem;
        }
        .cart-item-img {
          width: 100%;
          height: 100%;
          object-fit: contain;
          display: block;
          padding: 4px;
          transition: transform 0.3s;
        }
        .cart-item:hover .cart-item-img { transform: scale(1.08); }
        .cart-item-info { flex: 1; min-width: 0; }
        .cart-item-name {
          font-weight: 800;
          font-size: 0.9rem;
          color: #0A2540;
          white-space: nowrap;
          overflow: hidden;
          text-overflow: ellipsis;
        }
        .cart-item-price { font-size: 0.78rem; color: #aaa; margin-top: 2px; }
        .cart-item-subtotal { font-size: 0.82rem; color: #5A7A8A; margin-top: 3px; }
        .cart-item-subtotal strong { color: #0077B6; }

        /* Controls */
        .cart-item-controls {
          display: flex;
          flex-direction: column;
          align-items: flex-end;
          gap: 0.5rem;
          flex-shrink: 0;
        }
        .qty-box {
          display: flex;
          align-items: center;
          background: #fff;
          border: 2px solid #b3e5ff;
          border-radius: 50px;
          overflow: hidden;
        }
        .qty-btn {
          width: 28px; height: 28px;
          background: none;
          font-size: 1.1rem;
          font-weight: 800;
          color: #0077B6;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: background 0.15s;
        }
        .qty-btn:hover { background: #E0F7FF; }
        .qty-value {
          width: 26px;
          text-align: center;
          font-weight: 800;
          font-size: 0.9rem;
          color: #0A2540;
        }
        .remove-btn {
          background: none;
          font-size: 1.1rem;
          opacity: 0.5;
          padding: 0;
          line-height: 1;
          transition: opacity 0.2s, transform 0.2s;
        }
        .remove-btn:hover { opacity: 1; transform: scale(1.2); }

        /* Summary */
        .cart-summary {
          padding: 1rem 1.4rem 1.4rem;
          border-top: 2px solid #E0F7FF;
          flex-shrink: 0;
          background: #F8FEFF;
        }
        .summary-row {
          display: flex;
          justify-content: space-between;
          font-size: 0.9rem;
          color: #5A7A8A;
          margin-bottom: 0.5rem;
        }
        .summary-free  { color: #43D9A2; font-weight: 700; }
        .summary-total {
          font-size: 1.1rem;
          font-weight: 800;
          color: #0A2540;
          margin-top: 0.3rem;
          padding-top: 0.6rem;
          border-top: 1px dashed #b3e5ff;
          margin-bottom: 1rem;
        }
        .checkout-btn {
          width: 100%;
          background: linear-gradient(135deg, #0077B6, #00BFFF);
          color: #fff;
          border-radius: 50px;
          padding: 0.9rem;
          font-size: 1rem;
          font-weight: 800;
          margin-bottom: 0.65rem;
          box-shadow: 0 6px 22px rgba(0,119,182,0.35);
          transition: transform 0.18s, box-shadow 0.18s;
          position: relative;
          overflow: hidden;
        }
        .checkout-btn::after {
          content: '';
          position: absolute;
          top: 0; left: -75%;
          width: 50%; height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent);
          transform: skewX(-20deg);
          transition: left 0.5s;
        }
        .checkout-btn:hover::after { left: 125%; }
        .checkout-btn:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 30px rgba(0,119,182,0.45);
        }
        .clear-cart-btn {
          width: 100%;
          background: none;
          border: 2px solid #b3e5ff;
          border-radius: 50px;
          padding: 0.6rem;
          font-size: 0.88rem;
          color: #5A7A8A;
          font-weight: 700;
          transition: border-color 0.2s, color 0.2s;
        }
        .clear-cart-btn:hover { border-color: #FF6B6B; color: #FF6B6B; }
      `}</style>

      {/* Backdrop */}
      <div
        className={`cart-backdrop ${isOpen ? 'open' : ''}`}
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer */}
      <aside
        className={`cart-drawer ${isOpen ? 'open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart"
      >
        {/* Header */}
        <div className="cart-header">
          <h2 className="cart-title">
            🛒 My Cart
            {totalItems > 0 && (
              <span className="cart-count-badge">{totalItems}</span>
            )}
          </h2>
          <button className="cart-close-btn" onClick={onClose} aria-label="Close cart">✕</button>
        </div>

        {/* Empty state */}
        {cart.length === 0 ? (
          <div className="cart-empty">
            <span className="cart-empty-icon">🛒</span>
            <p>Your cart is empty!</p>
            <small>Add some fun toys to get started.</small>
            <button className="cart-shop-btn" onClick={onClose}>Browse Toys 🧸</button>
          </div>
        ) : (
          <>
            {/* Items */}
            <div className="cart-items">
              {cart.map((item) => (
                <div key={item.id} className="cart-item">
                  {/* Item thumbnail */}
                  <div className="cart-item-thumb" aria-hidden="true">
                    {item.image ? (
                      <img src={item.image} alt={item.name} className="cart-item-img" />
                    ) : (
                      <span>{item.emoji || '🧸'}</span>
                    )}
                  </div>

                  <div className="cart-item-info">
                    <p className="cart-item-name">{item.name}</p>
                    <p className="cart-item-price">{formatINR(item.price)} each</p>
                    <p className="cart-item-subtotal">
                      Subtotal: <strong>{formatINR(item.price * item.quantity)}</strong>
                    </p>
                  </div>

                  <div className="cart-item-controls">
                    <div className="qty-box">
                      <button className="qty-btn" onClick={() => decrement(item.id)} aria-label="Decrease">−</button>
                      <span className="qty-value">{item.quantity}</span>
                      <button className="qty-btn" onClick={() => increment(item.id)} aria-label="Increase">+</button>
                    </div>
                    <button className="remove-btn" onClick={() => removeItem(item.id)} aria-label="Remove">🗑️</button>
                  </div>
                </div>
              ))}
            </div>

            {/* Summary */}
            <div className="cart-summary">
              <div className="summary-row">
                <span>Items ({totalItems})</span>
                <span>{formatINR(totalPrice)}</span>
              </div>
              <div className="summary-row">
                <span>Shipping</span>
                <span className="summary-free">FREE 🎁</span>
              </div>
              <div className="summary-row summary-total">
                <span>Total</span>
                <span>{formatINR(totalPrice)}</span>
              </div>

              <button className="checkout-btn">
                Checkout — {formatINR(totalPrice)} 🚀
              </button>
              <button className="clear-cart-btn" onClick={clearCart}>
                Clear Cart
              </button>
            </div>
          </>
        )}
      </aside>
    </>
  )
}

export default Cart
