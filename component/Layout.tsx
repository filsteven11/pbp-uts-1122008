import React from 'react';
import { Link } from 'react-router-dom';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div>
      <nav style={{ padding: '15px', background: '#222', color: 'white', display: 'flex', gap: '20px' }}>
        <Link to="/" style={{ color: 'white', textDecoration: 'none' }}>List Menu</Link>
        <Link to="/create" style={{ color: 'white', textDecoration: 'none' }}>Tambah Menu</Link>
      </nav>
      <main style={{ padding: '20px' }}>
        {children}
      </main>
    </div>
  );
};

export default Layout;