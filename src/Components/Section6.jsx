import React from 'react';
import './Section6.css';

// --- Newsletter Komponenti ---
export const Section6 = () => {
  return (
    <div className="section-bg newsletter-section">
      <h2 className="newsletter-title">Join harbor high fives</h2>
      <p className="newsletter-desc">
        Up high. Down low. Tips on how to find your way through any disaster <br />
        in the best way possible: together. And be the first in line for Android.
      </p>

      <div className="newsletter-form">
        <input 
          type="email" 
          placeholder="Email address" 
          className="newsletter-input" 
        />
        <button className="newsletter-btn">
          SIGN UP &nbsp; &gt;
        </button>
      </div>

      <p className="privacy-text">
        Our commitment to protecting your Data Privacy.
      </p>
    </div>
  );
};



export default Section6