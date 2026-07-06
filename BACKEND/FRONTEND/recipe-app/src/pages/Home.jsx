import image_3 from "../assets/image_3.png";
import "../App.css";
import AllRecipies from "../components/AllRecipies";
import { useNavigate } from "react-router-dom";
import { useState } from "react";
import Modal from "../components/Modal";
import InputForm from "../components/InputForm";
const Home = () => {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const addRecipe = () => {
    let token = localStorage.getItem("token");
    if (!token) {
      setIsOpen(true);
      return;
    }
    navigate('/addRecipe');
  }
  return (
    <div>
      <section className="home">
        <div className="left">
          <h1>Share Your Favorite Recipe with the World</h1>
          <p>
            Join our community of food lovers and share your favorite recipes
            with the world. Whether it's a family secret or a new creation, we
            want to see it!
          </p>
          <button onClick={addRecipe}>Share Your Recipe</button>
        </div>
        <div className="right">
          <img src={image_3} alt="Recipe" />
        </div>
        
      </section>
      <div className="bg">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 1440 320"
        >
          <path
            fill="#ff9560"
            fillOpacity="1"
            d="M0,160L60,170.7C120,181,240,203,360,197.3C480,192,600,160,720,165.3C840,171,960,213,1080,208C1200,203,1320,149,1380,122.7L1440,96L1440,320L0,320Z"
          />
        </svg>
      </div>
       {isOpen && <Modal onClose={()=>setIsOpen(false)} > <InputForm /> </Modal>}
      <AllRecipies/>
    </div>
  )
}

export default Home