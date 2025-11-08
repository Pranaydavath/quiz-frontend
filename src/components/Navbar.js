import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="navbar-brand">
        QuizApp
      </Link>
      {/* You can add more links here later, like for an Admin panel */}
    </nav>
  );
}

export default Navbar;
