import { Outlet } from 'react-router'
import Navbar from '../pages/shared/Navbar'
import Footer from '../pages/shared/Footer'
import Darkmode from '../pages/shared/Darkmode';

const MainLayout = () => {
  return (
    <div className="dark:bg-[#000000] duration-300 transition-all">
      <div className="h-16">
        <Navbar />
      </div>
      <div className="min-h-[calc(100vh-334px)]">
        <Outlet />
        <Darkmode />
      </div>
      <Footer />
    </div>
  );
}

export default MainLayout