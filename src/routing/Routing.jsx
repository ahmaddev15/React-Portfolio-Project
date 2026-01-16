import React from 'react'
import { Route, Routes } from 'react-router-dom'
import About from '../pages/about/About'
import Resume from '../pages/resume/Resume'
import Portfolio from '../pages/potfolio/Portfolio'
import Blog from '../pages/blog/Blog'
import Contact from '../pages/contact/Contact'
import Sidebar from '../components/sidebar/Sidebar'
import Navbar from '../components/navbar/Navbar'



const Routing = () => {
  return (
    <main>
      <Sidebar />
      <div className="main-content">
        <Navbar />
        <Routes>
          <Route path='/' element={<About />} />
          <Route path='resume' element={<Resume />} />
          <Route path='portfolio' element={<Portfolio />} />
          <Route path='blog' element={<Blog />} />
          <Route path='contact' element={<Contact />} />
        </Routes>
      </div>
    </main>
  )
}

export default Routing
