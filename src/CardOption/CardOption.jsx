import React, { useContext } from 'react'
import './CardOption.css'
import { ShopContext } from '../Components/Context/ShopContext'

export const CardOption = () => {
  const {getTotalAmount, productVal, cartItems, removeFromcart } = useContext(ShopContext);

  return (
    <div className='cardOption'>

      {/* Top Heading Row */}
      <div className="topHeadingValue">
        <h4>Product</h4>
        <h4>Title</h4>
        <h4>Price</h4>
        <h4>Quantity</h4>
        <h4>Total</h4>
        <h4>Remove</h4>
      </div>

      {/* Product Rows */}

      <div className="cardBody">
        {productVal.map((elem) => {
          if (cartItems[elem.id] > 0) {
            return (
              <div className='cartRow' key={elem.id}>
                <div className='cartImg'>
                  <img src={elem.productImg} alt='product' />
                </div>
                <div className='cartTitle'>
                  <h4>{elem.productName}</h4>
                </div>
                <div className='cartPrice'>
                  <h4>₹{elem.new_Price}</h4>
                </div>
                <div className='cartQty'>
                  <h4>{cartItems[elem.id]}</h4>
                </div>
                <div className='cartTotal'>
                  <h4>₹{elem.new_Price * cartItems[elem.id]}</h4>
                </div>
                <div className='cartRemove'>
                  <button onClick={() => removeFromcart(elem.id)}>Remove</button>
                </div>
              </div>
            )
          }
          return null;
        })}
      </div>

<div className="subTotalVal">
 <div className="subTotalValueContent">
   <div className="subTotalleft">
    <h2> Cart Totals </h2>
    <div className="subLeftContent">
    <div className="subTotalValue">
    <h4> SubTotal: </h4>
    <div className='SubTotal'> ₹{getTotalAmount()} </div>   
    </div>  

   <div className="shoppingFree">
    <h4> Shopping Fee:  </h4>
    <div className="Shopingfee">
      Free
    </div>
   </div>

   <div className="TotalVal">
    <h4> Total </h4>
    <div className="Total">
       ₹{getTotalAmount()}
    </div>
   </div>

<div className="ProcedToCheckOut">
 <button> PROCEED TO CHECKOUT </button>
</div>



    </div>
    </div>
    <div className="subTotalRight">
     <h4> If you have a promo code, Enter it here </h4>
     <div className="promoInput">
    <input type="text" placeholder='Enter Promo'/>  
    </div>
    <button> Submit </button> 
    </div>   
  </div> 
</div>



    </div>
  )
}
