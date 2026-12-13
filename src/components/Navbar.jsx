import { Link, NavLink } from "react-router-dom";
import "../../style/Navbar.css";

export function Navbar() {
    return (
        <header className="navbar">
            <div className="navbar-container">
                <Link to="/" className="navbar-brand">
                    <svg width="26" height="20" viewBox="0 0 26 20" fill="none" aria-hidden="true" xmlns="http://www.w3.org/2000/svg">
                        <g clipPath="url(#clip0_1_7)">
                            <path d="M4.77508 1H15.5751C16.7341 1 17.3693 1.94098 16.9927 3.1V3.1C16.6159 4.2598 15.3702 5.2 14.2104 5.2H3.41042C2.25062 5.2 1.61591 4.2598 1.99275 3.1V3.1C2.36959 1.9402 3.61528 1 4.77508 1Z" fill="#125E4D"/>
                            <path d="M7.56562 7.8H18.3656C19.5246 7.8 20.1599 8.74098 19.7833 9.9C19.4067 11.059 18.16 12 17.001 12H6.20096C5.04116 12 4.40645 11.0598 4.78329 9.9C5.16013 8.7402 6.40582 7.8 7.56562 7.8Z" fill="#1D7A65"/>
                            <path d="M1.35616 14.6H9.15616C10.3152 14.6 10.9504 15.541 10.5738 16.7V16.7C10.1972 17.859 8.95052 18.8 7.7915 18.8H-0.00849941C-1.1683 18.8 -1.80301 17.8598 -1.42617 16.7V16.7C-1.04933 15.5402 0.196366 14.6 1.35616 14.6Z" fill="#6FA99B"/>
                        </g>
                        <defs>
                            <clipPath id="clip0_1_7">
                                <rect width="26" height="20" fill="white"/>
                            </clipPath>
                        </defs>
                    </svg>
                    ApplyFlow
                </Link>
                <nav className="nav-links" aria-label="Main navigation">
                    <NavLink to="/" end className="nav-link">
                        Dashboard
                    </NavLink>
                    <NavLink to="/applications" className="nav-link">
                        Applications
                    </NavLink>
                </nav>
                <p className="navbar-workspace">Personal Workspace</p>
            </div>
        </header>
    );
}
