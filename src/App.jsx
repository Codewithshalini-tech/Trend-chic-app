import React, { useState } from "react";
import "./App.css";

const products = Array.from({ length: 24 }, (_, i) => ({
  id: i + 1,
  name: `Product ${i + 1}`,
  price: Math.floor(Math.random() * 150) + 30,
  img: `https://picsum.photos/seed/product${i + 1}/500/500`,
}));

const testimonials = Array.from({ length: 6 }, (_, i) => ({
  id: i + 1,
  name: ["Riya", "Aman", "Neha", "Rahul", "Sneha", "Karan"][i],
  text: [
    "Best quality & fast delivery",
    "Affordable & trendy",
    "Excellent support",
    "Love the collections",
    "Premium look",
    "Very stylish",
  ][i],
  img: `https://picsum.photos/seed/testimonial${i + 1}/150/150`,
}));

export default function App() {
  const [cart, setCart] = useState([]);
  const addToCart = (item) => setCart([...cart, item]);

  const Section = ({ id, title, items }) => (
    <section id={id} className="products">
      <h2>{title}</h2>
      <div className="product-grid">
        {items.map((item) => (
          <div className="product-card" key={item.id}>
            <img src={item.img} alt={item.name} />
            <h3>{item.name}</h3>
            <p>${item.price}</p>
            <button onClick={() => addToCart(item)}>Add to Cart</button>
          </div>
        ))}
      </div>
    </section>
  );

  return (
    <div className="app">
      {/* NAVBAR */}
      <header className="navbar">
  <h2 className="logo">TrendChic</h2>
  <nav className="nav-links">
    <a href="#hero">Home</a>
    <a href="#deals">Deals</a>
    <a href="#trending">Trending</a>
    <a href="#new-arrivals">New Arrivals</a>
    <a href="#best-sellers">Best Sellers</a>
    <a href="#brands">Brands</a>
    <a href="#testimonials">Testimonials</a>
    <a href="#faq">FAQ</a>
    <a href="#careers">Careers</a>
    <span className="cart-count">Cart ({cart.length})</span>
  </nav>
</header>


      {/* HERO */}
      <section id="hero" className="hero">
        <div className="hero-text">
          <h1>India’s Largest Online Fashion Store</h1>
          <p>Luxury brands, daily fashion & festival collections.</p>
          <button>Shop Now</button>
        </div>
      </section>

      {/* BIG SALE */}
      <section id="deals" className="products">
        <h2>Big Billion Fashion Sale</h2>
        <p style={{ fontSize: 22 }}>Up to 70% Off on Top Brands</p>
        <button style={{ padding: "15px 45px", borderRadius: 35, background: "#7c3aed", color: "#fff", border: "none" }}>
          Start Shopping
        </button>
      </section>

      <Section id="trending" title="Deal of the Day" items={products.slice(0, 6)} />
      <Section id="new-arrivals" title="Trending Now" items={products.slice(6, 12)} />
      <Section id="best-sellers" title="New Arrivals" items={products.slice(12, 18)} />
      <Section id="brands" title="Best Sellers" items={products.slice(18, 24)} />

      {/* TESTIMONIALS */}
      <section id="testimonials" className="products">
        <h2>What Customers Say</h2>
        <div className="product-grid">
          {testimonials.map((t) => (
            <div key={t.id} className="product-card">
              <img src={t.img} alt={t.name} style={{ borderRadius: "50%", height: "150px", objectFit: "cover" }} />
              <p>{t.text}</p>
              <h3>- {t.name}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="products">
        <h2>Frequently Asked Questions</h2>
        <div className="product-grid">
          <div className="product-card"><h3>Return Policy?</h3><p>7 days easy return.</p></div>
          <div className="product-card"><h3>Delivery Time?</h3><p>3–5 Business Days.</p></div>
          <div className="product-card"><h3>COD Available?</h3><p>Yes, across India.</p></div>
          <div className="product-card"><h3>Original Products?</h3><p>100% authentic.</p></div>
        </div>
      </section>

      {/* CAREERS */}
      <section id="careers" className="products">
        <h2>Careers at TrendChic</h2>
        <p style={{ fontSize: 20 }}>Join India’s fastest growing fashion startup.</p>
        <button style={{ padding: "14px 40px", borderRadius: 30, background: "#7c3aed", color: "#fff", border: "none" }}>
          Apply Now
        </button>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <h3>TrendChic</h3>
        <p>Corporate Office: New Delhi, India</p>
        <p>Support | Careers | Blog | Investors | Privacy | Terms</p>
        <p>© 2025 TrendChic Pvt Ltd. All Rights Reserved.</p>
      </footer>
    </div>
  );
}
