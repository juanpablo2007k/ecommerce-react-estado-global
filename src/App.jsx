import { UserProvider } from './context/UserContext'
import { CartProvider } from './context/CartContext'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import './App.css'

function App() {
  return (
    <UserProvider>
      <CartProvider>
        <div className="app">
          <Navbar />
          <Home />
        </div>
      </CartProvider>
    </UserProvider>
  )
}

export default App
