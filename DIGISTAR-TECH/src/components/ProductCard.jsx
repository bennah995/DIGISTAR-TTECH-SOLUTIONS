function ProductCard({image, name, price}){
  return(
    <div>
      <img src={image} alt={name}/>
      <h3>{name}</h3>
      <h4>{price}</h4>

      <button>Add to Cart</button>
    </div>
  )
}

export default ProductCard;