import React from 'react';
import CategoryCard from './CategoryCard';
import './Category.css';

const categories = [
  { id: 1, name: 'Classic', image: 'https://cdn-icons-png.flaticon.com/512/992/992717.png' }, // Торттун PNG сүрөтү
  { id: 2, name: 'Classic', image: 'https://cdn-icons-png.flaticon.com/512/2682/2682444.png' },
  { id: 3, name: 'Gourmet', image: 'https://cdn-icons-png.flaticon.com/512/3081/3081913.png' },
  { id: 4, name: 'Designer', image: 'https://cdn-icons-png.flaticon.com/512/4479/4479004.png' },
  { id: 5, name: 'Desserts', image: 'https://cdn-icons-png.flaticon.com/512/1047/1047610.png' },
  { id: 6, name: 'Cookies', image: 'https://cdn-icons-png.flaticon.com/512/541/541732.png' },
];

const CategoryList: React.FC = () => {
  return (
    <section className="category-section">
      <h2>Menu: What will you wish for?</h2>
      <div className="category-grid">
        {categories.map((cat) => (
          <CategoryCard key={cat.id} name={cat.name} image={cat.image} />
        ))}
      </div>
    </section>
  );
};

export default CategoryList;