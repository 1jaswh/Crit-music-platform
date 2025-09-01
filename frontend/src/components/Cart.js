import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
// Assume cart state from context or localStorage

const Cart = () => {
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    // Load from localStorage or API
  }, []);

  return (
    <div>
      <h2>Shopping Cart</h2>
      {cartItems.map(item => (
        <div key={item._id}>
          {item.name} - ${item.price}
        </div>
      ))}
      <Link to="/checkout">Proceed to Checkout</Link>
    </div>
  );
};

export default Cart;