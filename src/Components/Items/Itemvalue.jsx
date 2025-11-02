import React, { useEffect, useState } from 'react'
import Items from './item'
import { Link, useParams } from 'react-router-dom'
// import { useNavigate, useParams } from 'react-router-dom'
// import { useState } from 'react'

export const Itemvalue = () => {
//   console.log(props)
//  const productVal = useParams()

//  console.log(productVal)

const [product, setProduct] = useState([])
// console.log("Product Array:", product)
function fatchproduct(){
   setProduct(Items)
}

useEffect(()=>{
fatchproduct();
}, [])


  return (
    <div className='productHandleDiv'>
     <div className="topProductHeading">
       <div className='productHead'>
        <div className='line'>
        <h1> Popular in women </h1>
            </div> 
        </div> 
     </div>

  <div className='proHandle'>

    {   
    product.map((elem, i)=>{
        // console.log(elem)
        // console.log(i)
        return(
          <Link to={`/product/${elem.id}`} key={i} className='productDiv'>
             <div className='product_div-content'>
             <div className='product_img'>
            <img src={elem.productImg}/>
            </div>
          <h3>{elem.productName}</h3>
          <p>Price: ₹{elem.productPrice}</p>
          <p>Size: {elem.size}</p>
          <hr />
        </div>
                </Link>   
               
            )
        })
    }

    </div>

    </div>
  )
}
