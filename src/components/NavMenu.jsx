import { Link } from "react-router";
{/*Creating a nav menu that will route the user to the designated path*/}
const NavMenu = () => {
  return (
    <nav>
      <ul className="nav-menu">
        <li>
          <Link className="Link" to="/">
            Home
          </Link>
        </li>
        <li>
          <Link className="Link" to="/favorite">
            Favorites
          </Link>
        </li>
        <li>
          <Link className="Link" to="/contact">
            Contact
          </Link>
        </li>
      </ul>
    </nav>
  );
};

export default NavMenu;
