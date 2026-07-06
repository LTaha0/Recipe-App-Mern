import  { useState } from 'react'
import { useNavigate } from 'react-router-dom';
import axios from 'axios';

const AddRecipe = () => {
  const [recipe,setRecipe] = useState({
    title:'',
    ingredients:'',})
    const navigate = useNavigate();
  const onHandelChange = (e) => {
    console.log(e.target.files?.[0])
    let  val;
    if(e.target.name === 'ingredients' ){
      val = e.target.value.split(',')
    }else if(e.target.name === 'coverImage'){
      val = e.target.files[0]
    }else{
      val = e.target.value
    }
    setRecipe({
      ...recipe,
      [e.target.name]: val
    })
  }
  const onHandelSubmit =async (e) => {
    e.preventDefault();
    console.log(recipe);
    try {
      const formData = new FormData();
      formData.append('title', recipe.title);
      formData.append('ingredients', recipe.ingredients);
      formData.append('instructions', recipe.instructions);
      if( recipe.coverImage){
        formData.append('coverImage', recipe.coverImage);
      }
      console.log("sending form data:", recipe);
       await axios.post('http://localhost:5000/recipes', formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
          "Authorization": `Bearer ${localStorage.getItem("token")}`     
          }
      })
      navigate('/')
    } catch (error) {
      console.error('Error adding recipe:', error);
    }
  }
  return (
    <>
     <form onSubmit={onHandelSubmit} className="input-form w-50 m-auto " >
          <input onChange={onHandelChange}  name='title' className='form-control mt-3' type="text" placeholder="Title" />
          <textarea onChange={onHandelChange} rows="4" name='ingredients' className='form-control mt-3' placeholder="Ingredients" />
          <textarea onChange={onHandelChange} rows="4" name='instructions' className='form-control mt-3' placeholder="Instructions" />
          <label className='mt-3'>Add Image</label>
          <input onChange={onHandelChange}  name='coverImage' className='form-control mt-3' type="file" placeholder="Image URL" />
          <button className='button w-100 mt-3' type="submit">Add Recipe</button>
      </form>
    </>
  )
}

export default AddRecipe