import { Navigate, Route, Routes } from 'react-router-dom'

import Home from './pages/Home'
import Layout from './pages/Layout'
import Dashboard from './pages/Dashboard'
import ResumeBuilder from './pages/ResumeBuilder.jsx'
import Preview from './pages/Preview'
import Login from './pages/Login'

const App = () => {
  return (
    <Routes>
      <Route path='/' element={<Home />} />

      <Route path='/app' element={<Layout />}>
        <Route index element={<Dashboard />} />
        <Route path='builder' element={<ResumeBuilder />} />
      </Route>

      <Route path='/view/:resumeId' element={<Preview />} />
      <Route path='/login' element={<Login />} />
      <Route path='/about' element={<div>About Page</div>} />
      <Route path='/contact' element={<div>Contact Page</div>} />
      <Route path='/features' element={<div>Features Page</div>} />

      <Route path='/get-started' element={<Navigate to='/app/builder' replace />} />
    </Routes>
  )
}

export default App
