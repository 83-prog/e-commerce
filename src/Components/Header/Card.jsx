import React, { useContext } from 'react'
import { ShopContext } from '../Context/ShopContext'
import { Link, useParams } from 'react-router-dom'

export const Card = (props) => {
  let {banner} = props
  const {productVal} = useContext(ShopContext)
  // console.log(productVal)

  const {id} = useParams();

  const product = productVal.find((item)=> item.id === Number(id))

  if(!product){
    console.log(product + "product is showing")
  }



  return (
    <div className='women_div'>
      <div className="womenContent">
        <div className="women_banner">
    <img src={banner} alt='img'/>
        </div>

      <div className="womenImg">

{
  productVal.map((elem, item)=>{
    let {category, id, new_Price, old_Price, productImg, productName, size } = elem
    
     if(props.category === category){
       return(
         <Link to={`/product/${id}`} className='womenProduct' key={item}>
          <div className="womenProductContent">

          <div className="womenProductImg">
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
    </div>
  )
}
