import './App.css'
import { BrowserRouter } from "react-router-dom";
import Header from './components/Header'
import Footer from './components/Footer';
import ScrollToTop from './utils/ScrollToTop';
import AppRoutes from './routes/AppRoutes';

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />

      <Header />

      <AppRoutes />

      <Footer />
    </BrowserRouter>
  )
}

export default App
