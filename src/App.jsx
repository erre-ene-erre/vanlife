import { BrowserRouter, Routes, Route, Link } from "react-router"

import Layout from './Components/Layout'
import Home from "./Pages/Home.jsx"
import About from "./Pages/About.jsx"
import Vans from "./Pages/Vans/Vans.jsx"
import VanItem from "./Pages/Vans/VanItem.jsx"

import HostLayout from "./Components/HostLayout.jsx"
import Dashboard from "./Pages/Host/Dashboard.jsx"
import Reviews from "./Pages/Host/Reviews.jsx"
import Income from "./Pages/Host/Income.jsx"

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route element={< Layout /> }>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/vans" element={<Vans />} />
          <Route path="/vans/:id" element={<VanItem />} />  

          <Route element={< HostLayout />} >
            <Route path="/host" element={<Dashboard />} />
            <Route path="/host/income" element={<Income />} />
            <Route path="/host/reviews" element={<Reviews />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
