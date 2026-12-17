// import React, { useState, useEffect } from "react";

// function Details({ name, age }) {
//   return (
//     <div>
//       <h2>Name: {name}</h2>
//       <h2>Age: {age}</h2>
//     </div>
//   );
// }

// function Profile({ name, age }) {
//   return (
//     <div>
//       <h3>Student Profile</h3>
//       <Details name={name} age={age} />
//     </div>
//   );
// }

// function Task3() {
//   const [name, setName] = useState("Mounika");
//   const [age, setAge] = useState(20);

//   useEffect(() => {
//     console.log("Welcome to Student App");
//   }, []);

//   return (
//     <div>
//       <h1>Student App</h1>
//       <Profile name={name} age={age} />
//       <button onClick={() => setAge(age + 1)}>
//         Increase Age
//       </button>
//     </div>
//   );
// }
// export default Task3;
import React, { useState, useEffect } from "react";

function Details({ name, age }) {
  return (
    <div>
      <h2>Name: {name}</h2>
      <h2>Age: {age}</h2>
    </div>
  );
}

function Profile({ name, age }) {
  return (
    <div>
      <h3>Student Profile</h3>
      <Details name={name} age={age} />
    </div>
  );
}

function Task3() {
  const [name, setName] = useState("Mounika");
  const [age, setAge] = useState(20);

  useEffect(() => {
    console.log("Welcome to Student App");
  }, []);

  return (
    <div className="card">
      <style>{`
        .card {
          max-width: 320px;
          margin: 50px auto;
          padding: 25px;
          text-align: center;
          font-family: Arial, sans-serif;
          background-color: #f3e8ff;
          border: 2px solid #9333ea;
          border-radius: 12px;
        }
        h1 {
          color: #581c87;
          font-size: 24px;
          margin-bottom: 10px;
        }
        h3 {
          color: #7e22ce;
          margin-bottom: 10px;
        }
        h2 {
          color: #3b0764;
          font-size: 18px;
          margin: 6px 0;
        }
        button {
          background-color: #9333ea;
          color: white;
          border: none;
          padding: 10px 20px;
          margin-top: 15px;
          font-size: 16px;
          border-radius: 6px;
          cursor: pointer;
        }
        button:hover {
          background-color: #7e22ce;
        }
      `}</style>

      <h1>Student App</h1>
      <Profile name={name} age={age} />
      <button onClick={() => setAge(age + 1)}>
        Increase Age
      </button>
    </div>
  );
}

export default Task3;

