import NavMenu from "./NavMenu";
import assets from "../assets/Logo.jpg";
{/*Created component to hold the title and logo along with the NavMenu*/}
const Header = () => {
  return (
    <header>
      <div id="header">
        <img className="logo-img" src={assets} alt="When and Where logo" />
        <h2 className="title-name">
          <strong>When&Where</strong>
        </h2>
      </div>
      <NavMenu />
    </header>
  );
};
export default Header;
