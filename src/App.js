import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Import screen components
import Header from "./components/screens/Header";
import Banner from "./components/screens/Banner";
import Explore from "./components/screens/Explore";
import Arrival from "./components/screens/Arrival";
import Fashions from "./components/screens/Fashions";
import Categories from "./components/screens/Categories";
import Categories2 from "./components/screens/Categories2";
import Brands from "./components/screens/Brands";
import Limelight from "./components/screens/Limelight";
import Feedback from "./components/screens/Feedback";
import Footer from "./components/screens/Footer";

// Import page components
import ProductDetailPage from "./components/pages/ProductDetailPage";

// Home page component with all sections
const HomePage = () => {
  return (
    <>
      <Banner />
      <Explore />
      <Arrival />
      <Fashions />
      <Categories />
      <Categories2 />
      <Brands />
      <Limelight />
      <Feedback />
    </>
  );
};

function App() {
  return (
    <Router>
      <Header />
      <Routes>
        {/* Home route */}
        <Route path="/" element={<HomePage />} />
        
        {/* Product detail route */}
        <Route path="/product/:id" element={<ProductDetailPage />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;