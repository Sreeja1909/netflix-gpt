import Header from "./Header"
import { useState } from "react";
const Login = () => {

  const [isSignInForm, setIsSignInForm] = useState(true);

  const toggleSignInForm = () => {
    setIsSignInForm(!isSignInForm);
  };
  return (
    <div >
      <Header/>
      <div className="absolute" >
      < img src ="https://assets.nflxext.com/ffe/siteui/vlv3/d482944d-eab4-4a64-89c9-a07a508a6e42/web/US-en-20250929-TRIFECTA-perspective_aacb0ca6-a123-4989-8138-ed5181752e30_large.jpg"
      alt="netflixLogo"/>
      </div>
      <form className="w-4/12 absolute p-12 bg-black my-36 mx-auto right-0 left-0 text-white rounded-lg bg-opacity-80">
      <h1 className="font-bold text-3xl py-4">{isSignInForm ? "Sign In" : "Sign Up"}</h1>
      {!isSignInForm &&(
      <input 
      type="text" 
      placeholder="Full Name" 
      className="p-4 my-4 w-full bg-gray-700"/>
      )}
      <input 
      type="text" 
      placeholder="Email Address" 
      className="p-4 my-4 w-full bg-gray-700"/>
      <input 
      type="password" 
      placeholder="Password" 
      className="p-4 my-4 w-full bg-gray-700"/>
     <button
          className="p-4 my-6 bg-red-700 w-full rounded-lg"
          
        >
          {isSignInForm ? "Sign In" : "Sign Up"}
        </button>
      <p  className="py-4 cursor-pointer" onClick={toggleSignInForm} >{isSignInForm ? "New to netflix ? Sign Up Now" : "Already registerd ? Sign In Now"}</p>
    </form>
  
    </div>
  )
}

export default Login