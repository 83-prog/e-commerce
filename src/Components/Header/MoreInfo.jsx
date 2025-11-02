import React, { useContext, useEffect, useState } from 'react' 
import { ShopContext } from '../Context/ShopContext'
import productVal from '../NewCollection/ProductCollecion'
// productVal



export const MoreInfo = () => {

const contextValue = useContext(ShopContext) 

 const productVal = contextValue.productVal; // array inside context

  if (!productVal) return <p>Loading...</p>; // safety check



// console.log(productVal)


  return (
    <div className='AllproductDiv'>
{/* Top Heading */}

<div className="mainTopHeading">
<div className="topHeadingContent">
<h1> All Products </h1>  
</div>  
</div>
<div className="AllproductValue">



{productVal.map((elem, index)=>{
   let {category, id, new_Price, old_Price, productImg, productName, size } = elem
  return(
    // <h1 key={elem.id}>{elem.id} - {elem.title}</h1>
    <div className="Allproduct">
      <div className="allproductContent">
        <div className="productimg">
          <img src={productImg} alt='img'/>
        </div>
        <div className="productcontent">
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
                {category} 
        </div>
      </div>
    </div>

)

})}
  </div>
</div>
  )
}
