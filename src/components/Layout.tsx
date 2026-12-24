import { Outlet } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './Footer';
import SiteBackground from './SiteBackground';

const Layout = () => (
  <div className="relative min-h-screen bg-deep-bg text-text-primary">
    <SiteBackground />
    <div className="relative z-10">
      <Navbar />
      {/* Single source of truth for clearing the fixed floating nav. */}
      <main className="page-top">
        <Outlet />
      </main>
      <Footer />
    </div>
  </div>
);

export default Layout;
