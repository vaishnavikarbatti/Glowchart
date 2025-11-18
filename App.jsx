import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// User Authentication & Main Pages
import Login from './components/Login';
import Signup from './components/Signup';
import Home from './components/Home';
import RoleSelection from './components/RoleSelection';
import AboutUs from './components/AboutUs';
import ContactUs from './components/ContactUs';
import Cart from './components/Cart';

// Categories
import Dresses from './components/Dresses';
import Tops from './components/Tops';
import BottomWear from './components/BottomWear';
import Outerwear from './components/Outerwear';
import EthnicWear from './components/EthnicWear';
import Innerwear from './components/Innerwear';
import Activewear from './components/Activewear';
import Swimwear from './components/Swimwear';
import ActiveTops from './components/ActiveTops';

// Checkout Pages
import Checkout from './components/Checkout';
import Payment from './components/Payment';
import Shipping from './components/Shipping';
import Returns from './components/Returns';
import FAQ from './components/FAQ';
import SizeGuide from './components/SizeGuide';
import TrackOrder from './components/TrackOrder';

// Tops Subcategories
import TShirts from './components/TShirts';
import CropTops from './components/CropTops';
import Blouses from './components/Blouses';
import Shirts from './components/Shirts';
import TankTops from './components/TankTops';
import Camisoles from './components/Camisoles';
import TubeTops from './components/TubeTops';
import Bodysuits from './components/Bodysuits';
import TopCollection from './components/TopCollection';

// Dresses Subcategories
import MaxiDresses from './components/MaxiDresses';
import MiniDresses from './components/MiniDresses';
import MidiDresses from './components/MidiDresses';
import BodyconDresses from './components/BodyconDresses';
import ALineDresses from './components/ALineDresses';
import SkaterDresses from './components/SkaterDresses';
import PartyDresses from './components/PartyDresses';
import CasualDresses from './components/CasualDresses';
import EthnicDresses from './components/EthnicDresses';

// Outerwear Subcategories
import Jackets from './components/Jackets';
import Coats from './components/Coats';
import Blazers from './components/Blazers';
import Suits from './components/Suits';

// Ethnic Wear Subcategories
import Sarees from './components/Sarees';
import Lehengas from './components/Lehengas';
import Kurtas from './components/Kurtas';

// Innerwear Subcategories
import Bras from './components/Bras';
import Nightwear from './components/Nightwear';
import Loungewear from './components/Loungewear';

// Bottomwear Subcategories
import Pants from './components/Pants';
import Shorts from './components/Shorts';

// Swimwear Subcategories
import Sets from './components/Sets';
import OnePiece from './components/OnePiece';
import Bikini from './components/Bikini';
import Tankini from './components/Tankini';
import CoverUps from './components/CoverUps';
import SwimShorts from './components/SwimShorts';

// Admin & User
import Admin from './admin/Admin';
import UserDashboard from './user/UserDashboard';

// Context Provider
import { CartProvider } from './context/CartContext';

import './App.css';

function App() {
  return (
    <CartProvider>
      <Router>
        <Routes>

          {/* AUTH */}
          <Route path="/" element={<RoleSelection />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />

          {/* MAIN */}
          <Route path="/home" element={<Home />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/contact" element={<ContactUs />} />
          <Route path="/cart" element={<Cart />} />

          {/* CATEGORIES */}
          <Route path="/dresses" element={<Dresses />} />
          <Route path="/tops" element={<Tops />} />
          <Route path="/bottomwear" element={<BottomWear />} />
          <Route path="/outerwear" element={<Outerwear />} />
          <Route path="/ethnicwear" element={<EthnicWear />} />
          <Route path="/innerwear" element={<Innerwear />} />
          <Route path="/activewear" element={<Activewear />} />
          <Route path="/swimwear" element={<Swimwear />} />
          <Route path="/activetops" element={<ActiveTops />} />

          {/* CHECKOUT */}
          <Route path="/checkout" element={<Checkout />} />
          <Route path="/payment" element={<Payment />} />
          <Route path="/shipping" element={<Shipping />} />
          <Route path="/returns" element={<Returns />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/size-guide" element={<SizeGuide />} />
          <Route path="/track-order" element={<TrackOrder />} />

          {/* TOPS SUBCATEGORIES */}
          <Route path="/topcollection" element={<TopCollection />} />
          <Route path="/tshirts" element={<TShirts />} />
          <Route path="/croptops" element={<CropTops />} />
          <Route path="/blouses" element={<Blouses />} />
          <Route path="/shirts" element={<Shirts />} />
          <Route path="/tanktops" element={<TankTops />} />
          <Route path="/camisoles" element={<Camisoles />} />
          <Route path="/tubetops" element={<TubeTops />} />
          <Route path="/bodysuits" element={<Bodysuits />} />

          {/* DRESS SUBCATEGORIES */}
          <Route path="/maxidresses" element={<MaxiDresses />} />
          <Route path="/minidresses" element={<MiniDresses />} />
          <Route path="/mididresses" element={<MidiDresses />} />
          <Route path="/bodycondresses" element={<BodyconDresses />} />
          <Route path="/alinedresses" element={<ALineDresses />} />
          <Route path="/skaterdresses" element={<SkaterDresses />} />
          <Route path="/partydresses" element={<PartyDresses />} />
          <Route path="/casualdresses" element={<CasualDresses />} />
          <Route path="/ethnicdresses" element={<EthnicDresses />} />

          {/* OUTERWEAR SUBCATEGORIES */}
          <Route path="/jackets" element={<Jackets />} />
          <Route path="/coats" element={<Coats />} />
          <Route path="/blazers" element={<Blazers />} />
          <Route path="/suits" element={<Suits />} />

          {/* ETHNIC WEAR */}
          <Route path="/sarees" element={<Sarees />} />
          <Route path="/lehengas" element={<Lehengas />} />
          <Route path="/kurtas" element={<Kurtas />} />

          {/* INNERWEAR */}
          <Route path="/bras" element={<Bras />} />
          <Route path="/nightwear" element={<Nightwear />} />
          <Route path="/loungewear" element={<Loungewear />} />

          {/* BOTTOMWEAR SUBCATEGORIES */}
          <Route path="/pants" element={<Pants />} />
          <Route path="/shorts" element={<Shorts />} />

          {/* SWIMWEAR SUBCATEGORIES */}
          <Route path="/sets" element={<Sets />} />
          <Route path="/onepiece" element={<OnePiece />} />
          <Route path="/bikini" element={<Bikini />} />
          <Route path="/tankini" element={<Tankini />} />
          <Route path="/coverups" element={<CoverUps />} />
          <Route path="/swimshorts" element={<SwimShorts />} />

          {/* ADMIN & USER */}
          <Route path="/admin" element={<Admin />} />
          <Route path="/user-dashboard" element={<UserDashboard />} />

        </Routes>
      </Router>
    </CartProvider>
  );
}

export default App;
