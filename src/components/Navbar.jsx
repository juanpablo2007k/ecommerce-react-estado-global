import { useContext, useState } from 'react'
import { UserContext } from '../context/UserContext'
import { CartContext } from '../context/CartContext'
import './Navbar.css'

function Navbar() {
  const { user, login, logout } = useContext(UserContext)
  const { getTotalItems } = useContext(CartContext)
  const [showCart, setShowCart] = useState(false)

  const handleLogin = () => {
    login({ id: 1, name: 'Usuario', email: 'usuario@example.com' })
  }

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-logo">
          <h1>TiendaApp</h1>
        </div>
        
        <div className="navbar-menu">
          <button className="cart-button" onClick={() => setShowCart(!showCart)}>
            Carrito ({getTotalItems()})
          </button>
          
          {user ? (
            <div className="user-section">
              <span className="user-name">Hola, {user.name}</span>
              <button className="logout-btn" onClick={logout}>
                Cerrar sesion
              </button>
            </div>
          ) : (
            <button className="login-btn" onClick={handleLogin}>
              Iniciar sesion
            </button>
          )}
        </div>
      </div>
    </nav>
  )
}

export default Navbar
