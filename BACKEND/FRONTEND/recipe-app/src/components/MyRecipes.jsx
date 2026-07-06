import React from 'react'
import axios from 'axios';
import { FaHeart } from 'react-icons/fa';
import {HiMiniPencilSquare} from 'react-icons/hi2';
import {MdDeleteOutline} from 'react-icons/md';

const MyRecipes = () => {
  const [recipes, setRecipes] = React.useState([]);
  React.useEffect(() => {
    const fetchRecipes = async () => {
      const user= JSON.parse(localStorage.getItem("user"));
      if(!user){
        return;
      }
      const {data} = await axios.get(`http://localhost:5000/recipes`);
      const myRecipes = data.filter(recipe => recipe.createdBy === user.id);
      setRecipes(myRecipes);
    }
    fetchRecipes();
  }, []);
  const onDeleteRecipe = async (id) => {
 
      await axios.delete(`http://localhost:5000/recipes/${id}`)
      .then(response => {
        console.log('Recipe deleted:', response.data);
        setRecipes(prevRecipes => prevRecipes.filter(recipe => recipe._id !== id));
      })
    }

  return (
    <div className="recipes-container">
          <h2>My Recipes</h2>
          {
            recipes.length === 0 ? (
            <p>You have not created any recipes yet.</p>
          ) : (
          <div className="cards-wrapper">
            {recipes?.map(recipe => (
              <div key={recipe?._id} className="recipe-card">
                <img className="w-100" src={`http://localhost:5000/public/images/${recipe?.coverImage}`} alt={recipe?.title} />
                <h4>{recipe?.title}</h4>     
                <p> {recipe?.ingredients}</p>
                <small> {recipe?.instructions}</small>
                  <FaHeart className="icons" />

                  <div className="mt-2 icons-down">
                    <a href={`/editRecipe/${recipe?._id}`}> <HiMiniPencilSquare className='icon'/></a>
                    <MdDeleteOutline onClick={()=>onDeleteRecipe(recipe._id)} className='icon' />
                  </div>
               </div>
              ))} 
          </div>
            )
          }
      </div>
        )
}

export default MyRecipes