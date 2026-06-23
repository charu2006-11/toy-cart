// ============================================
// PRODUCT CARD  — unique key per card, INR prices, local SVG images
// ============================================

import React, { useRef, useEffect, useState } from 'react'
import { useCart } from '../../context/CartContext'
import { formatINR } from '../../data/products'

function StarRating({ rating }) {
  const full  = Math.floor(rating)
  const half  = rating % 1 >= 0.5
  const empty = 5 - full - (half ? 1 : 0)
  return (
    <span style={{ color: '#FFB800', fontSize: '0.88rem', letterSpacing: '2px' }}>
      {'★'.repeat(full)}
      {half ? '½' : ''}
      {'☆'.repeat(empty)}
    </span>
  )
}

// Global styles injected once (not per card) to avoid duplication
const CARD_STYLES = `
  .pc-card {
    background: #fff;
    border-radius: 18px;
    box-shadow: 0 4px 20px rgba(0,119,182,0.09);
    overflow: hidden;
    display: flex;
    flex-direction: column;
    position: relative;
    opacity: 0;
    transform: translateY(30px);
    transition: transform 0.3s ease, box-shadow 0.3s ease;
  }
  .pc-card.pc-visible {
    animation: pcFadeUp 0.55s ease forwards;
  }
  @keyframes pcFadeUp {
    from { opacity: 0; transform: translateY(30px); }
    to   { opacity: 1; transform: translateY(0);    }
  }
  .pc-card:hover {
    transform: translateY(-7px) scale(1.01);
    box-shadow: 0 16px 40px rgba(0,119,182,0.18);
  }
  .pc-badge {
    position: absolute;
    top: 10px; left: 10px;
    z-index: 3;
    color: #fff;
    font-size: 0.67rem;
    font-weight: 800;
    padding: 3px 10px;
    border-radius: 20px;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    box-shadow: 0 2px 10px rgba(0,0,0,0.25);
  }
  .pc-img-box {
    height: 190px;
    position: relative;
    overflow: hidden;
    background: linear-gradient(135deg, #E0F7FF 0%, #B3E5FF 100%);
    display: flex;
    align-items: center;
    justify-content: center;
  }
  @keyframes pcShimmer {
    0%   { background-position: -400px 0; }
    100% { background-position:  400px 0; }
  }
  .pc-img-box.pc-loading::after {
    content: '';
    position: absolute;
    inset: 0;
    background: linear-gradient(90deg, #e0f7ff 25%, #b3e5ff 50%, #e0f7ff 75%);
    background-size: 400px 100%;
    animation: pcShimmer 1.4s infinite;
  }
  .pc-img {
    width: 100%;
    height: 100%;
    object-fit: contain;
    display: block;
    padding: 10px;
    transition: transform 0.4s cubic-bezier(0.34,1.56,0.64,1);
  }
  .pc-card:hover .pc-img {
    transform: scale(1.1);
  }
  .pc-img-box::before {
    content: '';
    position: absolute;
    bottom: 0; left: 0;
    width: 100%; height: 40px;
    background: linear-gradient(to top, rgba(255,255,255,0.6), transparent);
    z-index: 2;
    pointer-events: none;
  }
  .pc-body {
    padding: 1rem 1.1rem 1.2rem;
    display: flex;
    flex-direction: column;
    flex: 1;
    gap: 0.28rem;
  }
  .pc-category {
    font-size: 0.67rem;
    font-weight: 800;
    color: #00BFFF;
    text-transform: uppercase;
    letter-spacing: 1px;
  }
  .pc-name {
    font-family: 'Fredoka One', cursive;
    font-size: 1.15rem;
    color: #0A2540;
  }
  .pc-desc {
    font-size: 0.82rem;
    color: #5A7A8A;
    line-height: 1.5;
    flex: 1;
  }
  .pc-rating {
    display: flex;
    align-items: center;
    gap: 0.3rem;
    margin-top: 0.15rem;
  }
  .pc-rating-num {
    font-size: 0.75rem;
    color: #aaa;
    font-weight: 600;
  }
  .pc-footer {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-top: 0.75rem;
    gap: 0.5rem;
  }
  .pc-price {
    font-family: 'Fredoka One', cursive;
    font-size: 1.3rem;
    color: #0077B6;
    letter-spacing: -0.5px;
  }
  .pc-add-btn {
    background: linear-gradient(135deg, #0077B6, #00BFFF);
    color: #fff;
    border-radius: 50px;
    padding: 0.48rem 1.1rem;
    font-size: 0.82rem;
    font-weight: 800;
    box-shadow: 0 4px 14px rgba(0,119,182,0.3);
    transition: transform 0.2s, box-shadow 0.2s;
    white-space: nowrap;
    position: relative;
    overflow: hidden;
    cursor: pointer;
    border: none;
    font-family: 'Nunito', sans-serif;
  }
  .pc-add-btn::after {
    content: '';
    position: absolute;
    top: 0; left: -75%;
    width: 50%; height: 100%;
    background: linear-gradient(90deg, transparent, rgba(255,255,255,0.35), transparent);
    transform: skewX(-20deg);
    transition: left 0.4s;
  }
  .pc-add-btn:hover::after { left: 125%; }
  .pc-add-btn:hover {
    transform: scale(1.07);
    box-shadow: 0 6px 20px rgba(0,119,182,0.45);
  }
  .pc-add-btn.pc-added {
    background: linear-gradient(135deg, #43D9A2, #00BFFF);
    box-shadow: 0 4px 14px rgba(67,217,162,0.35);
  }
`

// Inject styles once into the document
let stylesInjected = false
function injectStyles() {
  if (stylesInjected) return
  const tag = document.createElement('style')
  tag.textContent = CARD_STYLES
  document.head.appendChild(tag)
  stylesInjected = true
}

function ProductCard({ product, index }) {
  const { cart, addItem } = useCart()
  const isInCart  = cart.some((item) => item.id === product.id)
  const cardRef   = useRef(null)
  const [imgLoaded, setImgLoaded] = useState(false)
  const [imgError, setImgError]   = useState(false)

  // Inject global styles once
  useEffect(() => { injectStyles() }, [])

  // Staggered scroll entrance animation
  useEffect(() => {
    const card = cardRef.current
    if (!card) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          card.style.animationDelay = `${(index % 6) * 0.08}s`
          card.classList.add('pc-visible')
          observer.unobserve(card)
        }
      },
      { threshold: 0.1 }
    )
    observer.observe(card)
    return () => observer.disconnect()
  }, [index])

  return (
    <div className="pc-card" ref={cardRef}>

      {/* Badge */}
      <span className="pc-badge" style={{ backgroundColor: product.badgeColor }}>
        {product.badge}
      </span>

      {/* Image */}
      <div className={`pc-img-box ${!imgLoaded ? 'pc-loading' : ''}`}>
        {!imgError ? (
          <img
            key={product.id}              /* ← key forces a fresh img element per product */
            src={product.image}
            alt={product.name}
            className="pc-img"
            style={{ opacity: imgLoaded ? 1 : 0, transition: 'opacity 0.35s' }}
            onLoad={() => setImgLoaded(true)}
            onError={() => { setImgError(true); setImgLoaded(true) }}
            loading="lazy"
          />
        ) : (
          <span style={{ fontSize: '4.5rem' }} aria-hidden="true">🧸</span>
        )}
      </div>

      {/* Info */}
      <div className="pc-body">
        <span className="pc-category">{product.category}</span>
        <h3 className="pc-name">{product.name}</h3>
        <p className="pc-desc">{product.description}</p>

        <div className="pc-rating">
          <StarRating rating={product.rating} />
          <span className="pc-rating-num">({product.rating})</span>
        </div>

        <div className="pc-footer">
          <span className="pc-price">{formatINR(product.price)}</span>
          <button
            className={`pc-add-btn ${isInCart ? 'pc-added' : ''}`}
            onClick={() => addItem(product)}
            aria-label={`Add ${product.name} to cart`}
          >
            {isInCart ? '✓ Added' : '+ Add to Cart'}
          </button>
        </div>
      </div>

    </div>
  )
}

export default ProductCard
