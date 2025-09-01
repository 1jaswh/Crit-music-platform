import React from 'react';
import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <header style={{ background: '#333', color: '#fff', padding: '10px' }}>
      <nav>
        <Link to="/">Home</Link> | <Link to="/products">Products</Link> | <Link to="/cart">Cart</Link> | <Link to="/profile">Profile</Link> | <Link to="/admin">Admin</Link> | <Link to="/login">Login</Link>
      </nav>
    </header>
  );
};

export default Header;