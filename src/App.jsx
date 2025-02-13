import { useState } from 'react'
import './App.css'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import About from './pages/About'
import Projects from './pages/Projects'
import SignUp from './pages/SignUp'
import Login from './pages/Login'
import Header from './components/Header'
import Footer from './components/Footer'
import Blog from './pages/Blog'
import SinglePost from './components/SinglePost'
import { ThemeProvider } from './context/ThemeContext'

function App() {
  const [searchQuery, setSearchQuery] = useState("");

  return (
    <div>
      <ThemeProvider>
      <Router>
        <Header setSearchQuery={setSearchQuery} />
        <Routes>
          <Route path='/' element={<Home searchQuery={searchQuery} />} />
          <Route path='/blog' element={<Blog searchQuery={searchQuery} />} />
          <Route path='/about' element={<About />} />
          <Route path='/projects' element={<Projects />} />
          <Route path='/signUp' element={<SignUp />} />
          <Route path='/login' element={<Login />} />
          <Route path="/blog/:id" element={<SinglePost />} />
        </Routes>
        <Footer />
      </Router>
      </ThemeProvider>
    </div>
  )
}

export default App
