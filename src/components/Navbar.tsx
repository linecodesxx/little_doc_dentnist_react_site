import { NavLink } from "react-router-dom";
import "./Navbar.css";
import "./Buttons.css";
import { useState } from "react";

const Navbar = () => {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
    <header className="navbar-wrapper">
        <div className="navbar">
        <span className="navbar__left">Little Doctor</span>
        <div className="navlimks">
        <nav className={`nav-links ${menuOpen ? "open" : ""} burger-menu`}>
            <NavLink to="/" className={({ isActive }) => isActive ? 'active' : ''}>Главная</NavLink>
            <NavLink to="/service" className={({ isActive }) => isActive ? 'active' : ''}>Услуги</NavLink>
            <NavLink to="/specs" className={({ isActive }) => isActive ? 'active' : ''}>Специалисты</NavLink>
            <NavLink to="/about" className={({ isActive }) => isActive ? 'active' : ''}>О клинике</NavLink>
            <NavLink to="/contacts" className={({ isActive }) => isActive ? 'active' : ''}>Контакты</NavLink>
        </nav>
        </div>
        <button className="call_button navbar__right">+7 (999) 000-00-00</button>

        <div className="burger" onClick={() => setMenuOpen(!menuOpen)}>
            <div className={`line ${menuOpen ? "rotate1" : ""}`} />
            <div className={`line ${menuOpen ? "fade" : ""}`} />
            <div className={`line ${menuOpen ? "rotate2" : ""}`} />
        </div>
        </div>

        {menuOpen && <div className="overlay" onClick={() => setMenuOpen(false)} />}
    </header>
    );
};

export default Navbar;
