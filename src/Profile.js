// import React from 'react'
// import { useState } from 'react'

// const Profile = () => {

//   const [user, setUser] = useState({
//     name: "Mouni",
//     email: "mouni@gmail.com",
//     settings: {theme: "light",isPublic: true
//     }
//   });

//   const { name } = user;
//   const { theme, isPublic } = user.settings;

//   function handleNameChange(e){
//     setUser({
//       ...user,
//       name: e.target.value
//     });
//   }

//   function switchTheme(){
//     setUser({
//     ...user,
//     settings: {
//      ...user.settings,
//      theme: theme === "light" ? "dark" : "light" }
//     });
//   }

//   return (
//     <div
//       style={{
//         backgroundColor: theme === "dark" ? "#333" : "white",
//         color: theme === "dark" ? "white" : "black",
//         height: "100vh",
//         textAlign: "center",
//         paddingTop: "100px"
//       }}
//     >
//       <h1>Welcome, {name}!</h1>

//       {isPublic && <p>Public Profile</p>}

//       <input type="text" placeholder="Change name" onChange={handleNameChange}/>
//        <button onClick={switchTheme}>Switch Theme</button>
//     </div>
//   );
// };

// export default Profile