import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Layout from './components/Layout';
import { CartProvider } from './context/CartContext';
import { ThemeProvider } from './context/ThemeContext';
import Accessories from './pages/Accessories';
import Computers from './pages/Computers';
import CategoryProducts from './pages/CategoryProducts';
import Home from './pages/Home';
import ProductDetail from './pages/ProductDetail';
import Orders from './pages/Orders';
import Profile from './pages/Profile';

export default function App() {
  return (
    <ThemeProvider>
      <CartProvider>
        <BrowserRouter>
          <Routes>
            <Route element={<Layout />}>
              <Route path="/" element={<Home />} />
              <Route path="/kategoriya/:slug" element={<CategoryProducts />} />
              <Route path="/computers" element={<Computers />} />
              <Route path="/computers/:id" element={<ProductDetail />} />
              <Route path="/accessories" element={<Accessories />} />
              <Route path="/accessories/:id" element={<ProductDetail />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="/profile/orders" element={<Orders />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </CartProvider>
    </ThemeProvider>
  );
}
