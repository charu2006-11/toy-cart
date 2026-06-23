// ============================================
// PRODUCT LIST  — sky blue + animated filters
// ============================================

import React, { useState } from 'react'
import { products, categories } from '../../data/products'
import ProductCard from '../ProductCard/ProductCard'

function ProductList() {
  const [activeCategory, setActiveCategory] = useState('All')
  const [searchText, setSearchText]         = useState('')

  const filteredProducts = products.filter((product) => {
    const matchCategory = activeCategory === 'All' || product.category === activeCategory
    const matchSearch   =
      product.name.toLowerCase().includes(searchText.toLowerCase()) ||
      product.category.toLowerCase().includes(searchText.toLowerCase())
    return matchCategory && matchSearch
  })

  return (
    <>
      <style>{`
        .products-section {
          max-width: 1280px;
          margin: 0 auto;
          padding: 3.5rem 1.5rem 5rem;
        }

        /* Section heading */
        .products-heading {
          text-align: center;
          margin-bottom: 2.2rem;
        }
        .products-heading h2 {
          font-family: 'Fredoka One', cursive;
          font-size: clamp(1.8rem, 4vw, 2.6rem);
          color: #0A2540;
        }
        .products-heading h2 span { color: #00BFFF; }
        .products-heading p {
          color: #5A7A8A;
          font-size: 1rem;
          margin-top: 0.4rem;
        }
        /* Animated underline */
        .heading-line {
          display: block;
          width: 70px;
          height: 4px;
          background: linear-gradient(90deg, #0077B6, #00BFFF);
          border-radius: 4px;
          margin: 0.7rem auto 0;
          animation: lineExpand 0.8s ease forwards;
        }
        @keyframes lineExpand {
          from { width: 0; }
          to   { width: 70px; }
        }

        /* Search */
        .search-wrap {
          position: relative;
          max-width: 440px;
          margin: 0 auto 1.6rem;
        }
        .search-icon {
          position: absolute;
          left: 14px; top: 50%;
          transform: translateY(-50%);
          font-size: 1rem;
          pointer-events: none;
        }
        .search-input {
          width: 100%;
          padding: 0.75rem 2.6rem 0.75rem 2.8rem;
          border: 2px solid #b3e5ff;
          border-radius: 50px;
          font-family: 'Nunito', sans-serif;
          font-size: 0.95rem;
          outline: none;
          background: #fff;
          color: #0A2540;
          transition: border-color 0.2s, box-shadow 0.2s;
          box-shadow: 0 2px 10px rgba(0,119,182,0.08);
        }
        .search-input:focus {
          border-color: #00BFFF;
          box-shadow: 0 0 0 4px rgba(0,191,255,0.15);
        }
        .search-clear {
          position: absolute;
          right: 14px; top: 50%;
          transform: translateY(-50%);
          background: none;
          color: #aaa;
          font-size: 1rem;
          padding: 2px 4px;
          transition: color 0.2s;
        }
        .search-clear:hover { color: #0077B6; }

        /* Category filters */
        .filters {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
          justify-content: center;
          margin-bottom: 2.2rem;
        }
        .filter-btn {
          background: #fff;
          border: 2px solid #b3e5ff;
          color: #5A7A8A;
          border-radius: 50px;
          padding: 0.4rem 1.1rem;
          font-size: 0.85rem;
          font-weight: 700;
          transition: all 0.22s;
        }
        .filter-btn:hover {
          border-color: #00BFFF;
          color: #0077B6;
          transform: translateY(-1px);
        }
        .filter-btn.active {
          background: linear-gradient(135deg, #0077B6, #00BFFF);
          border-color: transparent;
          color: #fff;
          box-shadow: 0 4px 14px rgba(0,119,182,0.35);
          transform: translateY(-2px);
        }

        /* Grid */
        .products-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(240px, 1fr));
          gap: 1.6rem;
        }

        /* Result count */
        .result-count {
          text-align: center;
          margin-bottom: 1.2rem;
          font-size: 0.88rem;
          color: #5A7A8A;
          font-weight: 600;
        }
        .result-count strong { color: #0077B6; }

        /* Empty state */
        .products-empty {
          text-align: center;
          padding: 5rem 1rem;
          color: #b3c9d4;
          animation: fadeSlideUp 0.5s ease forwards;
        }
        .products-empty span { display: block; font-size: 3.5rem; margin-bottom: 1rem; }
        .products-empty p    { font-size: 1.1rem; font-weight: 700; color: #5A7A8A; }

        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(20px); }
          to   { opacity: 1; transform: translateY(0);    }
        }

        @media (max-width: 480px) {
          .products-grid { grid-template-columns: repeat(auto-fill, minmax(155px, 1fr)); gap: 1rem; }
        }
      `}</style>

      <section id="products" className="products-section">

        {/* Heading */}
        <div className="products-heading">
          <h2>🎁 Our <span>Toy</span> Collection</h2>
          <p>Hand-picked toys loved by kids and parents alike</p>
          <span className="heading-line" />
        </div>

        {/* Search */}
        <div className="search-wrap">
          <span className="search-icon">🔍</span>
          <input
            type="text"
            placeholder="Search toys..."
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            className="search-input"
            aria-label="Search toys"
          />
          {searchText && (
            <button className="search-clear" onClick={() => setSearchText('')} aria-label="Clear search">
              ✕
            </button>
          )}
        </div>

        {/* Filters */}
        <div className="filters">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`filter-btn ${activeCategory === cat ? 'active' : ''}`}
              onClick={() => setActiveCategory(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Result count */}
        {filteredProducts.length > 0 && (
          <p className="result-count">
            Showing <strong>{filteredProducts.length}</strong> toys
          </p>
        )}

        {/* Grid */}
        {filteredProducts.length > 0 ? (
          <div className="products-grid">
            {filteredProducts.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
          </div>
        ) : (
          <div className="products-empty">
            <span>😔</span>
            <p>No toys found — try a different search!</p>
          </div>
        )}

      </section>
    </>
  )
}

export default ProductList
