import { Link } from 'react-router-dom'
import '../../style/Dashboard.css'

export default function Dashboard() {
    return (
        <section id="dashboard">
            <header className="dashboard-header">
                <div className="dashboard-header__intro">
                    <h1>Dashboard</h1>
                    <p className='dashboard__current__date'></p>
                </div>
                <Link className="dashboard-manage" to="/applications">Manage Applications</Link>
            </header>
            <main className='dashboard__content'>
                
            </main>
        </section>
    )
}
