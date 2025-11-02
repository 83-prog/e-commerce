import React, { useContext } from 'react'
import { ShopContext } from '../Context/ShopContext'
import { useParams } from 'react-router-dom'

export const Product = (props) => {
  let {banner} = props

  const {productVal} = useContext(ShopContext)

  

  return (
    <div className='kidsProduct'>
      <div className="kidsProduct-content">
        <div className="kids-banner-img">
    <img src={banner} alt='img'/>
        </div>

     <div className="kidsProducthandle">
       {
      productVal.map((elem, item)=>{
        let {category, id, new_Price, old_Price, productImg, productName, size} = elem

        // console.log(elem.category)
        if(props.category === category){
          return(
          <div key={item} className='MenProduct'>
            <div className='men_product-content'>
            <div className="divmenproductimg">
              <img src={productImg} alt='img'/>
              </div> 

              <div className="imgcontent">
                <div className="productHeading">
                  <h4> {productName} </h4>
                </div>
                <div className="sizeVal">
                  <p> {size} </p>
                </div>
                <div className="priceVal">
                Price: 
                <span className='new_price'> {new_Price} </span> 
                <span className='old_price'> {old_Price} </span>
                </div>
              </div>

          {category}
              </div>
            
          </div>
          )
        }  
        
      })
     }
     </div>

             
      </div>
    </div>
  )
}
