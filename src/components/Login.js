import Header from "./Header"
import { useState, useRef } from "react";
import { checkValidData } from "../utils/validate";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  updateProfile
} from "firebase/auth";
import { auth } from "../utils/firebase";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addUser } from "../utils/userSlice";
const Login = () => {

  const [isSignInForm, setIsSignInForm] = useState(true);
  const [errorMessage, setErrorMessage] = useState(null);
  const navigate = useNavigate()
  const dispatch = useDispatch()

  const name = useRef(null);
  const email = useRef(null);
  const password = useRef(null); 
  const toggleSignInForm = () => {
    setIsSignInForm(!isSignInForm);
  };

  const handleButtonClick =() => {
    const message = checkValidData(email.current.value, password.current.value);
    setErrorMessage(message);
    if (message) return;

    if (!isSignInForm) {
      //SignUp Logic 
      createUserWithEmailAndPassword(auth,
        email.current.value,
        password.current.value)
    .then((userCredential) => {
    // Signed up 
    const user = userCredential.user;
    const{uid, email, displayName,photoURL} = auth.currentUser;
        dispatch(addUser(
          {uid:uid, 
          email:email, 
          displayName:displayName,
          photoURL:photoURL}));
      

    updateProfile(user, {
            displayName: name.current.value,
            photoURL: "https://www.pawlovetreats.com/cdn/shop/articles/pembroke-welsh-corgi-puppy_1000x.jpg?v=1628638716",
          }).then(() => {
      navigate("/Browse")
  
    }).catch((error) => {
    setErrorMessage(error.message);
     });
    
    
    })
    .catch((error) => {
    const errorCode = error.code;
    const errorMessage = error.message;
    setErrorMessage(errorCode + "-" + errorMessage);
    });
     } else {
      // Sign In Logic
      signInWithEmailAndPassword(
        auth,
        email.current.value,
        password.current.value
      )
        .then((userCredential) => {
          // Signed in
          const user = userCredential.user;
          navigate("/Browse")
        })
        .catch((error) => {
          const errorCode = error.code;
          const errorMessage = error.message;
          setErrorMessage(errorCode + "-" + errorMessage);
        });

    }
  }
  return (
    <div >
      <Header/>
      <div className="absolute" >
      < img src ="https://assets.nflxext.com/ffe/siteui/vlv3/d482944d-eab4-4a64-89c9-a07a508a6e42/web/US-en-20250929-TRIFECTA-perspective_aacb0ca6-a123-4989-8138-ed5181752e30_large.jpg"
      alt="netflixLogo"/>
      </div>
      <form  onSubmit={(e) => e.preventDefault()}
      className="w-4/12 absolute p-12 bg-black my-36 mx-auto right-0 left-0 text-white rounded-lg bg-opacity-80">
      <h1 className="font-bold text-3xl py-4">{isSignInForm ? "Sign In" : "Sign Up"}</h1>
      {!isSignInForm &&(
      <input 
      ref={name}
      type="text" 
      placeholder="Full Name" 
      className="p-4 my-4 w-full bg-gray-700"/>
      )}
      <input 
      ref={email}
      type="text" 
      placeholder="Email Address" 
      className="p-4 my-4 w-full bg-gray-700"/>
      <input 
      ref={password}
      type="password" 
      placeholder="Password" 
      className="p-4 my-4 w-full bg-gray-700"/>
      <p> {errorMessage}</p>
     <button
          className="p-4 my-6 bg-red-700 w-full rounded-lg"
          onClick={handleButtonClick}
        >
          {isSignInForm ? "Sign In" : "Sign Up"}
        </button>
      <p  className="py-4 cursor-pointer" onClick={toggleSignInForm} >{isSignInForm ? "New to netflix ? Sign Up Now" : "Already registerd ? Sign In Now"}</p>
    </form>
  
    </div>
  )
}

export default Login