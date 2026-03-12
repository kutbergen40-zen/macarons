import React from 'react';
import './Header.css'; // CSS файлын бул жерден туташтырабыз
import { Search, User, Heart, Globe, ShoppingBag } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="header-container">
      <div className="top-bar">
        Free Tools: Sixty E-commerce Homepage
      </div>

      <div className="main-header">
        {/* 1. Логотип */}
        <div className="logo">Dakingo</div>

        {/* 2. Ортоңку Меню */}
        <nav className="nav-menu">
          <a href="#" className="nav-link">Home</a>
          <a href="#" className="nav-link">Product <span className="arrow">▼</span></a>
          <a href="#" className="nav-link">Resources <span className="arrow">▼</span></a>
          <a href="#" className="nav-link">Contact <span className="arrow">▼</span></a>
        </nav>

        {/* 3. Оң жактагы блок */}
        <div className="right-section">
          <div className="search-box">
            <input type="text" placeholder="Search" className="search-input" />
            <Search size={16} style={{position: 'absolute', right: 10, color: '#999'}} />
          </div>

          <div className="icon-group">
            <User size={20} className="icon-item" />
            <Heart size={20} className="icon-item" />
            <Globe size={20} className="icon-item" />
            
            <div className="icon-item">
              <ShoppingBag size={20} />
              <span className="cart-badge">1</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;