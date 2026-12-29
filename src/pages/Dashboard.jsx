import { Link } from 'react-router-dom'
import heroRing from '../assets/hero-ring.png'
import '../../style/Dashboard.css'

export default function Dashboard() {
    return (
        <section id="dashboard">
            <header className="hero">
                <img className="hero__ring" src={heroRing} width="620" height="265" alt="" />
                <div className="hero__content">
                    <p className="hero__eyebrow">Personal workspace</p>
                    <h1>Application overview<span className="hero__dot">.</span></h1>
                    <p className="hero__subtitle">Your job search, all in one place.</p>
                    <Link to="/applications" className="hero__action">Manage applications</Link>
                </div>
            </header>
            <div className="dashboard__content">
                {/* Task 4.2: replace each dash with the real count */}
                <article className="stat"><h2>Total</h2><p>–</p></article>
                <article className="stat"><h2>Applied</h2><p>–</p></article>
                <article className="stat"><h2>Interviewing</h2><p>–</p></article>
                <article className="stat"><h2>Offer</h2><p>–</p></article>
                <article className="stat"><h2>Rejected</h2><p>–</p></article>
            </div>
        </section>
        
    )
}
