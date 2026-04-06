import { useNavigate } from "react-router"
import '../styles/Home.css'

export default function Home(){
  const navigate = useNavigate();

  return(
  <div className="home">
    <div className="hero">
      <h1>DIGISTAR TECH SOLUTIONS</h1>
      <p>Welcome to DigiStar Tech Solutions, we pride ourselves in sourcing the best for our consumers.</p>
      <button onClick={() => navigate("/products")}>Browse our products</button>
    </div>
  </div>
  )
}