import { Navbar } from "./components/Navbar";
import { Routes, Route } from 'react-router-dom'
import Dashboard from './pages/Dashboard.jsx'
import Applications from './pages/Applications.jsx'

export default function App() {

  return (
    <>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/applications" element={<Applications />} />
        </Routes>
      </main>
    </>
  )
}
