import './App.css'
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from './pages/Home'
import Contacts from './pages/Contacts';
import Header from './components/Header'
import Finisching from './pages/Finishing';
import Products from './pages/Products';
import Footer from './components/Footer';
import ScrollToTop from './utils/ScrollToTop';
import Why from './pages/Why';

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />

      <Header />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/perche" element={<Why />} />
        <Route path="/finiture" element={<Finisching />} />
        {/*<Route path="/prodotti" element={<Products />} />*/}
        <Route path="/contatti" element={<Contacts />} />
      </Routes>

      <Footer />
    </BrowserRouter>
  )
}

export default App
