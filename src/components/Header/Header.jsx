import React from 'react';
import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="header__container">
        <h1 className="header__logo">NEWS</h1>
        <nav className="header__nav">
          <a href="/" className="header__link">Главная</a>
          <a href="/about" className="header__link">О нас</a>
        </nav>
      </div>
    </header>
  );
};

export default Header;