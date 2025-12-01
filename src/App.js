import React from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import './App.css';
// import Tollywood from './Components/tollywood';
import Bollywood from './Components/bollywood';
import Hollywood from './Components/hollywood';
import Kollywood from './Components/kollywood';
import Mollywood from './Components/mollywood';
import Home from './Components/home'; 


function App() {
  return (
    <>
      <header
        style={{
          backgroundColor: '#e0e0ed',
          color: 'green',
          padding: '15px',
          textAlign: 'center',
          fontSize: '25px',
        }}
      >
        Latest Movies
      </header>

      
      
      {/* Route-based Content */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/bollywood" element={<Bollywood />} />
        <Route path="/hollywood" element={<Hollywood />} />
        <Route path="/kollywood" element={<Kollywood />} />
        <Route path="/mollywood" element={<Mollywood />} />
      </Routes>
      <ul style={{ display: 'flex', justifyContent: 'center', padding: '10px', backgroundColor: '#f2f2f2' }}>
        <li style={{ listStyleType: 'none', margin: '0 10px' }}>
          <Link to="/">Tollywood</Link>
        </li>
        <li style={{ listStyleType: 'none', margin: '0 10px' }}>
          <Link to="/bollywood">Bollywood</Link>
        </li>
        <li style={{ listStyleType: 'none', margin: '0 10px' }}>
          <Link to="/hollywood">Hollywood</Link>
        </li>
        <li style={{ listStyleType: 'none', margin: '0 10px' }}>
          <Link to="/kollywood">Kollywood</Link>
        </li>
        <li style={{ listStyleType: 'none', margin: '0 10px' }}>
          <Link to="/mollywood">Mollywood</Link>
        </li>
      </ul>

    </>
  );
}

export default App;
