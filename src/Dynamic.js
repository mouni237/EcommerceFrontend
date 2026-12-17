// import React from 'react'
import {useState} from 'react'
import React, {useEffect} from 'react'
// const Dynamic=()=>{
//      function submit(e){
//       e.preventDefault();
//       console.log(e);
//      }
//     return(
//         <>
//         <form onSubmit={submit}>
//             <div>Name:<br/><input type="text" placeholder="Enter your name"/></div>
//             <div>Email:<br/><input type="email" placeholder="email"/></div>
//             <div>Password:<br/><input type="password" placeholder="password"/></div>
//             <button type="submit">submit</button>
//         </form>
//         </>
//     )
// }
//console.log(e.target[0].value);
// const Dynamic=()=>{
//     const [name,setName]=useState("Mouni");
//      function handle(e){
//       e.preventDefault();
//       console.log(e.target[0].value);
//      }
//      function inputValueToNI(e){
//         console.log("changed");
       
//      }
//     return(
//         <>
//         <form onSubmit={handle}>
//             <input type="text" onChange={inputValueToNI}/>
//            <input type="text" value={name}/>
//            <button type="submit">Submit</button>
//         </form>
//         </>
//     )
// }
// const Dynamic=()=>{
//     // const [name,setName]=useState("");
//     // const [email,setEmail]=useState("");
//     // const [password,setPassword]=useState("");
//     const [data,setData] =useState({
//         email:"",
//         password:""
//     })
//     //  function handle(e){
//     //   e.preventDefault()
//     //   setName(e.target.value)
//     //  }
//     function handleName(e){
//         setData({...data,email:e.target.value})
//         console.log(data);
//     }
     
    // return(
    //     <>
    //     <form onSubmit={handle}>
    //         <input type="text" />
    //        <input type="email" onChange={(e)=>setEmail(e.target.value)}/>
    //        <input type="password" onChange={(e)=>setPassword(e.target.value)}/>
    //        <button type="submit">Submit</button>
    //     </form>
    //     <h1>{name}</h1>
    //     <h1>{email}</h1>
    //     <h1>{password}</h1>
    //     </>
    // )
//     return(
//         <>
//         <form>
           
//           Email: <input type="email" onChange={handleName}/><br></br>
//           Password: <input type="password" onChange={(e)=>setData({...data,password:e.target.value})}/>
//            {/* <button type="submit">Submit</button> */}
//         </form>
//         {/* <h1>{name}</h1>
//         <h1>{email}</h1>
//         <h1>{password}</h1> */}
        
//         {data.email}
//         {data.password}
//         </>
//     )
// }

// const Dynamic =()=>{
//     function test(e){

//     }
//     const [count, setCount]=useState(0)
//     const [val,setVal]=useState(0)
//    // useState(()=>{},[])
//     useEffect(()=>{console.log("every")})
//     return(
//         <>
//         <button onClick={()=> setCount(count + 1)}>click</button>
//         <button onClick={()=>setVal(val + 1)}>click</button>

//         Count: {count}
//         <br/>
//         val:{val}
//         </>
//     )
// }
// const Dynamic =()=>{
// const [open,setOpen]=useState(false)

// return(
//     <><p className="btn-style" onClick={()=>setOpen(!open)}>...</p>
//     {open && 
//     <div className="banner">
//         <span>Documentation</span><br></br>
//         <span>Archieved Releases</span>
//         </div>}
     
//     </>
// )
//  }
// export default Dynamic