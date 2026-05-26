import React from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import FetchMethodPage from './components/FetchMethodPage';

import ExerciseDetail from './components/ExerciseDetail'; // Importér den nye side
import './App.css';

function NavigationLayout() {
  return (
    <nav className="navbar">
      <div className="nav-container">
        <span className="nav-logo"> API Comparator App</span>
        <div className="nav-links">
          <Link to="/fetch" className="nav-link">1. Fetch</Link>
          <Link to="/tanstack" className="nav-link">2. TanStack Query</Link>
        
        </div>
      </div>
    </nav>
  );
}

function App() {
  return (
    <BrowserRouter>
      <NavigationLayout />
      <div className="container">
        <Routes>
          <Route path="/" element={<FetchMethodPage />} />
          <Route path="/fetch" element={<FetchMethodPage />} />
          <Route path="/tanstack" element={<TanStackMethodPage />} />


        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;