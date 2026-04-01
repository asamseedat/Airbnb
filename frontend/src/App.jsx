import { Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { SearchProvider } from './context/SearchContext';
import { ThemeProvider } from './context/ThemeContext';
import Home from './pages/Home';
import Search from './pages/Search';
import AccommodationDetails from './pages/AccommodationDetails';
import Login from './pages/Login';
import Register from './pages/Register';
import Reservations from './pages/Reservations';
import './App.css';

export default function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <SearchProvider>
          <div className="app">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/search" element={<Search />} />
              <Route path="/accommodation/:id" element={<AccommodationDetails />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/reservations" element={<Reservations />} />
            </Routes>
          </div>
        </SearchProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}
