import { BrowserRouter, Routes, Route } from "react-router"

import Layout from './Components/Layout'
import Home from "./Pages/Home.jsx"
import About from "./Pages/About.jsx"
import ErrorPage from "./Pages/404.jsx"
import LogIn from "./Pages/LogIn.jsx"
import Vans from "./Pages/Vans/Vans.jsx"
import VanItem from "./Pages/Vans/VanItem.jsx"

import AuthRequired from "./Components/AuthRequired.jsx"
import HostLayout from "./Components/HostLayout.jsx"
import Dashboard from "./Pages/Host/Dashboard.jsx"
import Reviews from "./Pages/Host/Reviews.jsx"
import HostVans from "./Pages/Host/HostVans.jsx"
import HostVanItem from "./Pages/Host/HostVanItem.jsx"
import HostVanInfo from "./Pages/Host/HostVanInfo.jsx"
import HostVanPhotos from "./Pages/Host/HostVanPhotos.jsx"
import HostVanPricing from "./Pages/Host/HostVanPricing.jsx"
import Income from "./Pages/Host/Income.jsx"

function App() {

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={< Layout /> }>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="vans" element={<Vans />} />
          <Route path="vans/:id" element={<VanItem />} />  
          <Route path="login" element={<LogIn />} />

          <Route element={<AuthRequired />}> 
            <Route path="host" element={< HostLayout />} >
              <Route index element={<Dashboard />} />
              <Route path="income" element={<Income />} />
              <Route path="vans" element={<HostVans />} />
              <Route path="vans/:id" element={<HostVanItem />} >
                <Route index element={< HostVanInfo />} />
                <Route path="pricing" element={< HostVanPricing />} />
                <Route path="photos" element={< HostVanPhotos />} />
              </Route>
              <Route path="reviews" element={<Reviews />} />
            </Route>
          </Route>

          <Route path="*" element={< ErrorPage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
