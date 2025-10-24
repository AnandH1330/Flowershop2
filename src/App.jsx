import { Routes, Route } from 'react-router-dom';
import { CartProvider } from './Context/CartContext';


import Navbar from './components/navbar.jsx';
import Home from './pages/home.jsx';
import BannerSlider from './components/Banner.jsx';
import Homelist from './components/homelist.jsx';
import Decor from './pages/decoration.jsx';
import Contact from './pages/contact us.jsx';
import Lotus from "./pages/Petals/Lotus";
import RosePetal from './pages/Petals/Rosepetals.jsx';
import Sammangi from './pages/Petals/Sammangi.jsx';
import Footer from './components/Footer.jsx';
import MoneyArts from './pages/MoneyArts.jsx';
import DryFoodsMala from './pages/DryFoodsMala.jsx';
import ChocolateMala from './pages/ChocolateMala.jsx';
import Cart from './components/CartPageTemp.jsx';
import Payment from './pages/Payment.jsx';
import SignIn from './pages/SignIn.jsx';
import VideoBanner from "./components/VideoBanner";


function App() {
  return (
    <>
      <Navbar />
      <CartProvider>

        <Routes>
          <Route path="/" element={<> <VideoBanner /><Home /><BannerSlider /> <Homelist /></>} />
          <Route path="/decoration" element={<><BannerSlider /> <Decor /></>} />
          <Route path="/decoration" element={<><Decor /></>} />
          <Route path="/contact" element={<><Contact /></>} />
          <Route path="/Petals/rosepetal" element={<><BannerSlider /><RosePetal /></>} />
          <Route path="/Petals/Lotus" element={<Lotus />} />
          <Route path="/Petals/sammangi" element={<><Sammangi/></>} />
          <Route path="/Money" element={<><BannerSlider /><MoneyArts /></>} />
          <Route path="/Dryfoodmala" element={<><BannerSlider /><DryFoodsMala /></>} />
          <Route path="/ChocolateMala" element={<><BannerSlider /><ChocolateMala /></>} />
          <Route path="/cart" element={<Cart />} />
          <Route path="/payment" element={<Payment />} />
          <Route path="/login" element={<SignIn />} />
        </Routes>
      </CartProvider>
      <Footer />
    </>
  );
}

export default App;
