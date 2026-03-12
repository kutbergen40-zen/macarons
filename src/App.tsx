
import React from 'react';
import Header from "./components/header/Header"
import HomeBanner from './components/homebanner/HomeBanner';
import ProductList from './components/productcard/ProductList';
import CategoryList from './components/сategory/CategoryList';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <HomeBanner />
      <CategoryList />
      <ProductList/>

      <main className="max-w-7xl mx-auto p-8">
        <h2 className="text-2xl font-bold text-gray-800">
          Welcome to Dakingo Store
        </h2>
        <p className="mt-4 text-gray-600">
          Бул жерде сиздин товарларыңыз же башка маалыматтар болот.
        </p>
      </main>
    </div>
  );
};

export default App;