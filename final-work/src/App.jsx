import { Navigate, Route, Routes } from 'react-router-dom';
import LoginPage from './pages/LoginPage';
import ProductPage from './pages/ProductPage';
import PreviewPage from './pages/PreviewPage';

function PrivateRoute({ children }) {
  const token = localStorage.getItem('token');

  return token ? children : <Navigate to="/" />;
}

function App() {
  return (
    <Routes>
      <Route path="/" element={<LoginPage />} />

      <Route
        path="/products"
        element={
          <PrivateRoute>
            <ProductPage />
          </PrivateRoute>
        }
      />

      <Route
        path="/preview"
        element={
          <PrivateRoute>
            <PreviewPage />
          </PrivateRoute>
        }
      />
    </Routes>
  );
}

export default App;