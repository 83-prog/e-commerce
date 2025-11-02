import React, {createContext, useState} from 'react'
// import newPro from '../NewCollection/NewCollection'
import productVal from '../NewCollection/ProductCollecion';


export const ShopContext = createContext(null) 

const getDefaultCard=()=>{
    let cart = {};
  for(let i = 0; i< productVal.length+1; i++){
      cart[i] = 0
  }
  return cart;
}

const ShopContextProvider = (props) =>{
    const [cartItems, setCartItems] = useState(getDefaultCard()) 
    
    const addcartItem =((itemId)=>{
        setCartItems((prev)=>({...prev,[itemId]: prev[itemId]+1}))
        console.log(cartItems)
    })
    
    const removeFromcart =((itemId)=>{
        setCartItems((prev)=>({...prev,[itemId]: prev[itemId]-1}))
    })
    
    const getTotalAmount =()=>{
      let totalAmount = 0;
      for(const item in cartItems){
        // console.log(item)
        // console.log(cartItems)
        if(cartItems[item]>0){
          let itemInfo = productVal.find((product)=>product.id === Number(item))
          totalAmount += itemInfo.new_Price*cartItems[item]
        }
      }
      return totalAmount; 
    }

       const getTotalItem =()=>{
      let totalItems = 0;
      for(const item in cartItems){
        // console.log(item)
        // console.log(cartItems)
        if(cartItems[item]>0){
        totalItems += cartItems[item];
      }
    }
    return totalItems; 
}

    const contextValue = {getTotalItem, getTotalAmount, productVal, cartItems, addcartItem, removeFromcart};

    return (
        <ShopContext.Provider value={contextValue}>
    {props.children}
        </ShopContext.Provider>
    ) 
} 


export default ShopContextProvider;



