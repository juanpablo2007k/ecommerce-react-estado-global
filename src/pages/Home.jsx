import { useState } from 'react'
import ProductList from '../components/ProductList'
import Cart from '../components/Cart'
import './Home.css'

const sampleProducts = [
  {
    id: 1,
    name: 'Laptop Pro',
    description: 'Laptop potente para profesionales',
    price: 1200,
    image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&h=300&fit=crop'
  },
  {
    id: 2,
    name: 'Auriculares Premium',
    description: 'Sonido de alta calidad con cancelacion activa',
    price: 350,
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop'
  },
  {
    id: 3,
    name: 'Monitor UltraWide',
    description: 'Pantalla 34 pulgadas para productividad maxima',
    price: 600,
    image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&h=300&fit=crop'
  },
  {
    id: 4,
    name: 'Teclado Mecanico',
    description: 'Switches de alta durabilidad y RGB personalizable',
    price: 180,
    image: 'https://images.unsplash.com/photo-1587829191301-dc798b83add3?w=400&h=300&fit=crop'
  },
  {
    id: 5,
    name: 'Mouse Inalambrico',
    description: 'Precision laser con bateria de larga duracion',
    price: 80,
    image: 'https://images.unsplash.com/photo-1527814050087-3793815479db?w=400&h=300&fit=crop'
  },
  {
    id: 6,
    name: 'Webcam 4K',
    description: 'Video ultra nítido para videoconferencias',
    price: 250,
    image: 'https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=400&h=300&fit=crop'
  }
]

function Home() {
  const [showCart, setShowCart] = useState(false)

  return (
    <main className="home">
      <div className="home-container">
        {showCart ? (
          <div className="view-wrapper">
            <button
              className="back-btn"
              onClick={() => setShowCart(false)}
            >
              Volver a productos
            </button>
            <Cart />
          </div>
        ) : (
          <div className="view-wrapper">
            <section className="hero">
              <h2>Bienvenido a TiendaApp</h2>
              <p>Encuentra los mejores productos de tecnologia</p>
            </section>
            
            <div className="products-section">
              <h2>Productos Disponibles</h2>
              <ProductList products={sampleProducts} />
            </div>
            
            <button
              className="floating-cart-btn"
              onClick={() => setShowCart(true)}
            >
              Ver Carrito
            </button>
          </div>
        )}
      </div>
    </main>
  )
}

export default Home
