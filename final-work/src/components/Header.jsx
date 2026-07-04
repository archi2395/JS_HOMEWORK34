import { Box, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import logo from '../assets/rozetka.png'

function Header() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem('token');
    navigate('/');
  };

  return (
    <Box className="header">
      <img src={logo} alt="ROZETKA" className="header-logo" />

      <Button variant="contained" color="success" onClick={logout}>
        Logout
      </Button>
    </Box>
  );
}

export default Header;