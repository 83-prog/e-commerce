import React from 'react'
import './Offers.css';
import sliderImg1 from '/src/assets/img/offerSlider1.avif'
import sliderImg2 from '/src/assets/img/offerSlider2.avif'
import sliderImg3 from '/src/assets/img/offerSlider3.avif'
import sliderImg4 from '/src/assets/img/offerSlider4.avif'
import {Carousel} from 'antd'
import {Buttons} from '../Btngroups/Buttons'



export const Offers = () => {
  return (
    <div className='OffersMain_div'>

<div className='Off-Top_heading'>
    Related Offers
</div>    

<Carousel autoplay>
<div>
<div className='slider_img'>
 <img src={sliderImg1} alt='img'/>   
<div className='img_text'>
<h1> Exclusive Offers for you </h1>
<p> Only on Best Sellers Products  </p>
{/* <button> Check Now </button> */}
<Buttons title="Check Now"/>
</div>   
    </div>    
</div> 

<div>
<div className='slider_img'>
 <img src={sliderImg2} alt='img'/>   
<div className='img_text'>
<h1> Exclusive Offers for you </h1>
<p> Only on Best Sellers Products  </p>
{/* <button> Check Now </button> */}
<Buttons title="Check Now"/>
</div>    
    </div>    
</div> 

<div>
<div className='slider_img'>
 <img src={sliderImg3} alt='img'/>   
<div className='img_text'>
<h1> Exclusive Offers for you </h1>
<p> Only on Best Sellers Products  </p>
{/* <button> Check Now </button> */}
<Buttons title="Check Now"/>
</div>   
    </div>    
</div>

<div>
<div className='slider_img'>
 <img src={sliderImg4} alt='img'/> 

<div className='img_text'>
<h1> Exclusive Offers for you </h1>
<p> Only on Best Sellers Products  </p>
{/* <button> Check Now </button> */}
<Buttons title="Check Now"/>
</div>

    </div>    
</div>

</Carousel>

    </div>
  )
}

