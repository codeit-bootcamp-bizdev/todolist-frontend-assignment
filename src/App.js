import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import GNB from './components/GNB';
import Home from './pages/Home';
import ItemDetail from './pages/ItemDetail';
import './App.css';

export default function App() {
  return (
    <BrowserRouter>
      <div className="app-container">
        <Toaster />
        <GNB />
        <div className="content-wrapper">
          <div className="content-container">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/items/:itemId" element={<ItemDetail />} />
            </Routes>
          </div>
        </div>
      </div>
    </BrowserRouter>
  );
}

