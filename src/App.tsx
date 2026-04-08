import { Routes, Route } from "react-router-dom"
import { Navbar } from "./components/Navbar"
import { Hero } from "./components/Hero"
import { ProblemSolution } from "./components/ProblemSolution"
import { Workflow } from "./components/Workflow"
import { Footer } from "./components/Footer"
import { ScrollProgress } from "./components/ScrollProgress"
import { IncidentForm } from "./components/IncidentForm"
import { Dashboard } from "./components/Dashboard"
import { Login } from "./components/Login"
import { ProtectedRoute } from "./components/ProtectedRoute"

function LandingPage() {
  return (
    <>
      <ScrollProgress />
      <Navbar />
      <main>
        <Hero />
        <ProblemSolution />
        <Workflow />
      </main>
      <Footer />
    </>
  )
}

function App() {
  return (
    <div className="min-h-screen bg-background antialiased transition-colors duration-300">
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/form" element={<IncidentForm />} />
        <Route path="/login" element={<Login />} />
        <Route 
          path="/dashboard" 
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          } 
        />
      </Routes>
    </div>
  )
}

export default App
