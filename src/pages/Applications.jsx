import { ApplicationForm } from "../components/ApplicationForm"
import { ApplicationList } from "../components/ApplicationList"
import '../../style/Applications.css'

export default function Applications({applications}) {
    return(
        <section id="applications">
            <h1>Applications</h1>
            <ApplicationForm />
            <ApplicationList applications={applications} />
        </section>
    )
}
