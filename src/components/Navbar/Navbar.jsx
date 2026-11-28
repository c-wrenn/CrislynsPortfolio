// connect the css to the jsx
import "./Navbar.css";

function Navbar() {
    return (
        <nav className="navbar">

            <div className="nav-links">
                <a href="/">Home</a>
                <a href="#about">About</a>
                <a href="#contact">Contact</a>
            </div>

        </nav>
    );
}

export default Navbar;