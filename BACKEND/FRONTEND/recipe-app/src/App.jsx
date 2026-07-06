import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import './App.css';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import MyFavRecipes from './components/MyFavRecipes';
import MyRecipes from './components/MyRecipes';
import AddRecipe from './components/AddRecipe';
import EditRecipe from './pages/EditRecipe';

function App() {
  return (
  <>
    <BrowserRouter>
    <Navbar/>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/myRecipes" element={<MyRecipes />} />
        <Route path="/myFavorites" element={<MyFavRecipes />} />
        <Route path="/addRecipe" element={<AddRecipe />} />
        <Route path="/editRecipe/:id" element={<EditRecipe />} />
      </Routes>
    </BrowserRouter>
    <Footer/>
  </>
  );
}

export default App;