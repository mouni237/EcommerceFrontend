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

function AdminProduct() {
  const [products, setProducts] = useState([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [offer, setOffer] = useState("");
  const [imgUrl, setImgUrl] = useState("");
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    fetchProducts();
  }, []);

  function fetchProducts() {
    axios
      .get("http://localhost:1000/products")
      .then((res) => setProducts(res.data));
  }

  function handleSaveProduct(e) {
    e.preventDefault();
    const productData = { name, price, offer, image: imgUrl };

    if (editId) {
      axios
        .put(`http://localhost:1000/products/${editId}`, productData)
        .then(() => {
          resetForm();
          fetchProducts();
        });
    } else {
      axios.post("http://localhost:1000/products", productData).then(() => {
        resetForm();
        fetchProducts();
      });
    }
  }

  function handleEdit(item) {
    setEditId(item._id);
    setName(item.name);
    setPrice(item.price);
    setOffer(item.offer);
    setImgUrl(item.image);
  }

  function handleDelete(id) {
    axios
      .delete(`http://localhost:1000/products/${id}`)
      .then(() => fetchProducts());
  }

  function resetForm() {
    setEditId(null);
    setName("");
    setPrice("");
    setOffer("");
    setImgUrl("");
  }

  return (
    <Box
      sx={{
        maxWidth: "1200px",
        margin: "auto",
        padding: 4,
        background: "linear-gradient(180deg, #0B132B 0%, #1C2541 100%)",
        minHeight: "100vh",
        borderRadius: 3,
      }}
    >
      {/* ROYAL FORM SECTION */}
      <Paper
        elevation={8}
        sx={{
          maxWidth: "550px",
          margin: "0 auto 45px auto",
          padding: 4,
          borderRadius: 4,
          backgroundColor: "#FAF9F6",
          border: "2px solid #D4AF37",
          boxShadow: "0 12px 32px rgba(212, 175, 55, 0.2)",
        }}
      >
        <Typography
          variant="h5"
          sx={{
            fontFamily: "Georgia, serif",
            fontWeight: "bold",
            color: "#0B132B",
            letterSpacing: "0.5px",
          }}
          gutterBottom
        >
          {editId ? "Edit Royal Collection Item" : "Admin — Add Luxury Product"}
        </Typography>

        <Typography variant="body2" sx={{ color: "#5C677D", mb: 3 }}>
          Curate your catalog below to save directly to MongoDB
        </Typography>

        <form onSubmit={handleSaveProduct}>
          <TextField
            label="Product Name"
            variant="outlined"
            fullWidth
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            sx={{ mb: 2, backgroundColor: "#FFFFFF" }}
          />
          <TextField
            label="Price (₹)"
            type="number"
            variant="outlined"
            fullWidth
            required
            value={price}
            onChange={(e) => setPrice(e.target.value)}
            sx={{ mb: 2, backgroundColor: "#FFFFFF" }}
          />
          <TextField
            label="Offer (e.g. 20% Off)"
            variant="outlined"
            fullWidth
            value={offer}
            onChange={(e) => setOffer(e.target.value)}
            sx={{ mb: 2, backgroundColor: "#FFFFFF" }}
          />
          <TextField
            label="Product Image URL"
            variant="outlined"
            fullWidth
            required
            value={imgUrl}
            onChange={(e) => setImgUrl(e.target.value)}
            sx={{ mb: 3, backgroundColor: "#FFFFFF" }}
          />

          <Box sx={{ display: "flex", justifyContent: "center", gap: 2 }}>
            <Button
              type="submit"
              variant="contained"
              size="large"
              sx={{
                px: 4,
                py: 1.2,
                borderRadius: 2,
                fontWeight: "bold",
                letterSpacing: "1px",
                color: editId ? "#0B132B" : "#D4AF37",
                background: editId
                  ? "linear-gradient(45deg, #D4AF37, #F3E5AB)"
                  : "linear-gradient(45deg, #0B132B, #1C2541)",
                border: "1px solid #D4AF37",
                boxShadow: "0 4px 15px rgba(212, 175, 55, 0.3)",
                "&:hover": {
                  background: "#D4AF37",
                  color: "#0B132B",
                },
              }}
            >
              {editId ? "Update Product" : "Add Product"}
            </Button>

            {editId && (
              <Button
                variant="outlined"
                size="large"
                onClick={resetForm}
                sx={{
                  borderRadius: 2,
                  color: "#0B132B",
                  borderColor: "#0B132B",
                }}
              >
                Cancel
              </Button>
            )}
          </Box>
        </form>
      </Paper>

      {/* GOLD DIVIDER */}
      <Divider
        sx={{
          mb: 4,
          "&::before, &::after": { borderColor: "#D4AF37" },
        }}
      >
        <Chip
          label={`ROYAL COLLECTION (${products.length})`}
          sx={{
            fontFamily: "Georgia, serif",
            fontWeight: "bold",
            letterSpacing: "1px",
            px: 2.5,
            py: 0.5,
            backgroundColor: "#D4AF37",
            color: "#0B132B",
            boxShadow: "0 4px 12px rgba(212, 175, 55, 0.4)",
          }}
        />
      </Divider>

      {/* ROYAL PRODUCTS GRID SECTION */}
      <Grid container spacing={3} justifyContent="center">
        {products.map((item) => (
          <Grid item key={item._id} xs={12} sm={6} md={4} lg={3}>
            <Card
              elevation={6}
              sx={{
                borderRadius: 4,
                overflow: "hidden",
                backgroundColor: "#FAF9F6",
                border: "1.5px solid #D4AF37",
                transition: "transform 0.3s, box-shadow 0.3s",
                "&:hover": {
                  transform: "translateY(-8px)",
                  boxShadow: "0 14px 28px rgba(212, 175, 55, 0.35)",
                },
              }}
            >
              <Box sx={{ position: "relative", backgroundColor: "#FFFFFF" }}>
                <CardMedia
                  component="img"
                  height="190"
                  image={item.image}
                  alt={item.name}
                  sx={{
                    objectFit: "cover",
                    borderBottom: "2px solid #D4AF37",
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
                      backgroundColor: "#0B132B",
                      color: "#D4AF37",
                      border: "1px solid #D4AF37",
                      boxShadow: 3,
                    }}
                  />
                )}
              </Box>

              <CardContent sx={{ textAlign: "left", pb: 1 }}>
                <Typography
                  variant="h6"
                  sx={{
                    fontFamily: "Georgia, serif",
                    fontWeight: "bold",
                    color: "#0B132B",
                  }}
                  noWrap
                >
                  {item.name}
                </Typography>
                <Typography
                  variant="h5"
                  sx={{
                    mt: 0.5,
                    fontWeight: "bold",
                    color: "#B8860B",
                  }}
                >
                  ₹{item.price}
                </Typography>
              </CardContent>

              <CardActions sx={{ justifyContent: "space-between", px: 2, pb: 2 }}>
                <Button
                  variant="contained"
                  size="small"
                  onClick={() => handleEdit(item)}
                  sx={{
                    borderRadius: 2,
                    fontWeight: "bold",
                    width: "48%",
                    backgroundColor: "#D4AF37",
                    color: "#0B132B",
                    "&:hover": { backgroundColor: "#B8860B", color: "#FFFFFF" },
                  }}
                >
                  Edit
                </Button>
                <Button
                  variant="outlined"
                  size="small"
                  onClick={() => handleDelete(item._id)}
                  sx={{
                    borderRadius: 2,
                    fontWeight: "bold",
                    width: "48%",
                    color: "#8B0000",
                    borderColor: "#8B0000",
                    "&:hover": {
                      backgroundColor: "#8B0000",
                      color: "#FFFFFF",
                      borderColor: "#8B0000",
                    },
                  }}
                >
                  Delete
                </Button>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}

export default AdminProduct;
