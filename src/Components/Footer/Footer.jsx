import React from 'react'
import './Footer.css'
import footerLogo from '/src/assets/img/logo.png'
import { Link } from 'react-router-dom'

export const Footer = () => {
  return (
    <div className='FooterDiv'>
        <div className='footer_div-content'>
        
        <div className='footerContent'>
         <div className="topValue">
         <img src={footerLogo} alt='img'/>    
        </div> 
        
        <div className="footerText">
            <p>
                Lorem ipsum dolor sit amet consectetur
            </p>
            <p>
                Phone: (405) 555-0128
            </p>
            <p>
                Mail: info@learningonline.com
            </p>
        </div>
        </div>

        <div className='footerContent'>
           <div className="topValue">
       <div className="footerTopHeading">
        <h4>
            Support
        </h4>
       </div>
       <Link> Contact </Link>
       <Link> FAQs </Link>
       <Link> Pricing Plans </Link>
       <Link> Sitemap </Link>
        </div>   
        </div>


        <div className='footerContent'>
          <div className="topValue">
              <div className="footerTopHeading">
        <h4>
            Quick Links
        </h4>
       </div>
          <Link> Jobs </Link>
       <Link> Courses </Link>
       <Link> Paid Training </Link>
       <Link> Blog </Link>
        </div>    
        </div>

        <div className='footerContent'>
          <div className="topValue">
              <div className="footerTopHeading">
        <h4>
            Category
        </h4>
       </div>
          <Link> Graphics </Link>
       <Link> Programming </Link>
       <Link> eCommerce </Link>
       <Link> Freelancing </Link>
        </div>    
        </div> 

        </div>
    </div>
  )
}
