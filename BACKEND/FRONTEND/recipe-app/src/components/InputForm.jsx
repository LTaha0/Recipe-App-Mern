
import { useState } from 'react';
import axios from 'axios';

const InputForm = () => {
  const [email,setEmail]= useState("")
    const [password,setPassword]= useState("")
    const [isSignUp,setIsSignUp]= useState(false)
    const [error,setError]= useState("")
    const [success,setSuccess]= useState("")
  const handleSubmit =async (e) => {
    
    e.preventDefault();
    let endpoint = isSignUp ? "register" : "signin";
    await axios.post(`http://localhost:5000/user/${endpoint}`, { email, password })
      .then((res) => {
        console.log(res.data);
        localStorage.setItem("token", res.data.token);
        localStorage.setItem("user", JSON.stringify(res.data.user));
        setSuccess(res.data.message);
      })
      .catch((err) => {
        setError(err.response.data.message);
        console.log(err.response.data.message);
      });
  }
  return (
    <>
      
        <form className="input-form" onSubmit={handleSubmit}>
          <input onChange={(e)=>setEmail(e.target.value)} name='email' className='form-control mt-3' type="email" placeholder="Email" />
          <input onChange={(e)=>setPassword(e.target.value)} name='password' className='form-control mt-3' type="password" placeholder="Password" />
          <div className='text-center mt-3'>
            <button className='button w-100' type="submit">{isSignUp ? "Sign Up" : "Sign In"}</button>
          </div>
          <h5 className="error">{(error!="") && error}</h5>
          <h5 className="success">{(success!="") && success}</h5>
          <p onClick={()=>setIsSignUp(!isSignUp)} className='mt-3'>{(isSignUp) ? "Already have an account?" : "Don't have an account?"}</p>
        </form>
    </>
  )
}

export default InputForm