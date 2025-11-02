import React, { useContext, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { CardOption } from '../../CardOption/CardOption';
import { FaBagShopping } from "react-icons/fa6";
import { ShopContext } from '../Context/ShopContext';
import './LoginBtn.css';

export const LoginBtn = () => {

  const {getTotalItem} = useContext(ShopContext);

    const navigate = useNavigate();


    const [first, setfirst] = useState("login")
    // console.log(first)
let butEffect=(val)=>{
    console.log(val)
  setfirst(
   val
  )
  navigate("/login")
}


  return (
    <div style={{display: "flex", gap: "20px", alignItems: "center"}} className='LoginValueContent'>
      
      <div onClick={()=>navigate('/cardoption')} style={{color: "orange", fontSize: "1.2em", cursor: "pointer"}} className="iconDiv">
       <FaBagShopping  />
       <span className='TotalNum'> {getTotalItem()} </span>
      </div>
 
    <div className="loginSignup"> 
 <div className='login'>
  <button className={first === "login"?"btnActive": ""} onClick={()=>butEffect("login")}> Login </button>  
  {/* <button className={first === "signUp"?"btnActive": ""} onClick={()=>butEffect("signUp")}> Sign Up </button>   */}
</div>   
</div>
    </div>
  )
}
