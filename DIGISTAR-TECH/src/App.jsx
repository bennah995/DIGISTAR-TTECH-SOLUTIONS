import { Routes, Route } from "react-router"
import Home from "./pages/Home"
import Products from "./pages/Products"
import Cart from "./pages/Cart"
import Navbar from "./components/Navbar"
import { useState } from "react"


function App() {
  const [cart, setCart] = useState([]);

  function addToCart(product){
    // checking to see if a product exists
    const exists = cart.find((item) => item.id === product.id);

    if(exists){
      setCart(cart.map((item) => 
        item.id === product.id ? {...item, quantity: item.quantity + 1} : item
      ))
    } else {
      setCart([...cart, {...product, quantity: 1}])
    }

  }

  return(
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/products" element={<Products addToCart={addToCart} />} />
        <Route path="/cart" element={<Cart cart={cart}/>} />
      </Routes>
    </>
  )
}

export default App;