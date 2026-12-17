import React, { useState } from "react";
import AdminProduct from "./AdminProduct";
import UserProduct from "./UserProduct";
import OrderTracking from "./OrderTracking";
import './App.css'
function App() {
  const [page, setPage] = useState("user");

  return (
    <div style={{ fontFamily: "Arial", padding: "20px", textAlign: "center" }}>
      <h1>Mini E-Commerce</h1>

      <div style={{ marginBottom: "20px" }}>
        <button onClick={() => setPage("user")} style={btnStyle}>User Product Page</button>
        <button onClick={() => setPage("admin")} style={btnStyle}>Admin Product Page</button>
        <button onClick={() => setPage("track")} style={btnStyle}>Order Tracking Page</button>
      </div>

      <hr />

      {page === "user" && <UserProduct />}
      {page === "admin" && <AdminProduct />}
      {page === "track" && <OrderTracking />}
    </div>
  );
}

const btnStyle = {
  padding: "10px 18px",
  margin: "5px",
  cursor: "pointer",
  borderRadius: "5px",
  border: "1px solid grey",
  fontWeight: "bold",
};

export default App;










// import React from 'react';
// import Register from './Register';
// import './Register.css';
// function App() {
//   return <Register />;
// }

// export default App;
//import OrderTracking from './OrderTracking';
// import React from "react";
// import Chip from "react";
// import Task3 from "./Task3";
// import MongoData from './MongoData';

// import DataSharing from "./DataSharing";
// function App() {
//   return (
    
//     <div>
//      <center>
//       {/* <Chip/> */}
//       {/* <Task3 /> */}
//       {/* <OrderTracking/> */}
//       <MongoData/>
//       {/* <DataSharing/> */}
//       </center>
//     </div>
//   );
// }

// export default App;

// import  { useState,useEffect } from 'react';
// import Chip from '@mui/material/Chip';
// import axios from 'axios'

// export default function App() {
//   const [value, setValue] = useState([]);
//   const [search,setSearch] = useState("");
//   const tracker = (e) => {
//     // setValue(e.target.value);
//     setSearch(e.target.value)
//   };
//   useEffect(()=>{
//     axios.get("http://localhost:5000/data")
//     .then((res)=>setValue(res.data))
//   },[])
//   console.log(value);
  
//   return (
//     <div>
       
//       {value.filter((item)=>item.orderId.toString().includes(search))
//        .map((pos)=>(
//         <>
//         {pos.orderId}<br></br>
//         {pos.orderLoc}<br></br>
//         {pos.orderStatus}<br></br>
//         {pos.orderPay}<br></br>
//         {pos.orderPrice}<br></br>
//         {pos.orderNmae}<br></br>
//         {pos.orderContact}
//         <Chip style={pos.orderStatus === "Confirmed" || pos.orderStatus === "In Transit" || pos.orderStatus === "Out for Delivery" || pos.orderStatus === "Delivered" ? { width: "100px", backgroundColor: "Green", height: "20px" } : { width: "100px", backgroundColor: "Red", height: "20px" }} />
      
//       <Chip style={pos.orderStatus === "In Transit" || pos.orderStatus === "Out for Delivery" || pos.orderStatus === "Delivered" ? { width: "100px", backgroundColor: "Green", height: "20px" } : { width: "100px", backgroundColor: "Red", height: "20px" }} />
      
//       <Chip style={pos.orderStatus === "Out for Delivery" || pos.orderStatus === "Delivered" ? { width: "100px", backgroundColor: "Green", height: "20px" } : { width: "100px", backgroundColor: "Red", height: "20px" }} />
      
//       <Chip style={pos.orderStatus === "Delivered" ? { width: "100px", backgroundColor: "Green", height: "20px" } : { width: "100px", background: "Red", height: "20px" }} />
    
//         </>
//        ))
//       }
//      <input onChange={tracker} />
//       <br />
//       <br />
    
   
//     </div>
//   );
// }
// import React, { useState, useEffect } from 'react';
// import Chip from '@mui/material/Chip';
// import axios from 'axios';
// import Box from '@mui/material/Box';
// import Card from '@mui/material/Card';
// import CardContent from '@mui/material/CardContent';
// import Typography from '@mui/material/Typography';
// import Avatar from '@mui/material/Avatar';
// import Stack from '@mui/material/Stack';
// import CircularProgress from '@mui/material/CircularProgress';
// import { deepOrange } from '@mui/material/colors';
// import Button from '@mui/material/Button';

// export default function App() {
//   const [value, setValue] = useState([]);
//   const [search, setSearch] = useState("");
//   const [loading, setLoading] = useState(true);

//   const tracker = (e) => {
//     setSearch(e.target.value);
//   };

//   useEffect(() => {
//     axios.get("http://localhost:1000")
//       .then((res) => {
//         setValue(res.data);
//         setLoading(false);
//       })
//       .catch(() => {
//         setLoading(false);
//       });
//   }, []);
//   useEffect(() => {
//     axios.get("http://localhost:1000/d")
//       .then((res) => {
//         setValue(res.d);
//         setLoading(false);
//       })
//       .catch(() => {
//         setLoading(false);
//       });
//   }, []);
//   const movies=()=>{
//     axios.post("http://localhost:1000/movie",[{
//       name:"Nanban",
//       date:2023
//     },
//    {
//       name:"leo",
//       date:2025
//     },
//     {
//       name:"frnds",
//       date:2023
//     },
//     {
//       name:"bathri",
//       date:2024
//     },
//     {
//       name:"jananaayagan",
//       date:2026
//     }
//   ])
//   }
//   return (
//     <div style={{ padding: "20px" }}>
//        <Button variant="contained"onClick={movies}>Contained</Button><br/>
//       <input onChange={tracker} placeholder="Enter Order ID" />
//       <br />
//       <br />

//       {loading ? (
//         <Stack sx={{ color: 'grey.500' }} spacing={2} direction="row">
//           <CircularProgress color="secondary" aria-label="Loading…" />
//           <CircularProgress color="success" aria-label="Loading…" />
//           <CircularProgress color="inherit" aria-label="Loading…" />
//         </Stack>
//       ) : (
//         value
//           .filter((item) => item.orderId.toString().includes(search))
//           .map(({ orderId, orderLoc, orderStatus, orderPay, orderPrice, orderNmae, orderContact }) => (
//             <Box key={orderId} sx={{ minWidth: 275, maxWidth: 450, mb: 2 }}>
//               <Card variant="outlined">
//                 <CardContent>
//                   <Typography gutterBottom sx={{ color: 'text.secondary', fontSize: 14 }}>
//                     Order ID: {orderId}
//                   </Typography>

//                   <Stack direction="row" spacing={2} alignItems="center" sx={{ mb: 1.5 }}>
//                     <Avatar sx={{ bgcolor: deepOrange[500] }}>
//                       {orderNmae ? orderNmae[0].toUpperCase() : "U"}
//                     </Avatar>
//                     <Typography variant="h5" component="div">
//                       {orderNmae}
//                     </Typography>
//                   </Stack>

//                   <Typography sx={{ color: 'text.secondary', mb: 1.5 }}>
//                     Status: {orderStatus} | Payment: {orderPay}
//                   </Typography>
//                   <Typography variant="body2" sx={{ mb: 2 }}>
//                     Location: {orderLoc}
//                     <br />
//                     Price: {orderPrice}
//                     <br />
//                     Contact: {orderContact}
//                   </Typography>

//                   <Box sx={{ display: 'flex', gap: 1 }}>
//                     <Chip style={orderStatus === "Confirmed" || orderStatus === "In Transit" || orderStatus === "Out for Delivery" || orderStatus === "Delivered" ? { width: "100px", backgroundColor: "Green", height: "20px" } : { width: "100px", backgroundColor: "Red", height: "20px" }} />
                    
//                     <Chip style={orderStatus === "In Transit" || orderStatus === "Out for Delivery" || orderStatus === "Delivered" ? { width: "100px", backgroundColor: "Green", height: "20px" } : { width: "100px", backgroundColor: "Red", height: "20px" }} />
                    
//                     <Chip style={orderStatus === "Out for Delivery" || orderStatus === "Delivered" ? { width: "100px", backgroundColor: "Green", height: "20px" } : { width: "100px", backgroundColor: "Red", height: "20px" }} />
                    
//                     <Chip style={orderStatus === "Delivered" ? { width: "100px", backgroundColor: "Green", height: "20px" } : { width: "100px", backgroundColor: "Red", height: "20px" }} />
//                   </Box>
//                 </CardContent>
//               </Card>
             
//             </Box>
//           ))
//       )}
//     </div>
//   );
// }









// import React, { useState } from 'react';
// import { Chip, Button, Stack } from '@mui/material';

// export default function Tracker() {
//   const [value, setValue] = useState(0);

//   return (
//     <div style={{ textAlign: 'center', marginTop: '50px' }}>
      
//       <input 
//         type="range" 
//         min={0} 
//         max={100} 
//         value={value} 
//         onChange={(e) => setValue(Number(e.target.value))} 
//       />
//       <h3>{value}%</h3>

      
//       <Stack direction="row" spacing={1} justifyContent="center" sx={{ my: 2 }}>
//         <Chip sx={{ width: 100, height: 20, bgcolor: value > 0 ? 'green' : 'lightgray' }} />
//         <Chip sx={{ width: 100, height: 20, bgcolor: value > 25 ? 'green' : 'lightgray' }} />
//         <Chip sx={{ width: 100, height: 20, bgcolor: value > 50 ? 'green' : 'lightgray' }} />
//         <Chip sx={{ width: 100, height: 20, bgcolor: value > 75 ? 'green' : 'lightgray' }} />
//       </Stack>

      
//       <Button disabled={value === 0} onClick={() => setValue(value - 25)} sx={{ mr: 1 }}>
//         Back
//       </Button>
//       <Button 
//         variant="contained" 
//         color={value >= 100 ? 'success' : 'primary'} 
//         onClick={() => setValue(value < 100 ? value + 25 : 0)}
//       >
//         {value >= 100 ? 'Finish' : 'Next'}
//       </Button>
//     </div>
//   );
// }

// import React, { useState } from 'react';
// import { Box, Stepper, Step, StepLabel, Button, Typography } from '@mui/material';

// const steps = ['Details', 'Verification', 'Payment'];

// export default function StepTracker() {
//   const [step, setStep] = useState(0);

//   return (
//     <Box sx={{ width: '80%', m: '50px auto' }}>
//       <Stepper activeStep={step}>
//         {steps.map((label) => (
//           <Step key={label}><StepLabel>{label}</StepLabel></Step>
//         ))}
//       </Stepper>

//       <Box sx={{ mt: 3, textAlign: 'center' }}>
//         {step === steps.length ? (
//           <>
//             <Typography sx={{ mb: 2 }}>All steps completed!</Typography>
//             <Button variant="outlined" onClick={() => setStep(0)}>Reset</Button>
//           </>
//         ) : (
//           <>
//             <Typography sx={{ mb: 2 }}>Step {step + 1}: {steps[step]}</Typography>
            
//             {/* Back Button */}
//             <Button disabled={step === 0} onClick={() => setStep(step - 1)} sx={{ mr: 2 }}>
//               Back
//             </Button>

//             {/* Next / Finish Button */}
//             <Button 
//               variant="contained" 
//               color={step === steps.length - 1 ? 'success' : 'primary'} 
//               onClick={() => setStep(step + 1)}
//             >
//               {step === steps.length - 1 ? 'Finish' : 'Next'}
//             </Button>
//           </>
//         )}
//       </Box>
//     </Box>
//   );
// }




// import logo from './logo.svg';
//  import React, { useEffect, useState } from "react";
//  import Task from "./Task";
//  import './Task.css'
//import React from "react";
// import CartTracker from "./CartTracker";
// import './CartTracker.css'
//  import Movie from './Movie'
//  import './Movie.css'
// import './App.css';
//  import './Counter.css';r
// import Meth from './Meth'
//   import Dynamic from'./Dynamic'
//   import ChildA from './ChildA'
//   import ChildB from './ChildB'
//   import axios from 'axios'
//   import {useState,useEffect} from 'react'
//   import Cart from './Cart'
//   import './Cart.css'
//   import Task from './Task'
//   import './Task.css'
  // import {Link,Routes,Route} from 'react-router-dom'
  // import About from './About'
  // import Home from './Home'
  // import Contact from './Contact'
  // import Payment from './Payment'
  // import NotFound from './NotFound'
//   import Data from './Data'
  // import Rgb from './Rgb'
  // import './Rgb.css'
//    import Rpg from './Rpg'
// import Profile from'./Profile'
//  import Diff from './Diff'
//  import './Diff.css'
// import Login from './Login'
// import './Login.css'
// //import New from'./New'
 //import Counter from './Counter'
//  import Web from './Web'
//  import './Web.css'
//  import Props from './Props'
//  import './Props.css'

//  import Demo from './Demo'
//  import CartItem from './CartItem'
// import './CartItem.css'
// import ClimateController from './ClimateController'
// import './ClimateController.css'
// function App() {
//   const arr=[1,2,3,4,5]
//   arr.pop();
//   console.log(arr);
//   arr.push(10);
//   console.log(arr);
//   arr.shift();
//   console.log(arr);
//   arr.unshift(100);
//   console.log(arr);
//   const fruits=["apple","mango","graphs","banana"]
//   console.log(fruits.length);
//   //removing elements=>splice
//   fruits.splice(0,2,"graphs",3,1)
//   console.log(fruits);
//   //add elements=>slice
//   fruits.slice(3,1)
//   console.log(fruits);

//   //REDUCE METHOD FOR REMOVE ALL ELEMTS IN AN ARR
// const arr=[1,2,3,4,5,6,7,8,9,10]
// const sum=arr.reduce((acc,curr)=>{
//    return acc+curr
//    console.log(sum)
// })

// }
// function App(){
// const [data,setData]=useState([]);
// //const[loading,setLoading]=useState(true);
// useEffect(()=>{
//   fetch('http://localhost:8080')
//    //.then(res=>res.json())
//    .then(data=>console.log(data))
//    //axios.get('http://localhost:8080')
//    //.then(res=>setData(res.data))
//   })

// data.map((item)=>{
// return (
//   <>
//   <Task/>
//   <p>{item.id}</p>
//    <p>{item.title}</p>
//   </>
// )
// })
// }
// function App(){
//   return(
//     <>
//     {/* <Data/> */}
//     <center>
//       <nav>

//         <Link to="/Home">Home</Link>
//         <Link to="/about">About</Link>
//         {/* <Link to="/ Payment">Payment</Link>
//         <Link to="/ Project">Project</Link> */}
//         <Link to="/contact">Contact</Link>
//         {/* <Link to="/payment">Payment</Link> */}
//       </nav>
//     <h1>test</h1>
    
//     <Routes>
//       <Route path="/payment" element={<Payment/>}/> 
//       <Route path="/about" element={<About/>}/>
//      <Route path="/home" element={<Home/>}/> 
//      <Route path="/*" element={<NotFound/>}/>
     
//      <Route path="/contact" element={<Contact/>}>
//              <Route path="Home" element={<Home/>}>
//               <Route path="payment" element={<Payment/>}/> 
//               </Route>
//     </Route>
// <Route path="/about/:id" element={<About/>}/>
  
//      </Routes>
//     </center>
//     </>
//   )
// }
// export default App;


//    const [products, setProducts] = useState([]);
//   const [loading, setLoading] = useState(true);
//   useEffect(() => {
//     fetch('http://localhost:5000/api/products')
//       .then(res => {
//         if (!res.ok) throw new Error("Network response was not ok");
//         return res.json();
//       })
//       .then(data => {
//         setProducts(data);
//         setLoading(false);
//       })
//       .catch(err => {
//         console.error("Fetch error:", err);
//         setLoading(false);
//       });
//   }, []);

//   return (
//     <center>
//     <div className="container">
//       <h1 className="heading">New Arrivals: Best Sellers in Beauty</h1>

//       <div className="grid">
//         {products.map((product) => (
//           <Cart key={product.id} product={product} />
          
//           ))}
//       </div>
//     </div>
//     </center>
//   );
// }
  //  function App(){
  //   return(
  //     <>
  //     <Meth/>
  //     </>
  //   )
  //  }
//     const obj={
//       name:"Mouni",
//       roll:103,
//       dept:"AI & DS"
//     }
//     const arr=[1,2,3,4,5];
//     const arrobj=[{color:"orange"},{age:19}]
//    return (
//     <center>
//      <div>
//       console.log("hi");
//       <Props test={arr}/>
      
//       </div>
// </center>
//    )
//   }
// export default App;
// function App(){
//    const obj={
//     name:"mouni",
//     roll:"103",
//     city:"rasipuram"
//    }
  //  fetch('https://jsonplaceholder.typicode.com/todos')
  //  .then(res=>res.json())
  //  .then(data=>console.log(data))
// const [current,setCurrent]=useState([])
  // axios.get('https://jsonplaceholder.typicode.com/todos')
  // .then(res=>setPlace(res.data))
  // .catch(err=>console.log(err))
  // console.log(Place)
  // axios.get('http://localhost:8080/')
  // .then(res=>setCurrent(res.data))
  //  return (
  //   <div>

  //     <Cart/>
  //   </div>
  //  )
    // <div style={{border:'4px solid pink',margin:'40px'}}>
    //  <ChildA trail={obj}/>
     /* {
      Place.map((item)=>{
        return(
          <>
          <p>{item.id}</p>
          <p>{item.title}</p>
          </>
        )
      })
 
     } */
    //  {/* <ChildB trail={{obj}}/> */}
    // //  {current.name}
    // // <Cart/>
    // //   </div>
      

   
  

// function App() {
//   const name="Mounika"
//   const age=21
//   const city="Rasipuram"
//   return (
    
//     <div className="App">
//       <div className='divone'><h1 className="name"> Hi my name is {name} <br></br> My age is {age} <br></br> I am from {city}</h1></div>
// <div className='divtwo'>{
//   age>=18?<h1 className="success"> ELIGIBLE TO VOTE</h1>:<h1 className="error">NOT ELIGIBLE TO VOTE</h1>
// }</div>
// <div className='divthree'><p id="para">Iam Learning MERN Stack and become an Developer</p></div>

   
//     <div class="dashboard">
//         <div class="card tall">Income Graph</div>
//         <div class="card wide">Sales Report</div>
//         <div class="card">Stats</div>
//         <div class="card big">Main Visualization</div>
//         <div class="card">Bubble Chart</div>
//         <div class="card wide">Timeline</div>
//         <div class="card tall">Social Metrics</div>
//         <div class="card">Settings</div>
//       </div>
//        </div>
//   );
// }








// function App() {

//   const [tasks, setTasks] = useState([]);

//   useEffect(() => {
//     fetch("http://localhost:8080/")
//       .then((res) => res.json())
//       .then((data) => setTasks(data))
//       .catch((err) => console.log(err));
//   }, []);

//   return (
//     <div>
//       <Task item={tasks} />
//     </div>
//   );
// }

// export default App;







// function App() {

//   const [cart, setCart] = useState([]);

//   useEffect(() => {
//     fetch("http://localhost:8080/")
//       .then((res) => res.json())
//       .then((data) => setCart(data))
//       .catch((err) => console.log(err));
//   }, []);

//   return (
//     <div>
//       <CartTracker item={cart} />
//     </div>
//   );
// }

// export default App;


// function App() {

  // const [movie, setMovie] = useState([]);
  // const [select,setSelect]=useState([]);

  // useEffect(() => {
  //   fetch("http://localhost:5001/")
  //     .then((res) => res.json())
  //     .then((movies) => setMovie(movies))
  //     .catch((err) => console.log(err));
  // }, []);

//   return (
//     <div>
//       {/* <Web/> */}
//        <Movie item={Movie} /> 
//     </div>
//   );
// }

// export default App;
