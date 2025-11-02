import React from 'react';
import { Link } from 'react-router-dom';
import './RelatedProduct.css';
import productVal from '../NewCollection/ProductCollecion';

export const RelatedProduct = ({ category, id }) => {
  // Filter: same category products, exclude current one
//   console.log(category)
  const relatedProducts = productVal.filter(
    (item) => item.category === category && item.id !== id
  );

//   console.log(relatedProducts)
  return (
    <div style={{ marginTop: '1.2em' }} className='RelatedProduct'>
      <h1>Related Products</h1>
      <hr />

      <div className='relatedProductItem'>

{/* ternory condition Apply here */}

        {
          relatedProducts.map((item) => {
            // console.log(item)
            const { id, productImg, productName, size, new_Price, old_Price } = item;
            return (
              <Link to={`/product/${id}`} key={id} className='ProductCard'>
                <div className='product-card'>
                  <div className='product-image'>
                    <img src={productImg} alt={productName} />
                  </div>
                  <div className='product-info'>
                    <h4>{productName}</h4>
                    <p>Size: {size}</p>
                    <div className='price'>
                      Price:  
                      <span className='new_price'>₹{new_Price}</span>
                      <span className='old_price'>₹{old_Price}</span>
                    </div>
                  </div>
                </div>
              </Link>
            );
          })
      }
      </div>
    </div>
  );
};
