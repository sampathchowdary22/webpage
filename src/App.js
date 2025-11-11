import React from 'react'
import Topbar from './components/topbar'
import Home from './pages/Home'
import Tracking from './pages/Tracking'
import About from './pages/About'
import Services from './pages/Services'
import Contact from './pages/Contact'


import {BrowserRouter as Router, Route , Routes} from 'react-router-dom'
function App () {
  return (
    <div className='App'>
      <Router>
        <Topbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path='/Tracking' element={<Tracking />} />
          <Route path='/About' element={<About />} /> 
          <Route path='/Services' element={<Services />} />
          <Route path='/Contact' element={<Contact />} />   
          </Routes>
      </Router>
    </div>
  )
}

export default App
