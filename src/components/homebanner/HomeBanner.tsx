import React from 'react';
import './HomeBanner.css';

const HomeBanner: React.FC = () => {
  return (
    <div className="hero-container">
      <div className="red-shape"></div>
      
      <div className="hero-content">
        <h1>Dakingo's Ultimate Chocolate Dream!</h1>
        <p>Indulge in pure cacao bliss!</p>
        <button className="shop-btn">Shop Now</button>
      </div>

      <div className="hero-images">
        {/* Негизги чоң торт */}
        <img 
          src="https://png.pngtree.com/png-clipart/20241223/original/pngtree-assorted-macarons-in-pastel-colors---beautifully-crafted-pastries-png-image_18143649.png" 
          alt="Main Cake" 
          className="main-cake"
        />
        
        {/* Кошумча кичинекей сүрөттөр */}
        {/* <img 
          src=""
          className="side-cake bottom-left" 
          alt="Brownie"
        />
        <img 
          className="side-cake top-right" 
          alt="Cake Slice"
        />
        <img 
          src="" 
          className="side-cake bottom-right" 
          alt="Cupcakes"
        /> */}
      </div>
    </div>
  );
};

export default HomeBanner;