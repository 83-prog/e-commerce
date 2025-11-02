import React from 'react'
import './Description.css' 
import { RelatedProduct } from '../RelatedProduct/RelatedProduct'
import { useParams } from 'react-router-dom'
import productVal from '../NewCollection/ProductCollecion'


export const Description = () => {

  const {id} = useParams();

    // Find current product
  const product = productVal.find((item) => item.id === Number(id));



  return (
    <div className="description">
    <div className="description_details">
     <div className="dis_value">
     <div className="dis_left">
        Description
    </div>

    <div className="dis_right">
     Review (135)
    </div>

    </div> 

{/* decription text  */}

<div className="description_text">
    Lorem ipsum dolor sit amet, consectetur adipisicing elit. Nemo repudiandae nulla eius, unde dolorem quod, porro reiciendis tenetur soluta minus doloremque vitae illo repellat, libero velit sed corporis dolores dolore?
    Incidunt et tempora ab porro ut, hic vel minima aliquid eos laborum consectetur unde voluptas repellendus error eum optio ipsum! Ipsum doloremque ut voluptas perspiciatis magni corporis similique. Asperiores, dolorem.
    Doloribus beatae minus inventore atque, laudantium quisquam error assumenda reiciendis cumque ullam delectus voluptates voluptatum quis eius porro nostrum vero iure a tempora? Quas soluta enim impedit praesentium sed vel.
</div>

<RelatedProduct category={product.category} id={product.id}/>
{/* <RelatedProduct category={"Women"}/>
<RelatedProduct category={"kids"}/> */}


    </div>  
    
    </div>
  )
}
