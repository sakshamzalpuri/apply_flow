export function ApplicationForm() {
    return (
        <form className="card application-form">
            <h2 className="card__title">Add application</h2>

            <div className="application-form__fields">
                <div className="field">
                    <label htmlFor="company">Company</label>
                    <input id="company" name="company" type="text" placeholder="e.g. Acme" />
                </div>

                <div className="field">
                    <label htmlFor="role">Role</label>
                    <input id="role" name="role" type="text" placeholder="e.g. Frontend Developer" />
                </div>

                <div className="field">
                    <label htmlFor="status">Status</label>
                    <select id="status" name="status">
                        {/* Task 4: build these from STATUSES */}
                        <option value="applied">Applied</option>
                    </select>
                </div>

                <div className="field">
                    <label htmlFor="appliedDate">Applied date</label>
                    <input id="appliedDate" name="appliedDate" type="date" />
                </div>
            </div>

            {/* Task 5: show this only when there is an error
            <p className="message message--error" role="alert">Company, role and date are required.</p>
            */}

            <button type="submit" className="button">Add application</button>
        </form>
    )
}
