import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import api from '../services/api';
import AudioPlayer from '../components/AudioPlayer';

const ProductDetail = () => {
  const { id } = useParams();
  const [product, setProduct] = useState({});

  useEffect(() => {
    const fetchProduct = async () => {
      const { data } = await api.get(`/products/${id}`);
      setProduct(data);
    };
    fetchProduct();
  }, [id]);

  return (
    <div>
      <img src={product.image} alt={product.name} />
      <h1>{product.name}</h1>
      <p>{product.description}</p>
      <p>Genre: {product.genre} | Tempo: {product.tempo} | Style: {product.style}</p>
      <AudioPlayer src={product.audioPreview} />
      <button>Add to Cart</button>
      <p>License: {product.licenseType}</p>
    </div>
  );
};

export default ProductDetail;