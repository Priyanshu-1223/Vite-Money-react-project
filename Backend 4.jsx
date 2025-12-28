import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import './App.css';
import Navigation from './components/Navigation';
import Footer from './components/Footer';
import Home from './pages/Home';
import SaveMoney from './pages/SaveMoney';
import EarnMoney from './pages/EarnMoney';
import Budgeting from './pages/Budgeting';
import About from './pages/About';
import Blog from './pages/Blog';
import Calculator from './pages/Calculator';

function App() {
  return (
    <BrowserRouter>
      <div className="App" style={{ background: 'var(--bg-page)' }}>
        <Navigation />
        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/save" element={<SaveMoney />} />
            <Route path="/earn" element={<EarnMoney />} />
            <Route path="/budget" element={<Budgeting />} />
            <Route path="/about" element={<About />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/calculator" element={<Calculator />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;