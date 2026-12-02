import { Outlet, useLocation } from "react-router-dom";
import { motion } from "framer-motion";
import ScrollProgress from "@/components/motion/ScrollProgress";
import Navbar from "@/components/ElectricalNavbar";
import Footer from "@/components/Footer";

const Layout = () => {
  const { pathname } = useLocation();
  return (
    <div className="min-h-screen bg-background overflow-x-clip">
      <ScrollProgress />
      <Navbar />
      <main style={{ paddingTop: "var(--nav-h, 9rem)" }}>
        <motion.div key={pathname} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45, ease: "easeOut" }}>
          <Outlet />
        </motion.div>
      </main>
      <Footer />
    </div>
  );
};

export default Layout;
