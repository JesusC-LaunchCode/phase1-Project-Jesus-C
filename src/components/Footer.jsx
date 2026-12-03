const Footer = () => {
    let thisYear = new Date().getFullYear();
    return (
        <footer>
            <div>&copy; {thisYear} When & Where</div>
        </footer>
    );
};

export default Footer;