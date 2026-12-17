import React from 'react'
import './Cart.css'


const Cart=({products})=>{
  return (
    <div className="container">
     
      <h1 className="title">
        New Arrivals: Best Sellers in Beauty
      </h1>

      
      <div className="product-container">
        {products.map((product) => (
          <div key={product.id} className="card">
            <img src={product.image} alt={product.name} />
            <h3>{product.name}</h3>
            <p className="price">{product.price}</p>
            <span className="stock">In Stock</span>
            <button>Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Cart