import ProductCard from "../components/ProductCard";
import products from "../data/products";

function Products({addToCart}){
  return(
    <div>
      <h1>Products</h1>
      {products.map((product) => (
        <ProductCard key={product.id} image={product.image} name={product.name} price={product.price} product={product} addToCart={addToCart}/>
      ))}
    </div>
  )
}

export default Products;