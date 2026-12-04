import { Route, Routes } from 'react-router'
import { Layout } from './components/layout/Layout'
import About from './pages/About'
import Certificates from './pages/Certificates'
import Contact from './pages/Contact'
import CreativeSolutions from './pages/CreativeSolutions'
import GlobalNetwork from './pages/GlobalNetwork'
import Home from './pages/Home'
import Cookies from './pages/legal/Cookies'
import Privacy from './pages/legal/Privacy'
import Terms from './pages/legal/Terms'
import NotFound from './pages/NotFound'
import ProductDetail from './pages/ProductDetail'
import Products from './pages/Products'
import Quality from './pages/Quality'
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
        <Route path="creative-solutions" element={<CreativeSolutions />} />
        <Route path="global-network" element={<GlobalNetwork />} />
        <Route path="sustainability" element={<Sustainability />} />
        <Route path="quality-compliance" element={<Quality />} />
        <Route path="certificates" element={<Certificates />} />
        <Route path="contact" element={<Contact />} />
        <Route path="privacy-policy" element={<Privacy />} />
        <Route path="cookie-policy" element={<Cookies />} />
        <Route path="terms" element={<Terms />} />
        <Route path="sitemap" element={<Sitemap />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
