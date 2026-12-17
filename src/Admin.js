import React, { useState } from 'react';

const Admin = () => {
  const [products] = useState([
    {
      id: 1,
      name: "Smart Watch",
      image: "https://unsplash.com",
      price: 200,
      offer: "20%"
    },
    {
      id: 2,
      name: "Wireless Earbuds",
      image: "https://unsplash.com",
      price: 100,
      offer: "5%"
    }
  ]);

  const handleOrder = (item) => {
    alert(item.name + " Ordered!");
  };

  return (
    <div style={{ textAlign: "center", padding: "20px", fontFamily: "Arial" }}>
      <h1>Ecommerce Products</h1>

      <div style={{ display: "flex", justifyContent: "center", gap: "30px", marginTop: "30px" }}>
        {products.map((item) => (
          <div
            key={item.id}
            style={{
              border: "1px solid #ddd",
              borderRadius: "8px",
              padding: "15px",
              width: "220px"
            }}
          >
            <img
              src={item.image}
              alt={item.name}
              style={{ width: "100%", height: "150px", objectFit: "cover", borderRadius: "5px" }}
            />
            <h3>{item.name}</h3>
            <p>Price: ₹{item.price}</p>
            <p style={{ color: "green" }}>Offer: {item.offer}</p>

            <button
              onClick={() => handleOrder(item)}
              style={{
                backgroundColor: "#ed40c2",
                color: "white",
                border: "none",
                padding: "10px 15px",
                borderRadius: "5px",
                cursor: "pointer"
              }}
            >
              ORDER NOW
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Admin;
