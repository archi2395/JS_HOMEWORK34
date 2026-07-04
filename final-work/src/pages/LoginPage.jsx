import {
  Box,
  Button,
  IconButton,
  InputAdornment,
  TextField,
} from '@mui/material';
import { Visibility, VisibilityOff } from '@mui/icons-material';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import logo from '../assets/rozetka.png';

function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const login = () => {
    localStorage.setItem('token', 'fake-token');
    navigate('/products');
  };

  return (
    <Box className="login-page">
      <Box className="login-card">
        <img src={logo} alt="ROZETKA" className="login-logo" />

        <form onSubmit={handleSubmit(login)} className="login-form">
          <TextField
            placeholder="User Name"
            {...register('username', { required: true })}
            error={Boolean(errors.username)}
          />

          <TextField
            placeholder="Password"
            type={showPassword ? 'text' : 'password'}
            {...register('password', { required: true })}
            error={Boolean(errors.password)}
            slotProps={{
              input: {
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      className="eye-button"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                ),
              },
            }}
          />

          <Button type="submit" className="login-button">
            Login
          </Button>
        </form>
      </Box>
    </Box>
  );
}

export default LoginPage;