import React from 'react';
import { Link } from 'react-router-dom';

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div>
      <nav className="navbar">
        <div>
          {/* <Link to="/create">Tambah Menu</Link> */}
          <Link to="/">List Book</Link>
        </div>
        <div className="logo">Perpustakaan</div>
      </nav>
      <main className="page-content">
        {children}
      </main>
    </div>
  );
};

export default Layout;