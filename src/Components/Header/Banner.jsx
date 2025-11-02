import React from 'react'
import { Buttons } from '../Btngroups/Buttons'

export const Banner = () => {
  return (
      <div className='heroBanner'>
    <div className='heroBannercontent'>
     <div className='heroLeft'>
      <h1> 
       Spending <br/> Smarter is now <br/> your habbit 
        </h1>

       <div className='ptext'>
        <p>
        Lorem ipsum dolor sit amet consectetur, adipisicing elit. Eveniet laudantium impedit reprehenderit
        </p>
       </div>

      <div className="btnhandle">
        <Buttons title="Get Started"/>
        {/* <Buttons title="click me more"/> */}
        {/* <Buttons title="Get Started"/> */}

      </div>


      </div>

      <div className='heroRight'>
        
      </div> 
    </div>
    </div>
  )
}
