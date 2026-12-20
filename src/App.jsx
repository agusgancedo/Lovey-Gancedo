import { Routes, Route } from 'react-router-dom'
import PageLayout from './components/PageLayout.jsx'
import Home from './pages/Home.jsx'
import Company from './pages/Company.jsx'
import Services from './pages/Services.jsx'
import UsefulInfo from './pages/UsefulInfo.jsx'
import Requirements from './pages/Requirements.jsx'
import Links from './pages/Links.jsx'
import NotFound from './pages/NotFound.jsx'

export default function App() {
  return (
    <Routes>
      <Route element={<PageLayout />}>
        <Route index element={<Home />} />
        <Route path="empresa" element={<Company />} />
        <Route path="servicios" element={<Services />} />
        <Route path="informacion-util" element={<UsefulInfo />} />
        <Route path="requisitos" element={<Requirements />} />
        <Route path="links" element={<Links />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
