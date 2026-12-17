// import React from 'react'
// import{ useState } from 'react'
// import './CartItem.css'
// const CartItem = () => {

//   const [item, setItem] = useState({
//     id: 1,
//     title: "Wireless Mouse",
//     price: 500,
//     qty: 1
//   });

//   const [isMember, setIsMember] = useState(true);

//   const { title, price, qty } = item;

//   function increase(){
//     setItem({
//     ...item,
//       qty: item.qty + 1
//     });
//   }

//   function decrease(){
//     if(qty > 1){
//     setItem({
//      ...item,
//       qty: item.qty - 1
//       });
//     }
//   }

//   function toggleMember(){
//     setIsMember(!isMember);
//   }

//   return (
//     <div className="cartitem"
//         >

//       <h2>{title}</h2>

//       <p>
//         Price: ₹ {isMember ? price * 0.90 : price}
//       </p>

//       <button onClick={decrease}>-</button>
//       <span style={{margin:"10px"}}>{qty}</span>
//       <button onClick={increase}>+</button>
//  <button onClick={toggleMember}>  Toggle Membership</button>

//       {qty > 5 && <p>Free Shipping!</p>}

//     </div>
//   );
// };

// export default CartItem;