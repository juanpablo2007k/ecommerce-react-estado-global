import { useContext } from 'react'
import { CartContext } from '../context/CartContext'
import './Cart.css'

function Cart() {
  const { cart, removeFromCart, updateQuantity, getTotalPrice, clearCart } = useContext(CartContext)

  if (cart.length === 0) {
    return (
      <div className="cart-empty">
        <p>Tu carrito esta vacio</p>
      </div>
    )
  }

  return (
    <div className="cart-container">
      <h2>Carrito de compras</h2>
      
      <div className="cart-items">
        {cart.map(item => (
          <div key={item.id} className="cart-item">
            <div className="item-details">
              <h4>{item.name}</h4>
              <p className="item-price">${item.price}</p>
            </div>
            
            <div className="item-quantity">
              <button
                onClick={() => updateQuantity(item.id, item.quantity - 1)}
                className="qty-btn"
              >
                -
              </button>
              <input
                type="number"
                value={item.quantity}
                onChange={(e) => updateQuantity(item.id, parseInt(e.target.value) || 1)}
                className="qty-input"
              />
              <button
                onClick={() => updateQuantity(item.id, item.quantity + 1)}
                className="qty-btn"
              >
                +
              </button>
            </div>
            
            <span className="item-subtotal">
              ${(item.price * item.quantity).toFixed(2)}
            </span>
            
            <button
              onClick={() => removeFromCart(item.id)}
              className="remove-btn"
            >
              Eliminar
            </button>
          </div>
        ))}
      </div>
      
      <div className="cart-footer">
        <div className="cart-total">
          <h3>Total: ${getTotalPrice().toFixed(2)}</h3>
        </div>
        
        <div className="cart-actions">
          <button className="checkout-btn">Proceder al pago</button>
          <button className="clear-btn" onClick={clearCart}>Vaciar carrito</button>
        </div>
      </div>
    </div>
  )
}

export default Cart
