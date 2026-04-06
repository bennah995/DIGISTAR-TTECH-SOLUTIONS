import { Link } from "react-router"
import '../styles/Navbar.css'

export default function Navbar(){
  return(
      <nav className="navbar">
        <span className="brand">DIGISTAR</span>
        <div className="navLinks">
          <Link to="/">Home</Link>
          <Link to="/products">Products</Link>
          <Link to="/cart">Cart</Link>
        </div>       
      </nav>

  )
}