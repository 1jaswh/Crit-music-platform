import React, { useState, useEffect } from 'react';
import api from '../services/api';
import ProductCard from '../components/ProductCard';

const Products = () => {
  const [products, setProducts] = useState([]);
  const [filters, setFilters] = useState({ genre: '', tempo: '', style: '', search: '' });

  useEffect(() => {
    const fetchProducts = async () => {
      const { data } = await api.get('/products', { params: filters });
      setProducts(data);
    };
    fetchProducts();
  }, [filters]);

  return (
    <div>
      <input placeholder="Search" onChange={e => setFilters({ ...filters, search: e.target.value })} />
      <select onChange={e => setFilters({ ...filters, genre: e.target.value })}>
        <option>Genre</option>
        {/* Options */}
      </select>
      {/* Other filters */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))' }}>
        {products.map(product => <ProductCard key={product._id} product={product} />)}
      </div>
    </div>
  );
};

export default Products;