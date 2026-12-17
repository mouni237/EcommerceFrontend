// import React, { useState } from "react";
// import "./CartTracker.css";

// const CartTracker = () => {

//   const [cart, setCart] = useState([
//     { id: 1, name: "Wireless Mouse", price: 300, inStock: true },
//     { id: 2, name: "Keyboard", price: 700, inStock: false },
//     { id: 3, name: "Headphones", price: 1200, inStock: true }
//   ]);

//   const addItem = () => {
//     const newItem = {
//       id: cart.length + 1,
//       name: "USB Cable",
//       price: 150,
//       inStock: true
//     };

//     setCart([...cart, newItem]);
//   };

//   const removeOutOfStock = () => {
//     const filteredCart = cart.filter(item => item.inStock);
//     setCart(filteredCart);
//   };

//   return (
//     <div className="container">
//       <h1>Cart Tracker</h1>

//       {cart.map((item) => {
//         const { id, name, price, inStock } = item;

//         return (
//           <div className="card" key={id}>
//             <h3>{name}</h3>
//             <p>Price : ₹{price}</p>
//             <p>{inStock ? "In Stock" : "Out of Stock"}</p>
//           </div>
//         );
//       })}

//       <button onClick={addItem}>Add USB Cable</button>
//       <button onClick={removeOutOfStock}>Remove Out of Stock</button>
//     </div>
//   );
// };

// export default CartTracker;