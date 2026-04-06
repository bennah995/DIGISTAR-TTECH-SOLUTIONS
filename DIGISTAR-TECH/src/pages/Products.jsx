import ProductCard from "../components/ProductCard";
import products from "../data/products";
import '../styles/Products.css'

function Products({addToCart}){
  return(
    <div>
      <h2>Products</h2>
      <div className="product-grid">
        {products.map((product) => (
          <ProductCard key={product.id} image={product.image} name={product.name} price={product.price} product={product} addToCart={addToCart}/>
        ))}
      </div>
    </div>
  )
}

export default Products;