import { Link } from "react-router-dom";

function Header() {
  return (
    <header className="site-header">
      <div className="header-content">
        <Link to="/" className="logo">
          Flavor Finder
        </Link>

        <nav>
          <Link to="/">All Recipes</Link>
        </nav>
      </div>
    </header>
  );
}

export default Header;