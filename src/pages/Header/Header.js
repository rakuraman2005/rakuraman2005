import React, { useState } from 'react';
import './Header.css';
import { GiHamburgerMenu, GiCancel } from 'react-icons/gi';
import { Link } from 'react-router-dom';

const Header = () => {
  const [open, setOpen] = useState(false);
  const handleClick = () => setOpen((current) => !current);

  return (
    <header className="header">
      <Link to="/" aria-label="Home">
        <img
          className="header-logo"
          src={require('./icons8-readict-100.png')}
          alt="Rakuraman logo"
        />
      </Link>

      <button
        type="button"
        onClick={handleClick}
        className="nav-icons"
        aria-label={open ? 'Close navigation' : 'Open navigation'}
        aria-expanded={open}
      >
        {open ? <GiCancel /> : <GiHamburgerMenu />}
      </button>

      <nav className={open ? 'nav-links active' : 'nav-links'}>
        <ul>
          <li className="nav-items"><Link onClick={() => setOpen(false)} to="/">Home</Link></li>
          <li className="nav-items"><Link onClick={() => setOpen(false)} to="/project">Projects</Link></li>
          <li className="nav-items"><Link onClick={() => setOpen(false)} to="/about">About</Link></li>
          <li className="nav-items"><Link onClick={() => setOpen(false)} to="/contact">Contact</Link></li>
        </ul>
      </nav>
    </header>
  );
};

export default Header;