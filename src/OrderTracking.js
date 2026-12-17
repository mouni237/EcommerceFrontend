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
  CardContent,
  CardActions,
  Chip,
  Divider,
  Avatar,
  Stack,
} from "@mui/material";

function OrderTracking() {
  const [orders, setOrders] = useState([]);
  const [searchId, setSearchId] = useState("");

  useEffect(() => {
    fetchOrders();
  }, []);

  function fetchOrders() {
    axios.get("http://localhost:1000/orders").then((res) => setOrders(res.data));
  }

  function updateStatus(id, newStatus) {
    axios.put(`http://localhost:1000/orders/${id}`, { status: newStatus }).then(() => {
      fetchOrders();
    });
  }

  const filteredOrders = orders.filter((o) =>
    o.orderId.toLowerCase().includes(searchId.toLowerCase())
  );

  return (
    <Box
      sx={{
        maxWidth: "1200px",
        margin: "auto",
        padding: 4,
        backgroundColor: "#FAF8F5", // Soft Royal Ivory
        minHeight: "100vh",
        borderRadius: 4,
      }}
    >
      {/* ROYAL SEARCH HEADER */}
      <Paper
        elevation={6}
        sx={{
          maxWidth: "520px",
          margin: "0 auto 45px auto",
          padding: 4,
          borderRadius: 4,
          background: "linear-gradient(135deg, #0B132B 0%, #1C2541 100%)", // Midnight Navy
          border: "1px solid #D4AF37", // Gold Border
          boxShadow: "0 12px 32px rgba(11, 19, 43, 0.25)",
          color: "#FFFFFF",
        }}
      >
        <Typography
          variant="h4"
          sx={{
            fontFamily: "'Playfair Display', Georgia, serif",
            fontWeight: "bold",
            color: "#D4AF37", // Champagne Gold
            letterSpacing: "1px",
            gutterBottom: true,
            mb: 1,
          }}
        >
          Royal Order Concierge
        </Typography>
        <Typography
          variant="body2"
          sx={{ mb: 3, color: "#E0E0E0", letterSpacing: "0.3px" }}
        >
          Enter your Order ID below to track live dispatch status
        </Typography>
        <TextField
          label="Search by Order ID (e.g. ORD1234)"
          variant="outlined"
          fullWidth
          value={searchId}
          onChange={(e) => setSearchId(e.target.value)}
          sx={{
            backgroundColor: "#FFFFFF",
            borderRadius: 2,
            "& .MuiOutlinedInput-root": {
              "& fieldset": { borderColor: "#D4AF37" },
              "&:hover fieldset": { borderColor: "#B5952F" },
              "&.Mui-focused fieldset": { borderColor: "#D4AF37", borderWidth: 2 },
            },
            "& .MuiInputLabel-root.Mui-focused": { color: "#0B132B", fontWeight: "bold" },
          }}
        />
      </Paper>

      {/* ROYAL DIVIDER */}
      <Divider
        sx={{
          mb: 5,
          "&::before, &::after": { borderColor: "rgba(212, 175, 55, 0.5)" },
        }}
      >
        <Chip
          label={`TOTAL ORDERS (${filteredOrders.length})`}
          sx={{
            backgroundColor: "#0B132B",
            color: "#D4AF37",
            border: "1px solid #D4AF37",
            fontWeight: "bold",
            letterSpacing: "1.5px",
            px: 2.5,
            py: 0.5,
          }}
        />
      </Divider>

      {/* ROYAL ORDERS GRID */}
      <Grid container spacing={3} justifyContent="center">
        {filteredOrders.map(({ _id, orderId, productName, price, customerName, status }) => (
          <Grid item key={_id} xs={12} sm={6} md={4} lg={3}>
            <Card
              elevation={4}
              sx={{
                borderRadius: 3,
                padding: 1,
                backgroundColor: "#FFFFFF",
                border: "1px solid rgba(212, 175, 55, 0.45)",
                borderTop:
                  status === "Delivered"
                    ? "5px solid #1B4332" // Royal Emerald
                    : "5px solid #D4AF37", // Champagne Gold
                transition: "transform 0.3s ease, box-shadow 0.3s ease",
                "&:hover": {
                  transform: "translateY(-6px)",
                  boxShadow: "0 14px 28px rgba(11, 19, 43, 0.16)",
                },
              }}
            >
              <CardContent sx={{ textAlign: "left" }}>
                <Stack
                  direction="row"
                  justifyContent="space-between"
                  alignItems="center"
                  sx={{ mb: 2 }}
                >
                  <Typography
                    variant="subtitle1"
                    sx={{
                      fontFamily: "'Playfair Display', Georgia, serif",
                      fontWeight: "bold",
                      color: "#0B132B",
                      letterSpacing: "0.5px",
                    }}
                  >
                    {orderId}
                  </Typography>
                  <Chip
                    label={status}
                    size="small"
                    sx={{
                      fontWeight: "bold",
                      letterSpacing: "0.5px",
                      color: status === "Delivered" ? "#FFFFFF" : "#0B132B",
                      backgroundColor:
                        status === "Delivered"
                          ? "#1B4332" // Deep Emerald
                          : status === "In Transit"
                          ? "#F3D060" // Warm Gold
                          : "#E6C252", // Soft Gold
                    }}
                  />
                </Stack>

                <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mb: 2 }}>
                  <Avatar
                    sx={{
                      bgcolor: "#0B132B",
                      color: "#D4AF37",
                      border: "1px solid #D4AF37",
                      width: 36,
                      height: 36,
                      fontSize: 15,
                      fontWeight: "bold",
                    }}
                  >
                    {customerName ? customerName.charAt(0).toUpperCase() : "U"}
                  </Avatar>
                  <Typography variant="body1" fontWeight="bold" sx={{ color: "#1C2541" }}>
                    {customerName}
                  </Typography>
                </Stack>

                <Divider sx={{ my: 1.5, borderColor: "rgba(212, 175, 55, 0.3)" }} />

                <Typography variant="caption" sx={{ color: "#6C757D", textTransform: "uppercase", letterSpacing: "0.8px" }}>
                  Product
                </Typography>
                <Typography
                  variant="subtitle1"
                  sx={{
                    fontFamily: "'Playfair Display', Georgia, serif",
                    fontWeight: "bold",
                    color: "#0B132B",
                    mb: 1.5,
                  }}
                >
                  {productName}
                </Typography>

                <Typography variant="caption" sx={{ color: "#6C757D", textTransform: "uppercase", letterSpacing: "0.8px" }}>
                  Amount Paid
                </Typography>
                <Typography
                  variant="h6"
                  sx={{
                    fontWeight: "bold",
                    color: "#9E7B1C", // Deep Antique Gold
                  }}
                >
                  ₹{price}
                </Typography>
              </CardContent>

              <CardActions sx={{ justifyContent: "space-between", px: 2, pb: 2 }}>
                <Button
                  variant="outlined"
                  size="small"
                  onClick={() => updateStatus(_id, "In Transit")}
                  sx={{
                    borderRadius: 2,
                    fontWeight: "bold",
                    width: "48%",
                    color: "#0B132B",
                    borderColor: "#D4AF37",
                    "&:hover": {
                      borderColor: "#0B132B",
                      backgroundColor: "rgba(212, 175, 55, 0.12)",
                    },
                  }}
                >
                  In Transit
                </Button>
                <Button
                  variant="contained"
                  size="small"
                  onClick={() => updateStatus(_id, "Delivered")}
                  sx={{
                    borderRadius: 2,
                    fontWeight: "bold",
                    width: "48%",
                    background: "linear-gradient(45deg, #0B132B 30%, #1C2541 90%)",
                    color: "#D4AF37",
                    border: "1px solid #D4AF37",
                    "&:hover": {
                      background: "linear-gradient(45deg, #1C2541 30%, #0B132B 90%)",
                    },
                  }}
                >
                  Delivered
                </Button>
              </CardActions>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
}

export default OrderTracking;




















// import React from 'react'
// import axios from'axios'
// import  { useState,useEffect } from 'react';
// const OrderTracking=()=>{
//     const[orders,setOrders]=useState([]);
//     const[search,setSearch]=useState("");
//     useEffect(()=>{
//         axios.get("http://localhost:1000")
//         .then((res)=>{setOrders(res.data)})
//     },[])
//     console.log(orders)


//     const posting=()=>{
//         axios.post("http://localhost:1000/contact",
//             {"name":"mouni",
//                 "dept":"AI & DS"
//             }
//         )
//     }


//     const filterval= orders.filter((item)=>item.orderId.toString().includes(search))
//     console.log(filterval)
//   return (
//     <div>
//         <h2>Order Tracking</h2>
//         <input onChange={(e)=>setSearch(e.target.value)}/>
//         {/* {search} */}
//        {filterval.map((x)=>{
//         return(
//             <>
//             <h3>{x.orderId}</h3>
//                 {x.orderLocation}
//                 {x.orderStatus}
//                 {x.orderPayment}
//                 {x.orderPrice}
//                 {x.orderName}
//                 {x.orderContact}
//                 {x.orderDate}
//                 {x.orderTime}
//                 {x.shippedDate}
//                 {x.shippedTime}
//                 {x.deliveredTime}
//                 {x.deliveredDate}
//                 {x.shipmentLocation}
//                 {x.shipmentLocation}
//                 {x.transitLocation}
//                 {x.transitTime}
//                 {x.transitDate}
//                 {x.orderProduct}
//                 {x.productImg}
//             </>
//         )
//        })}
//       <br></br> <br></br><button onClick={posting}>BUTTON</button>
//       {/* {
//          orders.map((i)=>{
//             return(
//                 <>
//                 <h3>{i.orderId}</h3>
//                 <h3>{i.orderLocation}</h3>
//                 <h3>{i.orderStatus}</h3>
//                 <h3>{i.orderPayment}</h3>
//                 <h3>{i.orderPrice}</h3>
//                 <h3>{i.orderName}</h3>
//                 <h3>{i.orderContact}</h3>
//                 <h3>{i.orderDate}</h3>
//                 <h3>{i.orderTime}</h3>
//                 <h3>{i.shippedDate}</h3>
//                 <h3>{i.shippedTime}</h3>
//                 <h3>{i.deliveredTime}</h3>
//                 <h3>{i.deliveredDate}</h3>
//                 <h3>{i.shipmentLocation}</h3>
//                 <h3>{i.shipmentLocation}</h3>
//                 <h3>{i.transitLocation}</h3>
//                 <h3>{i.transitTime}</h3>
//                 <h3>{i.transitDate}</h3>
//                 <h3>{i.orderProduct}</h3>
//                 <h3>{i.productImg}</h3>
//                 </>
//             )
//          })
//       } */}
//     </div>
//   )
// }

// export default OrderTracking





// // // import React, { useState, useEffect } from 'react';
// // // import axios from 'axios';

// // // import {
// // //   Box,
// // //   Stepper,
// // //   Step,
// // //   StepLabel,
// // //   ThemeProvider,
// // //   createTheme,
// // //   TextField,
// // //   Button,
// // //   Typography,
// // //   Card,
// // //   CardContent,
// // //   Chip,
// // //   Avatar,
// // //   Divider,
// // //   InputAdornment
// // // } from '@mui/material';

// // // import { lime, purple } from '@mui/material/colors';

// // // import Inventory2Icon from '@mui/icons-material/Inventory2';
// // // import PersonIcon from '@mui/icons-material/Person';
// // // import LocationOnIcon from '@mui/icons-material/LocationOn';
// // // import PaymentIcon from '@mui/icons-material/Payment';
// // // import PhoneIcon from '@mui/icons-material/Phone';
// // // import ArrowForwardIcon from '@mui/icons-material/ArrowForward';


// // // // THEME

// // // const theme = createTheme({
// // //   palette: {
// // //     primary: lime,
// // //     secondary: purple
// // //   }
// // // });


// // // // STEPS

// // // const steps = [
// // //   'Confirmed',
// // //   'In Transit',
// // //   'Out for Delivery',
// // //   'Delivered'
// // // ];


// // // const OrderTracking = () => {

// // //   const [orders, setOrders] = useState([]);
// // //   const [search, setSearch] = useState('');


// // //   // GET DATA

// // //   useEffect(() => {

// // //     axios.get('http://localhost:1000')
// // //       .then((res) => {
// // //         setOrders(res.data);
// // //       })
// // //       .catch((err) => {
// // //         console.log(err);
// // //       });

// // //   }, []);


// // //   // POST DATA

// // //   const posting = () => {

// // //     axios.post('http://localhost:1000/contact', {
// // //       name: 'mouni',
// // //       dept: 'AI & DS'
// // //     })
// // //       .then((res) => {
// // //         console.log(res.data);
// // //       })
// // //       .catch((err) => {
// // //         console.log(err);
// // //       });

// // //   };


// // //   // FILTER ORDER ID

// // //   const filterval = orders.filter((item) =>
// // //     String(item.orderId ?? '').includes(search)
// // //   );


// // //   // ACTIVE STEP

// // //   const getActiveStep = (status) => {

// // //     const value = String(status).toLowerCase();

// // //     if (value.includes('delivered')) {
// // //       return 3;
// // //     }
// // //     else if (value.includes('out for delivery')) {
// // //       return 2;
// // //     }
// // //     else if (value.includes('transit')) {
// // //       return 1;
// // //     }
// // //     else {
// // //       return 0;
// // //     }

// // //   };


// // //   return (

// // //     <ThemeProvider theme={theme}>

// // //       <Box sx={{
// // //         minHeight: '100vh',
// // //         background: '#EEF0FF',
// // //         padding: 3
// // //       }}>

// // //         {/* HEADER */}

// // //         <Box sx={{
// // //           display: 'flex',
// // //           alignItems: 'center',
// // //           gap: 1,
// // //           mb: 4
// // //         }}>

// // //           <Inventory2Icon
// // //             color="secondary"
// // //             sx={{ fontSize: 35 }}
// // //           />

// // //           <Typography variant="h4" fontWeight="bold">
// // //             TrackOrder
// // //           </Typography>

// // //         </Box>


// // //         {/* SEARCH */}

// // //         <Card sx={{
// // //           maxWidth: 600,
// // //           mx: 'auto',
// // //           mb: 4,
// // //           borderRadius: 3
// // //         }}>

// // //           <CardContent>

// // //             <Typography variant="h5" fontWeight="bold" mb={2}>
// // //               Track Your Order
// // //             </Typography>

// // //             <TextField
// // //               fullWidth
// // //               label="Enter Order ID"
// // //               placeholder="Search your order"
// // //               value={search}
// // //               onChange={(e) => setSearch(e.target.value)}
// // //               InputProps={{
// // //                 endAdornment: (
// // //                   <InputAdornment position="end">
// // //                     <ArrowForwardIcon color="secondary" />
// // //                   </InputAdornment>
// // //                 )
// // //               }}
// // //             />

// // //           </CardContent>

// // //         </Card>


// // //         {/* ORDER DETAILS */}

// // //         {filterval.map((x) => (

// // //           <Card
// // //             key={x.orderId}
// // //             sx={{
// // //               maxWidth: 850,
// // //               mx: 'auto',
// // //               mb: 3,
// // //               borderRadius: 3,
// // //               boxShadow: 3
// // //             }}
// // //           >

// // //             <CardContent>

// // //               {/* ORDER ID */}

// // //               <Box sx={{
// // //                 display: 'flex',
// // //                 justifyContent: 'space-between',
// // //                 alignItems: 'center',
// // //                 flexWrap: 'wrap',
// // //                 gap: 1
// // //               }}>

// // //                 <Typography variant="h5" fontWeight="bold">
// // //                   Order ID: {x.orderId}
// // //                 </Typography>

// // //                 <Chip
// // //                   label={x.orderStatus}
// // //                   color="secondary"
// // //                 />

// // //               </Box>


// // //               <Divider sx={{ my: 2 }} />


// // //               {/* CUSTOMER */}

// // //               <Box sx={{
// // //                 display: 'flex',
// // //                 alignItems: 'center',
// // //                 gap: 2,
// // //                 mb: 2
// // //               }}>

// // //                 <Avatar sx={{
// // //                   bgcolor: 'secondary.main'
// // //                 }}>
// // //                   <PersonIcon />
// // //                 </Avatar>

// // //                 <Box>
// // //                   <Typography fontWeight="bold">
// // //                     {x.orderName}
// // //                   </Typography>

// // //                   <Typography color="text.secondary">
// // //                     Customer Name
// // //                   </Typography>
// // //                 </Box>

// // //               </Box>


// // //               {/* ORDER INFORMATION */}

// // //               <Typography variant="h6" fontWeight="bold" mb={2}>
// // //                 Order Information
// // //               </Typography>

// // //               <Box sx={{
// // //                 display: 'grid',
// // //                 gridTemplateColumns: {
// // //                   xs: '1fr',
// // //                   sm: '1fr 1fr'
// // //                 },
// // //                 gap: 2
// // //               }}>

// // //                 <Typography>
// // //                   <LocationOnIcon
// // //                     color="secondary"
// // //                     sx={{ verticalAlign: 'middle', mr: 1 }}
// // //                   />
// // //                   Location: {x.orderLocation}
// // //                 </Typography>

// // //                 <Typography>
// // //                   <PaymentIcon
// // //                     color="secondary"
// // //                     sx={{ verticalAlign: 'middle', mr: 1 }}
// // //                   />
// // //                   Payment: {x.orderPayment}
// // //                 </Typography>

// // //                 <Typography>
// // //                   <PhoneIcon
// // //                     color="secondary"
// // //                     sx={{ verticalAlign: 'middle', mr: 1 }}
// // //                   />
// // //                   Contact: {x.orderContact}
// // //                 </Typography>

// // //                 <Typography>
// // //                   Price: {x.orderPrice}
// // //                 </Typography>

// // //                 <Typography>
// // //                   Order Date: {x.orderDate}
// // //                 </Typography>

// // //                 <Typography>
// // //                   Order Time: {x.orderTime}
// // //                 </Typography>

// // //                 <Typography>
// // //                   Shipped Date: {x.shippedDate}
// // //                 </Typography>

// // //                 <Typography>
// // //                   Shipped Time: {x.shippedTime}
// // //                 </Typography>

// // //                 <Typography>
// // //                   Delivered Date: {x.deliveredDate}
// // //                 </Typography>

// // //                 <Typography>
// // //                   Delivered Time: {x.deliveredTime}
// // //                 </Typography>

// // //                 <Typography>
// // //                   Shipment Location: {x.shipmentLocation}
// // //                 </Typography>

// // //                 <Typography>
// // //                   Transit Location: {x.transitLocation}
// // //                 </Typography>

// // //                 <Typography>
// // //                   Transit Time: {x.transitTime}
// // //                 </Typography>

// // //                 <Typography>
// // //                   Transit Date: {x.transitDate}
// // //                 </Typography>

// // //                 <Typography>
// // //                   Product: {x.orderProduct}
// // //                 </Typography>

// // //               </Box>


// // //               {/* PRODUCT IMAGE */}

// // //               {x.productImg && (
// // //                 <Box sx={{ mt: 3 }}>

// // //                   <Typography fontWeight="bold" mb={1}>
// // //                     Product Image
// // //                   </Typography>

// // //                   <Box
// // //                     component="img"
// // //                     src={x.productImg}
// // //                     alt={x.orderProduct}
// // //                     sx={{
// // //                       width: 150,
// // //                       height: 150,
// // //                       objectFit: 'contain',
// // //                       borderRadius: 2
// // //                     }}
// // //                   />

// // //                 </Box>
// // //               )}


// // //               <Divider sx={{ my: 3 }} />


// // //               {/* MATERIAL UI STEPPER */}

// // //               <Typography
// // //                 variant="h6"
// // //                 fontWeight="bold"
// // //                 mb={3}
// // //               >
// // //                 Delivery Tracking
// // //               </Typography>

// // //               <Stepper
// // //                 activeStep={getActiveStep(x.orderStatus)}
// // //                 alternativeLabel
// // //               >

// // //                 {steps.map((label) => (

// // //                   <Step key={label}>

// // //                     <StepLabel>
// // //                       {label}
// // //                     </StepLabel>

// // //                   </Step>

// // //                 ))}

// // //               </Stepper>

// // //             </CardContent>

// // //           </Card>

// // //         ))}


// // //         {/* NO ORDER FOUND */}

// // //         {search !== '' && filterval.length === 0 && (

// // //           <Typography
// // //             textAlign="center"
// // //             color="error"
// // //             variant="h6"
// // //           >
// // //             No Order Found!
// // //           </Typography>

// // //         )}


// // //         {/* POST BUTTON */}

// // //         <Box sx={{
// // //           textAlign: 'center',
// // //           mt: 4
// // //         }}>

// // //           <Button
// // //             variant="contained"
// // //             color="primary"
// // //             onClick={posting}
// // //           >
// // //             POST
// // //           </Button>

// // //           <Button
// // //             variant="contained"
// // //             color="secondary"
// // //             sx={{ ml: 2 }}
// // //             onClick={() => console.log('Purple Theme')}
// // //           >
// // //             Secondary
// // //           </Button>

// // //         </Box>

// // //       </Box>

// // //     </ThemeProvider>

// // //   );

// // // };

// // // export default OrderTracking;



// // import React, { useState, useEffect } from 'react';
// // import axios from 'axios';

// // import {
// //   Box,
// //   Typography,
// //   Avatar,
// //   TextField,
// //   Button,
// //   Card,
// //   CardContent,
// //   Chip,
// //   Stepper,
// //   Step,
// //   StepLabel,
// //   Divider,
// //   InputAdornment,
// //   ThemeProvider,
// //   createTheme
// // } from '@mui/material';

// // import { lime, purple } from '@mui/material/colors';

// // import Inventory2Icon from '@mui/icons-material/Inventory2';
// // import PersonIcon from '@mui/icons-material/Person';
// // import LocationOnIcon from '@mui/icons-material/LocationOn';
// // import PaymentIcon from '@mui/icons-material/Payment';
// // import PhoneIcon from '@mui/icons-material/Phone';
// // import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
// // import CheckCircleIcon from '@mui/icons-material/CheckCircle';
// // import LocalShippingIcon from '@mui/icons-material/LocalShipping';
// // import HomeIcon from '@mui/icons-material/Home';


// // // ================= THEME =================

// // const theme = createTheme({
// //   palette: {
// //     primary: lime,
// //     secondary: purple,
// //     background: {
// //       default: '#EEF0FF',
// //       paper: '#FFFFFF'
// //     }
// //   },
// //   typography: {
// //     fontFamily: 'Arial, sans-serif'
// //   }
// // });


// // // ================= STEPS =================

// // const steps = [
// //   {
// //     label: 'Confirmed',
// //     icon: <CheckCircleIcon />
// //   },
// //   {
// //     label: 'In Transit',
// //     icon: <LocalShippingIcon />
// //   },
// //   {
// //     label: 'Out for Delivery',
// //     icon: <HomeIcon />
// //   },
// //   {
// //     label: 'Delivered',
// //     icon: <CheckCircleIcon />
// //   }
// // ];


// // // ================= MAIN COMPONENT =================

// // const OrderTracking = () => {

// //   const [orders, setOrders] = useState([]);
// //   const [search, setSearch] = useState('');


// //   // ================= GET DATA =================

// //   useEffect(() => {

// //     axios.get('http://localhost:1000')
// //       .then((res) => {
// //         setOrders(res.data);
// //       })
// //       .catch((err) => {
// //         console.log(err);
// //       });

// //   }, []);


// //   // ================= POST DATA =================

// //   const posting = () => {

// //     axios.post('http://localhost:1000/contact', {
// //       name: 'mouni',
// //       dept: 'AI & DS'
// //     })
// //       .then((res) => {
// //         console.log(res.data);
// //       })
// //       .catch((err) => {
// //         console.log(err);
// //       });

// //   };


// //   // ================= SEARCH =================

// //   const filterval = orders.filter((item) =>
// //     String(item.orderId ?? '').includes(search)
// //   );


// //   // ================= ACTIVE STEP =================

// //   const getActiveStep = (status) => {

// //     const value = String(status).toLowerCase();

// //     if (value.includes('delivered')) {
// //       return 3;
// //     }
// //     else if (value.includes('out for delivery')) {
// //       return 2;
// //     }
// //     else if (value.includes('transit')) {
// //       return 1;
// //     }
// //     else {
// //       return 0;
// //     }

// //   };


// //   // ================= RETURN =================

// //   return (

// //     <ThemeProvider theme={theme}>

// //       {/* MAIN BACKGROUND */}

// //       <Box sx={{
// //         minHeight: '100vh',
// //         background: '#EEF0FF',
// //         p: { xs: 2, md: 4 }
// //       }}>


// //         {/* MAIN CONTAINER */}

// //         <Box sx={{
// //           maxWidth: 1100,
// //           mx: 'auto'
// //         }}>


// //           {/* HEADER */}

// //           <Box sx={{
// //             display: 'flex',
// //             justifyContent: 'space-between',
// //             alignItems: 'center',
// //             mb: 5
// //           }}>

// //             {/* LOGO */}

// //             <Box sx={{
// //               display: 'flex',
// //               alignItems: 'center',
// //               gap: 1.5
// //             }}>

// //               <Avatar sx={{
// //                 bgcolor: 'secondary.main',
// //                 width: 48,
// //                 height: 48
// //               }}>
// //                 <Inventory2Icon />
// //               </Avatar>

// //               <Typography
// //                 variant="h5"
// //                 fontWeight="bold"
// //                 color="#25234A"
// //               >
// //                 TrackOrder
// //               </Typography>

// //             </Box>


// //             {/* PROFILE ICON */}

// //             <Avatar sx={{
// //               bgcolor: 'secondary.main',
// //               width: 45,
// //               height: 45
// //             }}>
// //               <PersonIcon />
// //             </Avatar>

// //           </Box>



// //           {/* SEARCH CARD */}

// //           <Card sx={{
// //             maxWidth: 650,
// //             mx: 'auto',
// //             mb: 5,
// //             borderRadius: 4,
// //             boxShadow: 3
// //           }}>

// //             <CardContent sx={{ p: 3 }}>

// //               <Typography
// //                 variant="h5"
// //                 fontWeight="bold"
// //                 textAlign="center"
// //                 mb={1}
// //               >
// //                 Track Your Order
// //               </Typography>

// //               <Typography
// //                 color="text.secondary"
// //                 textAlign="center"
// //                 mb={3}
// //               >
// //                 Enter your Order ID to know your delivery status
// //               </Typography>


// //               {/* SEARCH BAR */}

// //               <Box sx={{
// //                 display: 'flex',
// //                 gap: 1
// //               }}>

// //                 <TextField
// //                   fullWidth
// //                   label="Enter Order ID"
// //                   placeholder="Order ID"
// //                   value={search}
// //                   onChange={(e) => setSearch(e.target.value)}
// //                   InputProps={{
// //                     startAdornment: (
// //                       <InputAdornment position="start">
// //                         <Inventory2Icon color="secondary" />
// //                       </InputAdornment>
// //                     )
// //                   }}
// //                 />


// //                 {/* SEARCH BUTTON */}

// //                 <Button
// //                   variant="contained"
// //                   color="secondary"
// //                   sx={{
// //                     minWidth: 60,
// //                     borderRadius: 2
// //                   }}
// //                 >
// //                   <ArrowForwardIcon />
// //                 </Button>

// //               </Box>

// //             </CardContent>

// //           </Card>



// //           {/* ORDER DETAILS */}

// //           {filterval.map((x) => (

// //             <Card
// //               key={x.orderId}
// //               sx={{
// //                 mb: 4,
// //                 borderRadius: 4,
// //                 boxShadow: 3,
// //                 overflow: 'hidden'
// //               }}
// //             >

// //               <CardContent sx={{ p: { xs: 2, md: 4 } }}>


// //                 {/* ORDER HEADER */}

// //                 <Box sx={{
// //                   display: 'flex',
// //                   justifyContent: 'space-between',
// //                   alignItems: 'center',
// //                   flexWrap: 'wrap',
// //                   gap: 2
// //                 }}>

// //                   <Box>

// //                     <Typography
// //                       variant="h5"
// //                       fontWeight="bold"
// //                     >
// //                       Order #{x.orderId}
// //                     </Typography>

// //                     <Typography color="text.secondary">
// //                       Order Date: {x.orderDate}
// //                     </Typography>

// //                   </Box>


// //                   {/* ORDER STATUS */}

// //                   <Chip
// //                     label={x.orderStatus}
// //                     color="secondary"
// //                     sx={{
// //                       fontWeight: 'bold',
// //                       px: 1
// //                     }}
// //                   />

// //                 </Box>


// //                 <Divider sx={{ my: 3 }} />


// //                 {/* PRODUCT DETAILS */}

// //                 <Box sx={{
// //                   display: 'flex',
// //                   alignItems: 'center',
// //                   gap: 2,
// //                   mb: 3
// //                 }}>

// //                   {/* PRODUCT AVATAR */}

// //                   <Avatar
// //                     src={x.productImg || undefined}
// //                     variant="rounded"
// //                     sx={{
// //                       width: 90,
// //                       height: 90,
// //                       bgcolor: '#EEE8FF'
// //                     }}
// //                   >
// //                     <Inventory2Icon
// //                       color="secondary"
// //                       sx={{ fontSize: 40 }}
// //                     />
// //                   </Avatar>


// //                   <Box>

// //                     <Typography
// //                       variant="h6"
// //                       fontWeight="bold"
// //                     >
// //                       {x.orderProduct}
// //                     </Typography>

// //                     <Typography color="text.secondary">
// //                       Price: {x.orderPrice}
// //                     </Typography>

// //                     <Typography color="text.secondary">
// //                       Payment: {x.orderPayment}
// //                     </Typography>

// //                   </Box>

// //                 </Box>


// //                 <Divider sx={{ my: 3 }} />


// //                 {/* TRACKING PROGRESS */}

// //                 <Typography
// //                   variant="h6"
// //                   fontWeight="bold"
// //                   mb={3}
// //                 >
// //                   Delivery Tracking
// //                 </Typography>


// //                 <Stepper
// //                   activeStep={getActiveStep(x.orderStatus)}
// //                   alternativeLabel
// //                 >

// //                   {steps.map((step) => (

// //                     <Step key={step.label}>

// //                       <StepLabel icon={step.icon}>
// //                         {step.label}
// //                       </StepLabel>

// //                     </Step>

// //                   ))}

// //                 </Stepper>


// //                 <Divider sx={{ my: 3 }} />


// //                 {/* CUSTOMER DETAILS */}

// //                 <Typography
// //                   variant="h6"
// //                   fontWeight="bold"
// //                   mb={2}
// //                 >
// //                   Customer Details
// //                 </Typography>


// //                 <Box sx={{
// //                   display: 'grid',
// //                   gridTemplateColumns: {
// //                     xs: '1fr',
// //                     sm: '1fr 1fr'
// //                   },
// //                   gap: 2
// //                 }}>

// //                   <Typography>
// //                     <PersonIcon
// //                       color="secondary"
// //                       sx={{ verticalAlign: 'middle', mr: 1 }}
// //                     />
// //                     Customer: {x.orderName}
// //                   </Typography>


// //                   <Typography>
// //                     <PhoneIcon
// //                       color="secondary"
// //                       sx={{ verticalAlign: 'middle', mr: 1 }}
// //                     />
// //                     Contact: {x.orderContact}
// //                   </Typography>


// //                   <Typography>
// //                     <LocationOnIcon
// //                       color="secondary"
// //                       sx={{ verticalAlign: 'middle', mr: 1 }}
// //                     />
// //                     Location: {x.orderLocation}
// //                   </Typography>


// //                   <Typography>
// //                     <PaymentIcon
// //                       color="secondary"
// //                       sx={{ verticalAlign: 'middle', mr: 1 }}
// //                     />
// //                     Payment: {x.orderPayment}
// //                   </Typography>

// //                 </Box>


// //                 <Divider sx={{ my: 3 }} />


// //                 {/* SHIPPING DETAILS */}

// //                 <Typography
// //                   variant="h6"
// //                   fontWeight="bold"
// //                   mb={2}
// //                 >
// //                   Shipping Details
// //                 </Typography>


// //                 <Box sx={{
// //                   display: 'grid',
// //                   gridTemplateColumns: {
// //                     xs: '1fr',
// //                     sm: '1fr 1fr'
// //                   },
// //                   gap: 2
// //                 }}>

// //                   <Typography>
// //                     Order Time: {x.orderTime}
// //                   </Typography>

// //                   <Typography>
// //                     Shipped Date: {x.shippedDate}
// //                   </Typography>

// //                   <Typography>
// //                     Shipped Time: {x.shippedTime}
// //                   </Typography>

// //                   <Typography>
// //                     Shipment Location: {x.shipmentLocation}
// //                   </Typography>

// //                   <Typography>
// //                     Transit Location: {x.transitLocation}
// //                   </Typography>

// //                   <Typography>
// //                     Transit Date: {x.transitDate}
// //                   </Typography>

// //                   <Typography>
// //                     Transit Time: {x.transitTime}
// //                   </Typography>

// //                   <Typography>
// //                     Delivered Date: {x.deliveredDate}
// //                   </Typography>

// //                   <Typography>
// //                     Delivered Time: {x.deliveredTime}
// //                   </Typography>

// //                 </Box>

// //               </CardContent>

// //             </Card>

// //           ))}



// //           {/* NO ORDER FOUND */}

// //           {search !== '' && filterval.length === 0 && (

// //             <Typography
// //               textAlign="center"
// //               variant="h6"
// //               color="error"
// //             >
// //               No Order Found!
// //             </Typography>

// //           )}



// //           {/* POST BUTTON */}

// //           <Box sx={{
// //             display: 'flex',
// //             justifyContent: 'center',
// //             gap: 2,
// //             mt: 4
// //           }}>

// //             <Button
// //               variant="contained"
// //               color="primary"
// //               onClick={posting}
// //             >
// //               POST
// //             </Button>


// //             <Button
// //               variant="contained"
// //               color="secondary"
// //               onClick={() => console.log('Purple Theme')}
// //             >
// //               Secondary
// //             </Button>

// //           </Box>


// //         </Box>

// //       </Box>

// //     </ThemeProvider>

// //   );

// // };

// // export default OrderTracking;
