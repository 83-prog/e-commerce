import React, { useContext } from 'react'
import './Bredcrums.css'
import { ShopContext } from '../Context/ShopContext'
import { Link, useNavigate, useParams } from 'react-router-dom'
import { FaStar } from "react-icons/fa";
import { FaStarHalfAlt } from "react-icons/fa";
import {Buttons} from "/src/Components/Btngroups/Buttons.jsx"
import { Description } from '../Description/Description';


export const Bredcrums = () => {
    const {id} = useParams();

    let navigate = useNavigate()

    const {productVal} = useContext(ShopContext)

    const {addcartItem} = useContext(ShopContext)

    const product = productVal.find((item)=> item.id === Number(id))

    // console.log(item.id)

    if(!product){
        return <p> Product not found or loading... </p>
    }

    // console.log(product)

  return (
     <div className='bredcrum'>
      <p className='Heading_text'>
        <Link to={"/"}>
        Home
        </Link>
         {` / `} {product && product.category ? (<Link to={`/${product.category}`} > {product.category} </Link>): ("Unknown Category")} {" / "} {product.productName}
      </p>

      <div className="bredcrum_img">
        <div className="bredcrum_left-img">
        <img src={product.productImg} alt='img'/><br/>
        <img src={product.productImg} alt='img'/><br/>
        <img src={product.productImg} alt='img'/>

        </div>
        <div className="bredcrum_content">
        <img src={product.productImg} alt='img'/>
        </div>
        
        <div className="bredcrumContent">
          <h1> {product.productName} </h1>
        <div className="rationIcon">
          <FaStar />
          <FaStar />
          <FaStar />
          <FaStar />
          <FaStarHalfAlt /> <span>
            (130)
            </span>
        </div>
        <div className="productPrice">
         <h4> Price : {product.new_Price} 
        <span>{product.old_Price}</span>


        </h4>

        <div className="dis_text">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Odio sapiente quas eos ducimus doloremque vitae, deleniti dolore maiores nobis adipisci iure magni iste aliquam soluta quibusdam, quos porro veniam natus.
        </div>

        <div className="sizediv">
         Size:  {product.size}
        </div>

        <div className='AddTocartButton'>
          <Buttons onClick={() => {
            addcartItem(product.id);
            navigate("/cardoption");
          }
          } title="Add To Card"/>
        </div>

        <div className="categoryOption">
          Category: {product.category}
        </div>

        </div>   
        </div>

      </div>
      <Description/>
    </div>
  )
}
