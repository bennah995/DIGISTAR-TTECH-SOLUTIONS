import '../styles/Cart.css'

export default function Cart({cart}){
  if(cart.length === 0){
    return <h3>No items in your cart</h3>
  }

  const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  return(
    <div className="cart">
      <h1>Cart</h1>
      <h3>Total: Kes: {total}</h3>

      {cart.map((items) => (

        <div key={items.id} className="cart-item">
          <img src={items.image} alt={items.name}/>
          <div className="cart-item-info">
            <h3>{items.name}</h3>
            <h4>{items.price}</h4>
            <p>Quantity: {items.quantity}</p>
          </div>
          
        </div>
      ))}

    </div>
  )
}