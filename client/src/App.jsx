import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Atelier from './pages/Atelier';
import Collections from './pages/Collections';
import CollectionCategory from './pages/CollectionCategory';
import Inquiry from './pages/Inquiry';
import CustomDesign from './pages/CustomDesign';
import Footer from './components/Footer';
import ScrollToTop from './components/ScrollToTop';

function App() {
  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen bg-[#fafafa] font-roboto overflow-x-hidden selection:bg-[#c5a35d] selection:text-white">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/atelier" element={<Atelier />} />
          <Route path="/collections" element={<Collections />} />
          <Route path="/collections/:id" element={<CollectionCategory />} />
          <Route path="/inquiry" element={<Inquiry />} />
          <Route path="/custom-design" element={<CustomDesign />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;

