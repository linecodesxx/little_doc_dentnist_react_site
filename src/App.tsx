import { Route, Routes, useLocation } from 'react-router-dom';

import './App.css'

import Service from './pages/Service';

import Contacts from './pages/Contacts';
import Specs from './pages/Specs';
import { AnimatePresence } from "framer-motion";
import Home from './pages/Home';
import About from './pages/About';
import Navbar from './components/Navbar';

function App() {
  const location = useLocation();

  return (
    <div className="App">
      <Navbar />
      <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
              <Route path="/" element={<Home />} />
              <Route path="/service" element={<Service />} />
              <Route path="/specs" element={<Specs />} />
              <Route path="/about" element={<About />} />
              <Route path="/contacts" element={<Contacts />} />
          </Routes>
      </AnimatePresence>
    </div>
  );
}

export default App;
