import React, { useState } from 'react';
import axios from 'axios';
import {
  Box,
  Card,
  CardContent,
  TextField,
  Button,
  Typography,
  Radio,
  RadioGroup,
  FormControlLabel,
  FormLabel,
} from '@mui/material';
import './Register.css';
import myBg from './bd.jpg';

function Register() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [phone, setPhone] = useState('');
  const [gender, setGender] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();

    const userData = { name, email, password, phone, gender };

    axios.post('http://localhost:5000/register', userData)
      .then((res) => {
        alert(res.data.message);
        setName('');
        setEmail('');
        setPassword('');
        setPhone('');
        setGender('');
      })
      .catch((err) => {
        console.log(err);
      });
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        backgroundImage: `url(${myBg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        paddingTop: 6,
      }}
    >
      <Card className="my-card">
        <CardContent>
          <Typography variant="h5" className="card-title">
            Create Account
          </Typography>
          <Typography variant="body2" className="card-subtitle">
            Please fill in your details to register
          </Typography>

          <form onSubmit={handleSubmit}>
            <div className="field-gap">
              <TextField
                label="Name"
                size="small"
                fullWidth
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
            </div>

            <div className="field-gap">
              <TextField
                label="Email"
                type="email"
                size="small"
                fullWidth
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="field-gap">
              <TextField
                label="Password"
                type="password"
                size="small"
                fullWidth
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            <div className="field-gap">
              <TextField
                label="Phone"
                size="small"
                fullWidth
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
              />
            </div>

            <div className="field-gap">
              <FormLabel>Gender</FormLabel>
              <RadioGroup
                row
                value={gender}
                onChange={(e) => setGender(e.target.value)}
              >
                <FormControlLabel value="Male" control={<Radio size="small" />} label="Male" />
                <FormControlLabel value="Female" control={<Radio size="small" />} label="Female" />
                <FormControlLabel value="Other" control={<Radio size="small" />} label="Other" />
              </RadioGroup>
            </div>

            <Button type="submit" variant="contained" color="success" fullWidth>
              Register Now
            </Button>

            <Typography className="bottom-text">
              Already have an account? <a href="#login">Login here</a>
            </Typography>
          </form> 
          
        </CardContent>
      </Card>
    </Box>
  );
}

export default Register;
