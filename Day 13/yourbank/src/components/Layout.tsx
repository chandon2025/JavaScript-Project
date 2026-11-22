import { Outlet } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'

export default function Layout() {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <div className="dots pointer-events-none absolute left-0 top-0 h-40 w-40 opacity-40 [mask-image:radial-gradient(circle_at_top_left,black,transparent_70%)]" />
      <Navbar />
      <main><Outlet /></main>
      <Footer />
    </div>
  )
}
