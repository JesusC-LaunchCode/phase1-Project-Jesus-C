import NavMenu from "./NavMenu";
import assets from "../assets/Logo.jpg";

const Header = () => {
    return (
        <header>
            <div id="header">
                <img className= "logo-img" src={assets} alt="When and Where logo"/>
                <strong>When&Where</strong>
            </div>
            <NavMenu />
        </header>
    )
}
export default Header;