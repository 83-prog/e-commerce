import React, { useContext } from 'react'
import { ShopContext } from '../Context/ShopContext'
import { Link, useParams } from 'react-router-dom'

export const About = (props) => {
  console.log(props)

  const {id} = useParams();

  const {productVal} = useContext(ShopContext)
  // console.log(newPro)

const product = productVal.find((item)=> item.id === Number(id))

if(!product){
  console.log("My Products is showing")
}

console.log(product + "Its my product")

  return (
    <div className='MansProduct'>
      <div className="banner_img">
      <img src={props.banner} />
      </div>

<div className="menProducthandle">

     {
      productVal.map((elem, item)=>{
        let {category, id, new_Price, old_Price, productImg, productName, size} = elem

        // console.log(elem.category)
        if(props.category === category){
          return(
          <Link to={`/product/${id}`} key={item} className='MenProduct'>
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
            
          </Link>
          )
        }  
        
      })
     }

      </div>

    </div>
  )
}
