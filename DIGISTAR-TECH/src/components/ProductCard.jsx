import '../styles/ProductCard.css'
function ProductCard({image, name, price, product, addToCart}){
  return(
    <div className="product-card">
      <img src={image} alt={name}/>
      <p><strong>{name}</strong></p>     
      <p><i>Kes.{price}</i></p>

      <button onClick={() => addToCart(product)}>Add to Cart</button>
    </div>
  )
}

export default ProductCard;