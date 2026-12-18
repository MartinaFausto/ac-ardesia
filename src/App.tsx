import './App.css'
import { BrowserRouter } from "react-router-dom";
import Header from './components/Header'
import Footer from './components/Footer';
import ScrollToTop from './utils/ScrollToTop';
import AppRoutes from './routes/AppRoutes';
import UpdateChecker from './utils/UpdateChecker';
import WhatsAppButton from './components/WhatsAppButton';

function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <UpdateChecker />

      <Header />

      <AppRoutes />

      <Footer />

      <WhatsAppButton />
    </BrowserRouter>
  )
}

export default App
