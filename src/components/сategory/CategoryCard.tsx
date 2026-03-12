
import React from 'react';
import './Category.css';

interface CategoryProps {
  name: string;
  image: string;
}

const CategoryCard: React.FC<CategoryProps> = ({ name, image }) => {
  return (
    <div className="category-card">
      <span className="category-name">{name}</span>
      <img src={image} alt={name} className="category-img" />
    </div>
  );
};

export default CategoryCard;