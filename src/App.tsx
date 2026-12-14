import { Navigate, Route, Routes } from 'react-router'
import { Layout } from './components/layout/Layout'
import About from './pages/About'
import CollectionDetail from './pages/CollectionDetail'
import Contact from './pages/Contact'
import DesignLabel from './pages/DesignLabel'
import GlobalManufacturing from './pages/GlobalManufacturing'
import Home from './pages/Home'
import Innovation from './pages/Innovation'
import Inspiration from './pages/Inspiration'
import Cookies from './pages/legal/Cookies'
import Privacy from './pages/legal/Privacy'
import Terms from './pages/legal/Terms'
import NotFound from './pages/NotFound'
import ProductDetail from './pages/ProductDetail'
import Products from './pages/Products'
import Quality from './pages/Quality'
import SolutionDetail from './pages/SolutionDetail'
import Sitemap from './pages/Sitemap'
import Sustainability from './pages/Sustainability'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="about" element={<About />} />
        <Route path="products" element={<Products />} />
        <Route path="products/:slug" element={<ProductDetail />} />
        <Route path="global-manufacturing" element={<GlobalManufacturing />} />
        <Route path="innovation-technology" element={<Innovation />} />
        <Route path="innovation-technology/:slug" element={<SolutionDetail />} />
        <Route path="inspiration" element={<Inspiration />} />
        <Route path="inspiration/:slug" element={<CollectionDetail />} />
        <Route path="sustainability" element={<Sustainability />} />
        <Route path="quality-compliance" element={<Quality />} />
        <Route path="contact" element={<Contact />} />
        <Route path="design-your-label" element={<DesignLabel />} />
        <Route path="privacy-policy" element={<Privacy />} />
        <Route path="cookie-policy" element={<Cookies />} />
        <Route path="terms" element={<Terms />} />
        <Route path="sitemap" element={<Sitemap />} />

        {/* Earlier addresses, kept working */}
        <Route path="global-network" element={<Navigate to="/global-manufacturing" replace />} />
        <Route path="creative-solutions" element={<Navigate to="/inspiration" replace />} />
        <Route path="certificates" element={<Navigate to="/quality-compliance#certifications" replace />} />

        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
