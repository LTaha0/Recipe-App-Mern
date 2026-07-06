
import logo from '../assets/logo.png'
import "../App.css";
import { useState , useEffect} from 'react';
import Modal from './Modal';
import InputForm from './InputForm';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  let token = localStorage.getItem("token");
  const[isLoggedIn,setIsLoggedIn]=useState(token?true:false);
  useEffect(()=>{

    setIsLoggedIn(token?true:false);
  },[token])
  const checkLogin = () => {
    if(token){
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      setIsLoggedIn(false);
    } else {
        setIsOpen(true);
    }
  
  }
  const closeModal = () => {
    setIsOpen(false);
  }
  const handleProtectedRoute = (e) => {
    if(!isLoggedIn){
      e.preventDefault();
      setIsOpen(true);
    }}

  return (
    <>
    <header>
      <nav className="navbar">
        <div className="logo">
          <img src={logo} alt="Logo" />
        </div>
        <ul className="nav-links">
          <li><a href="/">Home</a></li>
          <li onClick={handleProtectedRoute}><a href={isLoggedIn?'myRecipes':'/'}>MyRecipes</a></li>
          <li onClick={handleProtectedRoute}><a href={isLoggedIn?'myFavorites':'/'}>Favourites</a></li>
          <button onClick={checkLogin}>{(isLoggedIn)?'Logout':'Login'}</button>
        </ul>
      </nav>
    </header>
    {isOpen && <Modal onClose={closeModal} > <InputForm /> </Modal>}
    </>
  )
}

export default Navbar