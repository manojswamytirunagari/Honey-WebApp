import React from "react";
import Logo from "../assets/New Zealand Honey Co.™.png";

/* Import your icons here instead of require */
import ProfileIcon from "../assets/Link.png";
import SearchIcon from "../assets/details-modal → Details → Slot → Button dialog - Search.png";
import CartIcon from "../assets/Button dialog.png";

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="container nav-inner">
        <div className="brand">
          <img src={Logo} alt="NZHC Logo" />
        </div>

        <nav className="nav-links" aria-label="Main navigation">
          <a href="#">Which Manuka is for me?</a>
          <a href="#">Shop</a>
          <a href="#">Explore</a>
          <a href="#">About</a>
          <a href="#">Rewards</a>
          <a href="#">Contact</a>
        </nav>

        <div className="nav-actions">
          <img src={ProfileIcon} alt="profile" style={{ height: 18 }} />
          <img src={SearchIcon} alt="search" style={{ height: 18 }} />
          <img src={CartIcon} alt="cart" style={{ height: 22 }} />
        </div>
      </div>
    </header>
  );
}
