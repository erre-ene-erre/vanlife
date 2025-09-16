import { BrowserRouter, Routes, Route, Link } from "react-router"
import Home from "./Pages/Home.jsx"
import About from "./Pages/About.jsx"

function App() {

  return (
    <BrowserRouter>
    <header>
      <Link className="site-logo" to="/">#VanLife</Link>
      <nav>
        <Link to="/about">About</Link>
      </nav>
    </header>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
