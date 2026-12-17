import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Button } from '@mui/material';

const MongoData = () => {
  const [name, setName] = useState({});
  const [value, setValue] = useState([]);

  const handleChange = (e) => {
    setName({ ...name, [e.target.name]: e.target.value });
  };

  const addItem = () => {
    axios.post("http://localhost:1000/add", name)
      .then((res) => console.log("Saved:", res.data))
      .catch((err) => console.log(err.message));
  };

  useEffect(() => {
    axios.get("http://localhost:1000/add")
      .then((res) => setValue(res.data))
      .catch((err) => {
        console.log(err.message);
      });
  }, []);

  const checkLogin = () => {
    if (value[0]?.pass == 1) {
      console.log("Success");
    } else {
      console.log("Not Success");
    }
  };

  return (
    <div>
      ID: <input type="number" onChange={handleChange} name="stud_id" /><br />
      Name: <input onChange={handleChange} name="name" /><br />
      Email: <input onChange={handleChange} name="email" /><br />
      Password: <input onChange={handleChange} name="pass" /><br />
      Status: <input type="text" onChange={handleChange} name="status" /><br />

      <Button onClick={addItem}>ADD DATA</Button>
      <Button onClick={checkLogin}>CHECK LOGIN</Button>
    </div>
  );
};

export default MongoData;




// import React from 'react'
// import axios from'axios'
// import  { useState,useEffect } from 'react';
// import {Button} from '@mui/material'

// const MongoData = () => {
// const [name,setName]=useState('')
// const [value,setValue]=useState([])
// // const [email,setEmail]=useState('')
// // const [password,setPassword]=useState('')
// const handleChange=(e)=>{
//     setName({...name,[e.target.name]:e.target.value})
//     console.log(e)
// }
//     const addItem=()=>{
//          axios.post("http://localhost:1000/add",name)
//         //     {name})
//         console.log(name)
//     }
//     useEffect(()=>{
//      axios.get("http://localhost:1000/add")
//      .then((res)=>setValue(res.data))
//      .catch((err)=>{
//       console.lof(err.message)
//      })
//    },[])
//    console.log(value[0]);

//    const checkLogin=()=>{
//     if(value[0].pass==1){
//       console.log("Sucess")
//     }else{
//       console.log("not Sucess")
//     }
//    }
//     // const mail=()=>{
//     //     axios.post("http://localhost:1000/add",
//     //         {email})
//     // }
//     // const pass=()=>{
//     //     axios.post("http://localhost:1000/add",
//     //         {password})
//     // }
//   return (
//     <div>
//       ID:<input type="number" onChange={handleChange} name="studentID"/>
//       name:<input onChange={handleChange} name="name"/>
//       email:<input onChange={handleChange} name="email"/>
//      password: <input onChange={handleChange} name="pass"/>
//      Status:<input type="text" onChange={handleChange} name="status"/>
     

//       {/* <input onChange={(e)=>setEmail(e.target.value)}/>
//       <input onChange={(e)=>setPassword(e.target.value)}/> */}
//       {/* <br/>
//       {name}<br></br>
//       {email}<br></br>
//       {password} */}
//       <Button onClick={checkLogin}>POST</Button>
//     </div>
//   )
// }

// export default MongoData
















// // import React from 'react'
// // import axios from'axios'
// // import  { useState,useEffect } from 'react';
// // import {Button} from '@mui/material'

// // const MongoData = () => {
// // const [name,setName]=useState('')
// // // const [email,setEmail]=useState('')
// // // const [password,setPassword]=useState('')
// // const handleChange=(e)=>{
// //     setName({...name,[e.target.name]:e.target.value})
// // }
// //     const addItem=()=>{
// //          axios.post("http://localhost:1000/add",name)
// //         //     {name})
// //         console.log(name)
// //     }
// //     // const mail=()=>{
// //     //     axios.post("http://localhost:1000/add",
// //     //         {email})
// //     // }
// //     // const pass=()=>{
// //     //     axios.post("http://localhost:1000/add",
// //     //         {password})
// //     // }
// //   return (
// //     <div>
// //       <input onChange={handleChange} name="name"/>
// //       <input onChange={handleChange} name="email"/>
// //       <input onChange={handleChange} name="pass"/>

// //       {/* <input onChange={(e)=>setEmail(e.target.value)}/>
// //       <input onChange={(e)=>setPassword(e.target.value)}/> */}
// //       {/* <br/>
// //       {name}<br></br>
// //       {email}<br></br>
// //       {password} */}
// //       <Button onClick={addItem}>POST</Button>
// //     </div>
// //   )
// // }

// // export default MongoData
