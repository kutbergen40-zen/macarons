import React from 'react';
import ProductCard from './ProductCard';

const products = [
  { id: 1, name: 'Chocolate Truffle', price: '495', image: 'https://macaronshop.ru/wp-content/uploads/2023/03/detskiy.png' },
  { id: 2, name: 'Choco Chip', price: '550', image: 'https://macaronshop.ru/wp-content/uploads/2023/03/nabor-naslazhdenie.png' },
  { id: 3, name: 'Tropical Fruit', price: '600', image: 'https://macaronshop.ru/wp-content/uploads/2021/07/nabor-iz-shesti-makaroni.png' },
];

const ProductList: React.FC = () => {
  return (
    <div style={{ padding: '40px', maxWidth: '1200px', margin: '0 auto' }}>
      <h2 style={{ marginBottom: '20px' }}>India Loves: Bestsellers</h2>
      <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
        {products.map(product => (
          <ProductCard 
            key={product.id}
            name={product.name}
            price={product.price}
            image={product.image}
          />
        ))}
      </div>
    </div>
  );
};

export default ProductList;