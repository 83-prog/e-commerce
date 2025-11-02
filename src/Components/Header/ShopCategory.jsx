import React, { useContext } from 'react'
import { ShopContext } from '../Context/ShopContext'

export const ShopCategory = (props) => {
  
  const {productVal} = useContext(ShopContext)
  console.log(productVal)
  return (
    <div className='shop-category'>
    <img src={props.banner} />
    </div>
  )
}
