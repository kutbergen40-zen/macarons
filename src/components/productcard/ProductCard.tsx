import React from 'react';
import './ProductCard.css';
import { Heart, ShoppingCart, Star } from 'lucide-react';

interface ProductProps {
  name: string;
  price: string;
  image: string;
}

const ProductCard: React.FC<ProductProps> = ({ name, price, image }) => {
  return (
    <div className="card">
      <Heart className="heart-icon" size={20} />
      <img src={image} alt={name} className="product-image" />
      
      <div className="product-info">
        <h3>{name}</h3>
        <div className="stars">
          <Star size={12} fill="#ffcc00" />
          <Star size={12} fill="#ffcc00" />
          <Star size={12} fill="#ffcc00" />
          <Star size={12} fill="#ffcc00" />
          <span style={{color: '#999', marginLeft: '5px'}}>4.0</span>
        </div>
        <div className="price">₹{price}</div>
      </div>

      <div className="add-to-cart">
        <ShoppingCart size={18} />
      </div>
    </div>
  );
};

export default ProductCard;