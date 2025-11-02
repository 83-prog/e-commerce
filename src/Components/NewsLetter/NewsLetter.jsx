import React from 'react'
import './NewsLetter.css'
import {Buttons} from '../Btngroups/Buttons'

export const NewsLetter = () => {
  return (
    <div className='NewsDiv'>
        <div className='NewsMainContent'>
         <div className="NewsHeading">
         <h1> 
        Get Exclusive Offers on Your Email 
        </h1>
  <div className='NewsP_text'>
    <p> Subscribe to our newsletter and stay updated </p>
  </div>
       
       <div className="newsinputdiv">
        <div className="inputDivContent">
           <input type='text' placeholder='Your Email id'/>
           <Buttons title="Subscribe"/>
        </div>
       </div>

            </div>   
            </div>    
    </div>
  )
}
