import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'

import logo from '/src/assets/img/logo.png'
import { LoginBtn } from '../LoginValue/LoginBtn'
import { Footer } from '../Footer/Footer'


export const Navbar = () => {

    const links = [
        {
          title: "Home",
          path: "/"  
        },
        {
          title: "Men",
          path: "/men"  
        },
        {
          title: "Women",
          path: "/women"  
        },
        {
          title: "Kids",
          path: "/kids"  
        },

     {
          title: "All Products",
          path: "/allproduct"  
        },
        
             {
          title: "Contect",
          path: "/contect"  
        },

        //      {
        //   title: "ShopCategory",
        //   path: "/mens"  
        // },

    ]

    // console.log(links) 

 // active class Effect //

const [effect, setEfect] = useState("Home")
let ActiveEffect =(title)=>{
    setEfect(title)
}

let navigate = useNavigate();


  return (
    
      <div className='navbarhandle'>

      <div className="SiteLogo">
      <img onClick={()=>navigate('/')} style={{cursor: "pointer"}} src={logo}/>
      </div>

        <div className="navbar">
    {
        links.map((elem, index)=>
                    <Link key={index} to={elem.path} className={effect === elem.title? "active": ""} onClick={()=>ActiveEffect(elem.title)}>
                    {elem.title}
                    </Link>    
            )}
                </div> 

{/* Login SignUp */}

<LoginBtn/>



</div>

    



  )
}
