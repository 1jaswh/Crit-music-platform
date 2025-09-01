import React from 'react';
import { Link } from 'react-router-dom';
import AudioPlayer from './AudioPlayer';

const ProductCard = ({ product }) => {
  return (
    <div className="product-card" style={{ border: '1px solid #ddd', padding: '10px', margin: '10px' }}>
      <img src={product.image} alt={product.name} style={{ width: '100%' }} />
      <h3>{product.name}</h3>
      <p>{product.description}</p>
      <p>Price: ${product.price}</p>
      <AudioPlayer src={product.audioPreview} />
      <button onClick={() => {/* Add to cart logic */}}>Add to Cart</button>
      <Link to={`/product/${product._id}`}>View Details</Link>
      {/* Embed buttons */}
      <a href={`https://open.spotify.com/track/${product.spotifyId}`} target="_blank">Listen on Spotify</a>
      <a href={`https://soundcloud.com/track/${product.soundcloudId}`} target="_blank">Play on SoundCloud</a>
    </div>
  );
};

export default ProductCard;