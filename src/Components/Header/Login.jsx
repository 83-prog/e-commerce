import React from 'react'
import { Buttons } from '../Btngroups/Buttons'
import '/src/Css/Login.css'



export const Login = () => {
  return (
    <div className='signUpPage'>
    <div className="signUppageContent">
     <h2> Sign Up </h2> 
     <div className='InputFild'>
      <input type='text' placeholder='Enter Name'/> <br/>
      <input type='Email' placeholder='Enter Email'/> <br/>
      <input type='Password' placeholder='Enter Password'/> <br/>
     </div>

      <div className="continueButton">
        <Buttons title="Continue"/>
      </div>

     <h4> Already have an Account ? <span className='loginhere'> Login Here </span> </h4>
     <input type='checkbox'/> By Continuing, I agree to the terms of use & privacy policy.
    </div>
    </div>
  )
}
