import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  Grid,
  Card,
  CardMedia,
  CardContent,
  CardActions,
  Chip,
  Divider,
} from "@mui/material";

function UserProduct() {
  const [products, setProducts] = useState([]);
  const [customerName, setCustomerName] = useState("");

  useEffect(() => {
    axios.get("http://localhost:1000/products").then((res) => setProducts(res.data));
  }, []);

  function placeOrder(item) {
    if (!customerName) {
      alert("Order panna unga peyarai enter pannunga!");
      return;
    }

    const orderId = "ORD" + Math.floor(1000 + Math.random() * 9000);

    const orderData = {
      orderId,
      productName: item.name,
      price: item.price,
      customerName,
      status: "Confirmed",
    };

    axios.post("http://localhost:1000/orders", orderData).then(() => {
      alert(`Order Placed! Your Order ID is: ${orderId}`);
    });
  }

  return (
    <Box
      sx={{
        maxWidth: "1300px",
        margin: "auto",
        padding: { xs: 2, md: 4 },
        background: "radial-gradient(circle at top, #1c2541 0%, #0b132b 100%)",
        minHeight: "100vh",
        color: "#f8f5f0",
      }}
    >
      {/* CUSTOMER NAME INPUT HEADER */}
      <Paper
        elevation={10}
        sx={{
          maxWidth: "520px",
          margin: "0 auto 45px auto",
          padding: 4,
          borderRadius: 3,
          background: "linear-gradient(145deg, #16213e 0%, #0f172a 100%)",
          border: "1px solid rgba(212, 175, 55, 0.45)",
          boxShadow: "0 12px 32px rgba(0, 0, 0, 0.55)",
          textAlign: "center",
        }}
      >
        <Typography
          variant="h4"
          sx={{
            fontFamily: "'Playfair Display', 'Georgia', serif",
            fontWeight: 700,
            color: "#d4af37",
            letterSpacing: "1px",
            mb: 1,
          }}
        >
          Royal Boutique
        </Typography>

        <Typography
          variant="body2"
          sx={{
            color: "#cbd5e1",
            mb: 3,
            letterSpacing: "0.4px",
          }}
        >
          Enter your name below to place an exclusive order
        </Typography>

        <TextField
          label="Enter Your Name to Order"
          variant="outlined"
          fullWidth
          value={customerName}
          onChange={(e) => setCustomerName(e.target.value)}
          InputLabelProps={{
            style: { color: "#d4af37" },
          }}
          sx={{
             backgroundColor: "rgba(221, 215, 215, 0.04)",
            borderRadius: 1.5,
            input: { color: "#f8f5f0" },
            "& .MuiOutlinedInput-root": {
              "& fieldset": {
                borderColor: "rgba(212, 175, 55, 0.4)",
              },
              "&:hover fieldset": {
                borderColor: "#d4af37",
              },
              "&.Mui-focused fieldset": {
                borderColor: "#f3e5ab",
              },
            },
          }}
        />
      </Paper>

      <Divider
        sx={{
          mb: 5,
          "&::before, &::after": {
            borderColor: "rgba(212, 175, 55, 0.35)",
          },
        }}
      >
        <Chip
          label={`ROYAL COLLECTION (${products.length})`}
          sx={{
            fontFamily: "'Playfair Display', 'Georgia', serif",
            fontWeight: "bold",
            letterSpacing: "1.5px",
            px: 2.5,
            py: 0.5,
            backgroundColor: "#16213e",
            color: "#d4af37",
            border: "1px solid #d4af37",
          }}
        />
      </Divider>

      {/* PRODUCTS GRID */}
      <Grid container spacing={4} justifyContent="center">
        {products.map((item) => (
          <Grid item key={item._id} xs={12} sm={6} md={4} lg={3}>
            <Card
              elevation={8}
              sx={{
                borderRadius: 3,
                overflow: "hidden",
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                background: "linear-gradient(180deg, #16213e 0%, #0f172a 100%)",
                border: "1px solid rgba(212, 175, 55, 0.3)",
                transition: "all 0.35s ease",
                "&:hover": {
                  transform: "translateY(-8px)",
                  border: "1px solid #d4af37",
                  boxShadow: "0 16px 36px rgba(212, 175, 55, 0.22)",
                },
              }}
            >
              <Box sx={{ position: "relative", backgroundColor: "#0b132b" }}>
                <CardMedia
                  component="img"
                  height="210"
                  image={item.image}
                  alt={item.name}
                  sx={{
                    objectFit: "cover",
                    borderBottom: "1px solid rgba(212, 175, 55, 0.25)",
                  }}
                />
                {item.offer && (
                  <Chip
                    label={item.offer}
                    size="small"
                    sx={{
                      position: "absolute",
                      top: 12,
                      right: 12,
                      fontWeight: "bold",
                      background: "linear-gradient(45deg, #b8860b, #f3e5ab)",
                      color: "#0b132b",
                      boxShadow: "0 4px 10px rgba(0,0,0,0.4)",
                    }}
                  />
                )}
              </Box>

              <CardContent sx={{ textAlign: "left", pb: 1, pt: 2.5 }}>
                <Typography
                  variant="h6"
                  noWrap
                  sx={{
                    fontFamily: "'Playfair Display', 'Georgia', serif",
                    fontWeight: 600,
                    color: "#f8f5f0",
                    letterSpacing: "0.5px",
                  }}
                >
                  {item.name}
                </Typography>
                <Typography
                  variant="h5"
                  sx={{
                    mt: 0.8,
                    fontWeight: "bold",
                    color: "#d4af37",
                  }}
                >
                  ₹{item.price}
                </Typography>
              </CardContent>

              <CardActions sx={{ px: 2.5, pb: 2.5, pt: 1 }}>
                <Button
                  variant="contained"
                  fullWidth
                  onClick={() => placeOrder(item)}
                  sx={{
                    py: 1.1,
                    borderRadius: 2,
                    fontWeight: "bold",
                    letterSpacing: "1px",
                    color: "#0b132b",
                    background: "linear-gradient(45deg, #b8860b 0%, #d4af37 50%, #f3e5ab 100%)",
                    boxShadow: "0 4px 15px rgba(212, 175, 55, 0.35)",
                    transition: "all 0.3s ease",
                    "&:hover": {
                      background: "linear-gradient(45deg, #d4af37 0%, #f3e5ab 100%)",
                      boxShadow: "0 6px 20px rgba(212, 175, 55, 0.55)",
                    },
                  }}
                >
                  Order Now
                </Button>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}

export default UserProduct;
