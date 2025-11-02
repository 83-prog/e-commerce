import React, { useContext, useEffect, useState } from 'react'
import './NewCollections.css'
import newPro from './NewCollection'
import { ShopContext } from '../Context/ShopContext'
import { Link } from 'react-router-dom'



export const NewCollections = () => {
const [NewVal, setNewVal] = useState([])
// console.log()
function NewCol(){
    setNewVal(newPro)
}

useEffect(() => {
NewCol();
}, [])


// const contextValue = useContext(ShopContext);




  return (
    <div className='NewCollections'>
    <div className="newTopheading">
    <h4> New Collections </h4>    
    </div>
    <div className="newCollectionContent">
     
       {
           NewVal.map((elem) => (
               <Link to={`/product/${elem.id}`} key={elem.id}  className="productCard">
            <div className='proImg'>
            <img src={elem.productImg} alt={elem.productName} />
             </div>
             <div className="col_text">

            <h3>{elem.productName}</h3>
            <p>Category: {elem.category}</p>
            <p>Size: {elem.size}</p>
            <p> Price:  
              <span style={{ textDecoration: 'line-through', color: 'gray', paddingLeft: "10px" }}>₹{elem.old_Price}</span>{' '}
              <b>₹{elem.new_Price}</b>
            </p>
             </div>

          </Link> 
        ))
    }


    </div>
    </div>
  )
}
