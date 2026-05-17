import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { DataProvider } from './context/DataContext';
import { CartProvider } from './context/CartContext';
import { loadStripe } from '@stripe/stripe-js';
import { Elements } from '@stripe/react-stripe-js';
import Layout from './components/layout/Layout';
import Home from './pages/Home';
import Menu from './pages/Menu';
import About from './pages/About';
import Reservations from './pages/Reservations';
import Contact from './pages/Contact';
import Gallery from './pages/Gallery';
import Admin from './pages/admin';
import SignIn from './pages/SignIn';
import SignUp from './pages/SignUp';
import MyOrders from './pages/MyOrders';
import FloatingCart from './components/common/FloatingCart';

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY);

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <DataProvider>
          <CartProvider>
            <Elements stripe={stripePromise}>
              <Routes>
                <Route path="/" element={<Layout />}>
                  <Route index element={<Home />} />
                  <Route path="menu" element={<Menu />} />
                  <Route path="about" element={<About />} />
                  <Route path="reservations" element={<Reservations />} />
                  <Route path="contact" element={<Contact />} />
                  <Route path="gallery" element={<Gallery />} />
                  <Route path="signin" element={<SignIn />} />
                  <Route path="signup" element={<SignUp />} />
                  <Route path="my-orders" element={<MyOrders />} />
                </Route>
                <Route path="/admin" element={<Admin />} />
              </Routes>
              <FloatingCart />
            </Elements>
          </CartProvider>
        </DataProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
