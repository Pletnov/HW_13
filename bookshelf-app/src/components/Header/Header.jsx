import { NavLink, Link } from "react-router";
import { useState } from "react";
import { useTheme } from "../../hooks/useTheme";
import CountBooks from "../CountBooks/CountBooks";
function Header() {
    const [menuOpen, setMenuOpen] = useState(false);
    const { theme, toggleTheme } = useTheme();
    const navClass = ({ isActive }) =>
        isActive ? 'navbar-item is-active' : 'navbar-item';

    return (
        <>
            <nav className="navbar is-primary" aria-label="Головне меню">
                <div className="container">
                    <div className="navbar-brand">
                        <Link
                            to="/"
                            className="navbar-item has-text-weight-bold"
                            onClick={() => setMenuOpen(false)}
                        >
                            Головна
                        </Link>

                        <button
                            type="button"
                            className={menuOpen ? 'navbar-burger is-active' : 'navbar-burger'}
                            aria-label="Меню"
                            onClick={() => setMenuOpen(!menuOpen)}
                        >
                            <span aria-hidden="true"></span>
                            <span aria-hidden="true"></span>
                            <span aria-hidden="true"></span>
                            <span aria-hidden="true"></span>
                        </button>
                    </div>

                    <div className={menuOpen ? 'navbar-menu is-active' : 'navbar-menu'}>
                        <div className="navbar-start" onClick={() => setMenuOpen(false)}>
                            <NavLink to="/add" end className={navClass}>Додати</NavLink>
                            <NavLink to="/books" className={navClass}>Книжки</NavLink>
                            <NavLink to="/stats" className={navClass}>Статистика</NavLink>
                        </div>
                    </div>
                </div>
                <div className="navbar-end">
                    <div className="navbar-item">
                        <CountBooks />
                    </div>
                </div>
                <button
                    className="button is-light"
                    onClick={toggleTheme}
                >
                    {theme === "light" ? "🌙" : "☀️"}
                </button>
            </nav>
        </>
    )
}

export default Header;