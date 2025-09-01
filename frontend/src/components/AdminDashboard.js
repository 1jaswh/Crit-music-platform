import React, { useState, useEffect } from 'react';
import api from '../services/api';

const AdminDashboard = () => {
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [analytics, setAnalytics] = useState({});

  useEffect(() => {
    const fetchData = async () => {
      const prodRes = await api.get('/products');
      setProducts(prodRes.data);
      const orderRes = await api.get('/admin/orders');
      setOrders(orderRes.data);
      const analRes = await api.get('/admin/analytics');
      setAnalytics(analRes.data);
    };
    fetchData();
  }, []);

  const handleAddProduct = async (e) => {
    e.preventDefault();
    // Form data with multer fields
    const formData = new FormData();
    // Append fields and files
    await api.post('/admin/products', formData);
  };

  return (
    <div>
      <h2>Admin Dashboard</h2>
      <form onSubmit={handleAddProduct}>
        <input type="text" placeholder="Name" />
        <input type="file" name="image" />
        <input type="file" name="audio" />
        <input type="file" name="file" />
        {/* Other fields */}
        <button type="submit">Add Product</button>
      </form>
      <h3>Products</h3>
      {/* List with edit/delete */}
      <h3>Orders</h3>
      {/* List orders */}
      <h3>Analytics</h3>
      <p>Total Sales: ${analytics.total}</p>
    </div>
  );
};

export default AdminDashboard;