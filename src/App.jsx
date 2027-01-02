import { useState } from "react";
import { Navbar } from "./components/Navbar";
import { Routes, Route } from 'react-router-dom'
import Dashboard from './pages/Dashboard.jsx'
import Applications from './pages/Applications.jsx'

export default function App() {
  const sampleApplications = [
    { id: "sample-1", company: "Acme", role: "Frontend Developer", status: "applied", appliedDate: "2026-12-20" },
    { id: "sample-2", company: "Acme", role: "Frontend Developer", status: "applied", appliedDate: "2026-12-20" },
  ]
  const [applications] = useState(sampleApplications)

  return (
    <>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/applications" element={<Applications applications={applications} />} />
        </Routes>
      </main>
    </>
  )
}