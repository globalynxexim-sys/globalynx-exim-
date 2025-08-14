import React from 'react'
import { createRoot } from 'react-dom/client'
import { HashRouter, Routes, Route, Link } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import Network from './pages/Network'
import Blog from './pages/Blog'
import Tracking from './pages/Tracking'
import ExportDemo from './pages/ExportDemo'
import Contact from './pages/Contact'
import './styles/global.css'
function Layout({children}){
  return (
    <div>
      <header className="header"><div className="container header-inner">
        <div className="brand"><img src="/logo.png" alt="logo"/><div><div style={{fontWeight:800,fontSize:18}}>Globalynx Exim</div><div style={{color:'#9fbfb1',fontSize:12}}>Connecting Markets. Moving Goods. Building Trust.</div></div></div>
        <nav className="nav">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/services">Services</Link>
          <Link to="/network">Network</Link>
          <Link to="/blog">Blog</Link>
          <Link to="/tracking">Tracking</Link>
          <Link to="/export">Export</Link>
          <Link to="/contact">Contact</Link>
        </nav>
      </div></header>
      <main className="container" style={{paddingTop:20}}>{children}</main>
      <footer className="footer"><div className="container">© 2025 Globalynx Exim • All rights reserved.</div></footer>
    </div>
  )
}
function App(){return (<HashRouter><Routes><Route path='/' element={<Layout><Home/></Layout>} /><Route path='/about' element={<Layout><About/></Layout>} /><Route path='/services' element={<Layout><Services/></Layout>} /><Route path='/network' element={<Layout><Network/></Layout>} /><Route path='/blog' element={<Layout><Blog/></Layout>} /><Route path='/tracking' element={<Layout><Tracking/></Layout>} /><Route path='/export' element={<Layout><ExportDemo/></Layout>} /><Route path='/contact' element={<Layout><Contact/></Layout>} /></Routes></HashRouter>)}
createRoot(document.getElementById('root')).render(<App />)
