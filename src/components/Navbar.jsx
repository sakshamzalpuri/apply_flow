import { Link, NavLink } from "react-router-dom";
import "../../style/Navbar.css";

export function Navbar() {
    return (
        <header className="navbar">
            <div className="navbar-container">
                <Link to="/" className="navbar-brand">
                    <svg width="36" height="34" viewBox="0 0 36 34" aria-hidden="true">
                        <defs>
                            <linearGradient id="brand-fill" x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0" stopColor="#CDB0FF" />
                                <stop offset="1" stopColor="#7B4FC9" />
                            </linearGradient>
                        </defs>
                        <g fill="url(#brand-fill)" stroke="url(#brand-fill)" strokeWidth="2" strokeLinejoin="round">
                            <path d="M10.5 6 34 1.5 32 6.5 8.5 11Z" />
                            <path d="M6.5 16.5 30 12 28 17 4.5 21.5Z" />
                            <path d="M3.5 27 26 22.5 24 27.5 1.5 32Z" />
                        </g>
                    </svg>
                    ApplyFlow
                </Link>
                <nav className="nav-links" aria-label="Main navigation">
                    <NavLink to="/" end className="nav-link">
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true">
                            <rect x="1.7" y="1.7" width="5" height="6.6" rx="1.2" />
                            <rect x="9.3" y="1.7" width="5" height="4" rx="1.2" />
                            <rect x="1.7" y="10.9" width="5" height="3.4" rx="1.2" />
                            <rect x="9.3" y="8.3" width="5" height="6" rx="1.2" />
                        </svg>
                        Overview
                    </NavLink>
                    <NavLink to="/applications" className="nav-link">
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.3" aria-hidden="true">
                            <rect x="1.7" y="4.3" width="12.6" height="9.4" rx="1.5" />
                            <path d="M5.3 4.3V2.9c0-.6.4-1 1-1h3.4c.6 0 1 .4 1 1v1.4M1.7 8.6h12.6M8 7.6v2" />
                        </svg>
                        Applications
                    </NavLink>
                </nav>
                <span className="navbar-avatar" aria-hidden="true">SK</span>
            </div>
        </header>
    );
}
