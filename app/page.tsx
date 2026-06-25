import React from 'react';

const DUMMY_PRODUCTS = [
  {
    id: 1,
    title: "Minimalist Linen Dress",
    category: "Women",
    price: "$89.00",
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80",
  },
  {
    id: 2,
    title: "Classic Trench Coat",
    category: "Outerwear",
    price: "$145.00",
    image: "https://images.unsplash.com/photo-1445205170230-053b83016050?w=800&q=80",
  },
  {
    id: 3,
    title: "Urban Street Jacket",
    category: "Men",
    price: "$120.00",
    image: "https://images.unsplash.com/photo-1550614000-4b95d4ebf0b8?w=800&q=80",
  },
  {
    id: 4,
    title: "Silk Summer Blouse",
    category: "Women",
    price: "$65.00",
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&q=80",
  },
  {
    id: 5,
    title: "Signature Crossbody Bag",
    category: "Accessories",
    price: "$195.00",
    image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800&q=80",
  },
  {
    id: 6,
    title: "Tailored Wide Pants",
    category: "Women",
    price: "$78.00",
    image: "https://images.unsplash.com/photo-1509631179647-0c5000642f51?w=800&q=80",
  },
];

export default function Home() {
  return (
    <>
      <nav className="navbar">
        <div className="container nav-container">
          <div className="logo">VOGUE HUNTERS.</div>
          <ul className="nav-links">
            <li><a href="#">New Arrivals</a></li>
            <li><a href="#">Women</a></li>
            <li><a href="#">Men</a></li>
            <li><a href="#">Accessories</a></li>
          </ul>
          <div>
            <button className="btn btn-primary" style={{ padding: '8px 20px' }}>Cart (0)</button>
          </div>
        </div>
      </nav>

      <section className="hero">
        <div className="container" style={{ width: '100%' }}>
          <div className="hero-content">
            <h1 className="hero-title">Discover Your Signature Style</h1>
            <p className="hero-subtitle">
              Explore our latest collection of premium fashion pieces designed to elevate your everyday wardrobe. Redefine elegance with Vogue Hunters.
            </p>
            <button className="btn btn-primary" style={{ padding: '15px 35px', fontSize: '1.1rem' }}>
              Shop Collection
            </button>
          </div>
        </div>
        <img 
          src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=1600&q=80" 
          alt="Fashion Hero" 
          className="hero-image" 
        />
      </section>

      <section className="featured container">
        <h2 className="section-title">Trending Now</h2>
        <div className="product-grid">
          {DUMMY_PRODUCTS.map((product) => (
            <div key={product.id} className="product-card">
              <div className="product-image-container">
                <img src={product.image} alt={product.title} className="product-image" />
                <button className="add-to-cart">Add to Cart</button>
              </div>
              <div className="product-info">
                <div>
                  <h3 className="product-title">{product.title}</h3>
                  <span className="product-category">{product.category}</span>
                </div>
                <div className="product-price">{product.price}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <div className="logo" style={{ marginBottom: '20px' }}>VOGUE HUNTERS.</div>
              <p style={{ color: '#ccc', maxWidth: '250px' }}>
                Elevating your style with premium, curated fashion pieces.
              </p>
            </div>
            <div>
              <h4 className="footer-title">Shop</h4>
              <ul className="footer-links">
                <li><a href="#">New Arrivals</a></li>
                <li><a href="#">Best Sellers</a></li>
                <li><a href="#">Sale</a></li>
              </ul>
            </div>
            <div>
              <h4 className="footer-title">Support</h4>
              <ul className="footer-links">
                <li><a href="#">FAQ</a></li>
                <li><a href="#">Shipping</a></li>
                <li><a href="#">Returns</a></li>
              </ul>
            </div>
            <div>
              <h4 className="footer-title">Newsletter</h4>
              <p style={{ color: '#ccc', marginBottom: '15px' }}>Subscribe for updates and exclusive offers.</p>
              <div style={{ display: 'flex', gap: '10px' }}>
                <input 
                  type="email" 
                  placeholder="Your email" 
                  style={{ padding: '10px 15px', borderRadius: '30px', border: 'none', outline: 'none', width: '100%' }}
                />
                <button className="btn btn-primary" style={{ background: '#333' }}>Join</button>
              </div>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2026 Vogue Hunters. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </>
  );
}
