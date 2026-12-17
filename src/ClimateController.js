// import React from 'react'
// import  { useState } from 'react'
// import './ClimateController.css'

// const ClimateController = () => {

//   const [climate, setClimate] = useState({
//     roomName: "Living Room",
//     temp: 24,
//     isEcoMode: true
//   });

//   const { roomName, temp, isEcoMode } = climate;

//   function handleTemp(e){
//     setClimate({
//       ...climate,
//       temp: Number(e.target.value)
//     });
//   }

//   function toggleEco(){
//     setClimate({
//       ...climate,
//       isEcoMode: !isEcoMode
//     });
//   }

//   return (
//     <div className="container">

//       <h2>{roomName}</h2>

//       <p>Temperature: {temp}°C</p>

//       <input  type="range" min="10" max="40" value={temp} onChange={handleTemp}/>
//       <button onClick={toggleEco}>Eco Mode: {isEcoMode ? "ON" : "OFF"}</button>

//       <span className="status"> {temp < 18 ? "Cold ❄" : temp <= 26 ? "Warm " : "Hot "}</span>

//       {temp > 30 && 
//         <p className="warning"> Warning: High Temp! </p>
//       }

//     </div>
//   );
// };

// export default ClimateController