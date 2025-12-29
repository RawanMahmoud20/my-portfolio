import { BrowserRouter , Routes, Route, Router } from "react-router-dom";
import Home from "../pages/Home";
import Connect from "../pages/Connect";
import Skills from "../pages/Skills";
import Work from './../pages/Work';
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import About from '../pages/About';

const AppRouter = () => {
  return (
    <BrowserRouter>
        <Navbar />
    
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/work" element={<Work />} />
        <Route path="/connect" element={<Connect />} />
        <Route path="/skills" element={<Skills />} />
        <Route path="/footer" element={<Footer />} />

      </Routes>
   
     
    </BrowserRouter>
  );
};

export default AppRouter;
