import { useNavigate } from "react-router"

export default function Home(){
  const navigate = useNavigate();

  return(
    <div>
      <h1>DIGISTAR TECH SOLUTIONS</h1>
      <p>Welcome to DigiStar Tech Solutions,  we pride our selves in sourcing the best for our consumers.</p>

      <button onClick={() => navigate("/products")} >Browse our products</button>
    </div>
  )
}