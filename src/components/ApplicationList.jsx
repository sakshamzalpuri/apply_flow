export function ApplicationList({applications}) {
    return(
        <section id="ApplicationList">
            <h2 className="card__title application_list_heading">Applications <span id="applicationListLength">{applications.length}</span></h2>

            <div className="card">
                <div className="application-columns" aria-hidden="true">
                    <span>Company</span>
                    <span>Role</span>
                    <span>Status</span>
                    <span>Applied</span>
                    <span>Actions</span>
                </div>

                <ul className="application-list">
                    {applications.map((app)=>{
                        <li key={app.id} className="application-row">
                            <span className="application-row__company">{app.company}</span>
                            <span>{app.role}</span>
                            <span className={`status status--${app.status}`}>{app.status}</span>
                            <span>{app.appliedDate}</span>
                            <span className="application-row__actions">
                                <button type="button" className="button button--quiet">Edit</button>
                                <button type="button" className="button button--quiet button--danger">Delete</button>
                            </span>
                        </li>
                    })}
                </ul>

                {/* Task 3: show this instead of the list when there are no applications
                <p className="empty-state">No applications yet. Add your first one above.</p>
                */}
            </div>
        </section>
    )
}
