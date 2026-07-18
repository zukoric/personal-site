import Home from './pages/Home'
import Resume from './pages/Resume'
import CaseStudies from './pages/CaseStudies'
import CaseStudy from './pages/CaseStudy'
import Nav from './components/Nav'
import { BrowserRouter, Routes, Route } from 'react-router-dom'

function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen bg-background text-foreground">
        <Nav />
        <main className="mx-auto max-w-3xl px-4 py-10">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/resume" element={<Resume />} />
            <Route path="/case-studies" element={<CaseStudies />} />
            <Route path="/case-studies/:slug" element={<CaseStudy />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}

export default App
